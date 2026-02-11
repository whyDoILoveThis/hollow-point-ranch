interface LogoProps {
  size?: number;
  color?: "black" | "theme";
}

export default function Logo({ size = 56, color = "theme" }: LogoProps) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* Border image */}
      <img
        src="/logoBorder.webp"
        alt=""
        className="absolute inset-0 w-full h-full object-contain"
      />
      {/* Logo centered inside the border, masked to follow theme */}
      <div
        className={`absolute inset-0 m-auto transition-colors ${color === "black" ? "bg-zinc-900" : "bg-zinc-900 dark:bg-zinc-100"}`}
        style={{
          width: size * 0.65,
          height: size * 0.65,
          WebkitMaskImage: "url(/logo.webp)",
          WebkitMaskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskImage: "url(/logo.webp)",
          maskSize: "contain",
          maskRepeat: "no-repeat",
          maskPosition: "center",
        }}
      />
    </div>
  );
}
