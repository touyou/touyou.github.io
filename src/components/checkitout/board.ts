import type { Voice } from "./pads";

/** 割り当ての見本に並べる音。pad は 0〜15、どこにも置いていなければ null */
export type BoardSound = { id: string; name: string; voice: Voice; pad: number | null };

export const BOARD_SOUNDS: BoardSound[] = [
  { id: "clap", name: "手拍子", voice: { kind: "clap" }, pad: null },
  { id: "cup", name: "コップ", voice: { kind: "cup" }, pad: 0 },
  { id: "knock", name: "机をコツン", voice: { kind: "knock" }, pad: 5 },
  { id: "whistle", name: "口笛", voice: { kind: "whistle" }, pad: null },
];

/** アプリの SoundLibraryService.assign と同じ。置いた先に別の音があれば、その音は外れる */
export function assignToPad(sounds: BoardSound[], id: string, pad: number): BoardSound[] {
  return sounds.map((sound) => {
    if (sound.id === id) return { ...sound, pad };
    return sound.pad === pad ? { ...sound, pad: null } : sound;
  });
}
