'use client';

import Spline from '@splinetool/react-spline';
import { Suspense } from 'react';

export default function Hero() {
  return (
    <main className="w-screen h-screen overflow-hidden bg-[#0a0a0a]">
      <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-white/20">Loading 3D...</div>}>
        <Spline
          scene="https://prod.spline.design/EDorXZiTfar0TxTb/scene.splinecode" 
        />
      </Suspense>
    </main>
  );
}
