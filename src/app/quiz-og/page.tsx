import Image from "next/image";

import { BrandBackdrop, Caret } from "@/components/programming-quiz/brand";
import { QuizPage } from "@/components/programming-quiz/lp";
import { QuizDemo } from "@/components/programming-quiz/QuizDemo";

export default function Og() {
  return (
    <QuizPage>
      <style>{"vercel-live-feedback,nextjs-portal{display:none!important}body{margin:0;overflow:hidden}"}</style>
      <div className="fixed left-0 top-0 h-[630px] w-[1200px] overflow-hidden bg-[#F5F5F9]">
        <BrandBackdrop />
        <div className="absolute left-[84px] top-[84px] flex w-[620px] flex-col items-start gap-9">
          <Image src="/programming-quiz/wordmark.png" alt="" width={800} height={230} priority className="h-auto w-[320px]" />
          <p className="text-[66px] font-bold leading-[1.22] tracking-[-0.02em] [font-feature-settings:'palt']">
            3 択で腕だめし、
            <br />
            プログラミングの
            <br />
            知識。
            <Caret />
          </p>
          <p className="text-[25px] font-medium text-neutral-600">82 問から 1 回 10 問。AI の出題も。</p>
        </div>
        <div className="absolute left-[772px] top-[58px] w-[330px] origin-top scale-[1.1]">
          <QuizDemo />
        </div>
      </div>
    </QuizPage>
  );
}
