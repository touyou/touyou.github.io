"use client";

import Image from "next/image";
import { useState } from "react";

/** アプリの MoonTrivia.swift から、満月の夜に出る話を選んだもの */
const STORIES = [
  "十六夜(いざよい)は「ためらう」の意。満月より50分ほど遅れて昇る月を、ためらっていると見立てた。",
  "満月は日没ごろに昇り、夜明けごろに沈む。一晩中空にある。",
  "「ついたち」は「月立ち」がなまった言葉といわれる。旧暦では新月の日が月の始まりだった。",
  "地平線近くの月が大きく見えるのは目の錯覚。見かけの大きさは空高くにあるときとほとんど変わらない。",
  "月は毎年約3.8cmずつ地球から遠ざかっている。",
];

/** 月に触れると、話がひとつ出る。もう一度触れると別の話になる */
export function MoonTalk() {
  const [story, setStory] = useState(0);
  return (
    <div className="relative aspect-[4/5] w-full max-w-[460px] overflow-hidden">
      <Image src="/tsukibyobu/byobu/higashiyama-autumn.webp" alt="" fill sizes="460px" className="object-cover object-[86%_0]" />
      {/* 絵の月の位置（横 71%、縦 22%）を、切り取った枠の中の割合に直したもの */}
      <button
        type="button"
        onClick={() => setStory((n) => (n + 1) % STORIES.length)}
        aria-label="月に触れて、別の話を聞く"
        className="absolute left-[60.5%] top-[22%] aspect-square w-[26%] -translate-x-1/2 -translate-y-1/2 rounded-full ring-1 ring-[#C9A55A]/70 transition hover:bg-white/10"
      />
      <p
        aria-live="polite"
        className="absolute inset-x-5 bottom-5 rounded-[6px] border border-[#C9A55A]/60 bg-black/70 p-4 text-[15px] leading-[1.8] text-[#F2EBD6]"
      >
        {STORIES[story]}
      </p>
    </div>
  );
}
