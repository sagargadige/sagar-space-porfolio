"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { slideInFromTop } from "@/lib/motion";

export const Encryption = () => {
  return (
    <div className="relative flex h-full min-h-screen w-full flex-row items-center justify-center -z-20">
      <div className="absolute top-0 z-[5] flex h-auto w-auto flex-col items-center gap-3">
        <motion.div
          variants={slideInFromTop}
          className="text-center text-[40px] font-medium text-gray-200"
        >
          Education
        </motion.div>
      </div>

      <div className="absolute z-[20] flex h-auto w-auto translate-y-[-50px] flex-col items-center justify-center px-6">
        <div className="group flex h-auto w-auto cursor-pointer flex-col items-center">
          <Image
            src="/lock-top.png"
            alt="Lock top"
            width={50}
            height={50}
            className="translate-y-5 transition-all duration-200 group-hover:translate-y-11"
          />
          <Image
            src="/lock-main.png"
            alt="Lock main"
            width={70}
            height={70}
            className="z-10"
          />
        </div>

        <div className="Welcome-box z-[20] my-[20px] border border-[#7042F88B] px-[15px] py-[4px] opacity-[0.9]">
          <h1 className="Welcome-text text-[12px]">Encryption</h1>
        </div>

        <motion.div
          variants={slideInFromTop}
          className="relative mt-2 w-[min(92vw,44rem)] overflow-hidden rounded-[28px] border border-white/10 bg-[rgba(10,8,29,0.72)] px-6 py-5 text-center shadow-[0_0_35px_rgba(118,79,255,0.22)] backdrop-blur-md"
        >
          <div className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/70 to-transparent" />
          <p className="education-font bg-gradient-to-r from-white via-[#d9c9ff] to-[#9fdcff] bg-clip-text text-lg font-semibold uppercase leading-snug tracking-[0.14em] text-transparent sm:text-[1.35rem]">
            VEER NARMAD SOUTH GUJARAT UNIVERSITY
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-[11px] uppercase tracking-[0.32em] text-slate-300/85 sm:text-xs">
            <span>S.S. Agarwal, Navsari</span>
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_10px_rgba(159,220,255,0.9)]" />
            <span>2022 - 2025</span>
          </div>
        </motion.div>
      </div>

      <div className="absolute flex w-full items-start justify-center">
        <video
          loop
          muted
          autoPlay
          playsInline
          preload="false"
          className="h-auto w-full"
        >
          <source src="/videos/encryption-bg.webm" type="video/webm" />
        </video>
      </div>
    </div>
  );
};
