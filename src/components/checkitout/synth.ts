import { ECHO, type Effect, HIT_DECAY, pitchRatio, TAKE_HITS } from "./effects";
import type { Voice } from "./pads";

/**
 * デモの音を Web Audio API で合成する。音声ファイルは読み込まない。
 * AudioContext は、最初にパッドが押されたとき（ユーザーの操作の中）で作る。ブラウザは操作の前に音を出させないため。
 */
export class PadSynth {
  private context: AudioContext | null = null;
  private output: AudioNode | null = null;
  private noise: AudioBuffer | null = null;
  private hall: AudioBuffer | null = null;
  private take: GainNode | null = null;

  /** 操作のたびに呼ぶ。初回だけ AudioContext を作り、止まっていれば再開する */
  ensure(): AudioContext {
    if (!this.context) {
      const context = new AudioContext();
      // 何個も重ねて鳴らしても割れないよう、最後にコンプレッサーを通す
      const master = context.createGain();
      master.gain.value = 0.55;
      const compressor = context.createDynamicsCompressor();
      master.connect(compressor).connect(context.destination);
      this.context = context;
      this.output = master;
    }
    if (this.context.state === "suspended") void this.context.resume();
    return this.context;
  }

  get currentTime(): number {
    return this.context?.currentTime ?? 0;
  }

  close() {
    void this.context?.close();
    this.context = null;
    this.output = null;
    this.noise = null;
    this.hall = null;
    this.take = null;
  }

  /** when を省くとすぐに鳴らす */
  play(voice: Voice, when?: number) {
    const ctx = this.ensure();
    const out = this.output!;
    const t = Math.max(when ?? ctx.currentTime, ctx.currentTime);
    switch (voice.kind) {
      case "kick":
        return this.kick(ctx, out, t);
      case "snare":
        return this.snare(ctx, out, t);
      case "hat":
        return this.noiseHit(ctx, out, t, { type: "highpass", frequency: 7000, gain: 0.35, decay: 0.05 });
      case "clap":
        // 少しずつずらした 3 回の短いノイズで、手をたたいた感じを出す
        for (const offset of [0, 0.012, 0.024]) {
          this.noiseHit(ctx, out, t + offset, { type: "bandpass", frequency: 1500, gain: 0.6, decay: offset === 0.024 ? 0.18 : 0.02 });
        }
        return;
      case "bass":
        return this.tone(ctx, out, t, [voice.frequency], { type: "triangle", gain: 0.7, attack: 0.005, decay: 0.45, cutoff: 600 });
      case "chord":
        return this.tone(ctx, out, t, voice.frequencies, { type: "sawtooth", gain: 0.12, attack: 0.02, decay: 0.9, cutoff: 1800 });
      case "bleep":
        return this.tone(ctx, out, t, [voice.frequency], { type: "square", gain: 0.16, attack: 0.003, decay: 0.28, cutoff: 3200 });
      case "cup":
        return this.cup(ctx, out, t, { gain: 1, ratio: 1, decay: 0.4 });
      case "knock":
        this.noiseHit(ctx, out, t, { type: "lowpass", frequency: 900, gain: 0.7, decay: 0.05 });
        return this.tone(ctx, out, t, [165, 247], { type: "sine", gain: 0.5, attack: 0.002, decay: 0.12, cutoff: 1200 });
      case "whistle":
        return this.whistle(ctx, out, t);
    }
  }

  /** 録音の見本（コップを 4 回たたく音）を、エフェクトをかけて鳴らす。前の見本が鳴っていれば止める */
  playTake(effect: Effect) {
    const ctx = this.ensure();
    const t = ctx.currentTime + 0.02;
    const previous = this.take;
    if (previous) {
      previous.gain.setTargetAtTime(0, ctx.currentTime, 0.01);
      setTimeout(() => previous.disconnect(), 200);
    }
    const take = ctx.createGain();
    take.connect(this.output!);
    this.take = take;

    const input = ctx.createGain();
    input.connect(take);
    if (effect.id === "echo") {
      const delay = ctx.createDelay(1);
      delay.delayTime.value = ECHO.delay;
      const feedback = ctx.createGain();
      feedback.gain.value = ECHO.feedback;
      const wet = ctx.createGain();
      wet.gain.value = ECHO.wet / (1 - ECHO.wet);
      input.connect(delay).connect(wet).connect(take);
      delay.connect(feedback).connect(delay);
    }
    if (effect.id === "hall") {
      const reverb = ctx.createConvolver();
      reverb.buffer = this.hallBuffer(ctx);
      const wet = ctx.createGain();
      wet.gain.value = 0.9;
      input.connect(reverb).connect(wet).connect(take);
    }
    for (const hit of TAKE_HITS) {
      this.cup(ctx, input, t + hit.at / effect.rate, { gain: hit.gain, ratio: pitchRatio(effect), decay: (HIT_DECAY * 2.5) / effect.rate });
    }
  }

  /** ガラスのコップをたたいた音。倍音を整数倍からずらすと、金物やガラスらしく聞こえる */
  private cup(ctx: AudioContext, out: AudioNode, t: number, { gain: level, ratio, decay }: { gain: number; ratio: number; decay: number }) {
    for (const [multiple, strength] of [
      [1, 0.5],
      [2.76, 0.28],
      [5.4, 0.12],
    ]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 1180 * multiple * ratio;
      gain.gain.setValueAtTime(level * strength, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + decay / Math.sqrt(multiple));
      osc.connect(gain).connect(out);
      osc.start(t);
      osc.stop(t + decay + 0.05);
    }
  }

  private whistle(ctx: AudioContext, out: AudioNode, t: number) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.setValueAtTime(1050, t);
    osc.frequency.exponentialRampToValueAtTime(1570, t + 0.16);
    osc.frequency.setValueAtTime(1570, t + 0.3);
    osc.frequency.exponentialRampToValueAtTime(1250, t + 0.5);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.35, t + 0.04);
    gain.gain.setValueAtTime(0.35, t + 0.38);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
    osc.connect(gain).connect(out);
    osc.start(t);
    osc.stop(t + 0.6);
  }

  /** ホールの響き。だんだん小さくなる雑音を左右で変えて作り、使い回す */
  private hallBuffer(ctx: AudioContext): AudioBuffer {
    if (!this.hall) {
      const length = Math.floor(ctx.sampleRate * 2.2);
      const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
      for (let channel = 0; channel < 2; channel++) {
        const data = buffer.getChannelData(channel);
        for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
      }
      this.hall = buffer;
    }
    return this.hall;
  }

  private kick(ctx: AudioContext, out: AudioNode, t: number) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    gain.gain.setValueAtTime(1, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
    osc.connect(gain).connect(out);
    osc.start(t);
    osc.stop(t + 0.45);
  }

  private snare(ctx: AudioContext, out: AudioNode, t: number) {
    this.noiseHit(ctx, out, t, { type: "highpass", frequency: 1200, gain: 0.55, decay: 0.18 });
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(190, t);
    gain.gain.setValueAtTime(0.45, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    osc.connect(gain).connect(out);
    osc.start(t);
    osc.stop(t + 0.12);
  }

  private noiseHit(
    ctx: AudioContext,
    out: AudioNode,
    t: number,
    { type, frequency, gain: level, decay }: { type: BiquadFilterType; frequency: number; gain: number; decay: number },
  ) {
    const source = ctx.createBufferSource();
    source.buffer = this.noiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(level, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + decay);
    source.connect(filter).connect(gain).connect(out);
    source.start(t);
    source.stop(t + decay + 0.02);
  }

  private tone(
    ctx: AudioContext,
    out: AudioNode,
    t: number,
    frequencies: number[],
    { type, gain: level, attack, decay, cutoff }: { type: OscillatorType; gain: number; attack: number; decay: number; cutoff: number },
  ) {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(level, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.001, t + attack + decay);
    filter.connect(gain).connect(out);
    for (const frequency of frequencies) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = frequency;
      osc.connect(filter);
      osc.start(t);
      osc.stop(t + attack + decay + 0.05);
    }
  }

  /** 白色雑音を 1 秒ぶん作って使い回す */
  private noiseBuffer(ctx: AudioContext): AudioBuffer {
    if (!this.noise) {
      const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      this.noise = buffer;
    }
    return this.noise;
  }
}
