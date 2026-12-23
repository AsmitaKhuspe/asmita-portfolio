"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { createContext, useContext, useState } from "react";

const Lang = createContext({ plain: false, toggle: () => {} });

export const useLang = () => useContext(Lang);

export function Providers({ children }: { children: React.ReactNode }) {
  const [plain, setPlain] = useState(false);
  return (
    <Lang value={{ plain, toggle: () => setPlain((value) => !value) }}>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation} strict>
          {children}
        </LazyMotion>
      </MotionConfig>
    </Lang>
  );
}
