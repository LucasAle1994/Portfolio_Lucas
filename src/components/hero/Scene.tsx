'use client';

export default function Scene() {
  return (
    <div className="w-full h-[500px] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl relative overflow-hidden">
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl font-black text-white/90 drop-shadow-2xl animate-pulse">
        LUCAS
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xl text-white/80 font-medium tracking-wide animate-bounce">
        Full Stack Developer
      </div>
      <div className="absolute top-8 right-8 w-24 h-24 bg-white/20 rounded-2xl animate-spin-slow" />
      <div className="absolute bottom-20 left-10 w-16 h-16 bg-white/10 rounded-full animate-ping" />
      <div className="absolute top-20 right-20 w-20 h-20 bg-white/15 rounded-xl animate-pulse" />
    </div>
  );
}

