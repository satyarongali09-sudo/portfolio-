"use client";

export function DesktopWallpaper() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
      style={{
        background:
          "linear-gradient(180deg, #1d6cd4 0%, #5da1e8 48%, #a6d1f7 66%, #68b030 66.2%, #4a8d22 86%, #2f6614 100%)",
      }}
    >
      <img
        src="/images/wallpaper/satya-sky.jpg"
        alt=""
        className="w-full h-full object-cover object-center"
      />
      {/* Subtle scrim so white desktop icon labels stay crisp on bright clouds */}
      <div
        className="absolute inset-y-0 left-0 w-72 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(0, 35, 90, 0.22) 0%, rgba(0, 35, 90, 0.08) 65%, transparent 100%)",
        }}
      />
    </div>
  );
}
