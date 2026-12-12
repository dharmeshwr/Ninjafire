"use client";

import {
  ChangeEvent,
  PointerEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Lock, Music, Phone } from "lucide-react";

import ControlPanel, {
  RangeSlider,
  Select,
  Toggle,
} from "@/components/shared/control-panel";

import { Preset, PRESET_SETTINGS, PRESETS } from "./presets";
import {
  getDisplacementFilter,
  getDisplacementMap,
  supportsSvgBackdropFilter,
} from "./utils";

const BACKGROUNDS = [
  { value: "grid", label: "Grid" },
  { value: "stripes", label: "Stripes" },
  { value: "text", label: "Text" },
  { value: "gradient", label: "Gradient" },
  { value: "image", label: "Image" },
] as const;

type Background = (typeof BACKGROUNDS)[number]["value"];

const defaultConfig = {
  width: 320,
  height: 200,
  radius: 40,
  scale: 100, // feDisplacementMap scale
  blur: 2, // backdrop blur around the displacement
  bezel: 10, // edge thickness for the refraction falloff
  chroma: 0, // chromatic aberration offset
  tint: 0.4, // white overlay opacity
  lens: false, // magnify the whole area instead of bending only the edges
  preset: "custom" as Preset,
  background: "grid" as Background,
  debug: false,
};

type Config = typeof defaultConfig;

const DEFAULT_IMAGE = "https://picsum.photos/id/1015/1920/1080";

export default function Page() {
  const [config, setConfig] = useState<Config>(defaultConfig);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ dx: number; dy: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imageSrc, setImageSrc] = useState(DEFAULT_IMAGE);
  const [pressed, setPressed] = useState(false);
  const [svgSupported, setSvgSupported] = useState<boolean | null>(null);

  useEffect(() => setSvgSupported(supportsSvgBackdropFilter()), []);

  // pressing deepens the bezel, like the original component
  const depth = config.bezel / (pressed ? 0.7 : 1);

  const glassStyle = useMemo<React.CSSProperties>(() => {
    const { width, height, radius, scale, blur, chroma, tint, lens, debug } =
      config;
    const opts = { width, height, radius, depth, lens };

    if (debug) {
      return { background: `url("${getDisplacementMap(opts)}")` };
    }

    const base: React.CSSProperties = {
      background: `rgba(255, 255, 255, ${tint})`,
      boxShadow:
        "1px 1px 1px 0px rgba(255,255,255,0.6) inset, -1px -1px 1px 0px rgba(255,255,255,0.6) inset, 0px 0px 16px 0px rgba(0,0,0,0.04)",
    };

    if (!svgSupported) {
      const fallback = `blur(${blur * 2}px)`;
      return {
        ...base,
        backdropFilter: fallback,
        WebkitBackdropFilter: fallback,
        border: "1px solid rgba(255,255,255,0.3)",
      };
    }

    const filter = getDisplacementFilter({
      ...opts,
      strength: scale,
      chromaticAberration: chroma,
    });
    return {
      ...base,
      backdropFilter: `blur(${blur / 2}px) url('${filter}') blur(${blur}px) brightness(1.1) saturate(1.5)`,
    };
  }, [config, depth, svgSupported]);

  const onImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (imageSrc.startsWith("blob:")) URL.revokeObjectURL(imageSrc);
    setImageSrc(URL.createObjectURL(file));
    set("background")("image");
    e.target.value = "";
  };

  const set =
    <K extends keyof Config>(key: K) =>
    (value: Config[K]) =>
      setConfig((c) => ({
        ...c,
        [key]: value,
        // tweaking a glass setting by hand leaves the preset
        preset: key in GLASS_KEYS ? "custom" : c.preset,
      }));

  const applyPreset = (preset: Preset) =>
    setConfig((c) =>
      preset === "custom"
        ? { ...c, preset }
        : { ...c, ...PRESET_SETTINGS[preset], preset },
    );

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setPressed(true);
    dragRef.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    setPos({
      x: e.clientX - dragRef.current.dx,
      y: e.clientY - dragRef.current.dy,
    });
  };

  const onPointerUp = () => {
    dragRef.current = null;
    setPressed(false);
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <BackgroundLayer kind={config.background} imageSrc={imageSrc} />

      {/* ---------- glass element ---------- */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="cursor-grab touch-none select-none active:cursor-grabbing"
          style={{
            ...glassStyle,
            width: config.width,
            height: config.height,
            borderRadius: config.radius,
            transform: `translate(${pos.x}px, ${pos.y}px) scale(${pressed ? 0.98 : 1})`,
            transition: "transform 0.1s ease",
            outline: config.debug ? "1px dashed red" : undefined,
          }}
        >
          {!config.debug && <GlassContent preset={config.preset} />}
        </div>
      </div>

      {svgSupported === false && (
        <div className="absolute left-4 top-4 rounded bg-black/70 px-3 py-1.5 text-sm text-white">
          Refraction needs a Chromium browser. Showing blur fallback.
        </div>
      )}

      <ControlPanel name="Liquid Glass">
        <Select
          label="Preset"
          value={config.preset}
          onChange={(v) => applyPreset(v as Preset)}
          options={PRESETS}
        />
        <RangeSlider
          label="Width"
          value={config.width}
          onChange={set("width")}
          min={50}
          max={800}
        />
        <RangeSlider
          label="Height"
          value={config.height}
          onChange={set("height")}
          min={50}
          max={800}
        />
        <RangeSlider
          label="Radius"
          value={config.radius}
          onChange={set("radius")}
          min={0}
          max={400}
        />
        <RangeSlider
          label="Scale"
          value={config.scale}
          onChange={set("scale")}
          min={-200}
          max={200}
        />
        <RangeSlider
          label="Blur"
          value={config.blur}
          onChange={set("blur")}
          min={0}
          max={20}
          step={0.1}
        />
        <RangeSlider
          label="Bezel"
          value={config.bezel}
          onChange={set("bezel")}
          min={0}
          max={100}
        />
        <RangeSlider
          label="Chroma"
          value={config.chroma}
          onChange={set("chroma")}
          min={0}
          max={20}
          step={0.1}
        />
        <RangeSlider
          label="Tint"
          value={config.tint}
          onChange={set("tint")}
          min={0}
          max={1}
          step={0.01}
        />
        <Select
          label="Background"
          value={config.background}
          onChange={(v) => set("background")(v as Background)}
          options={BACKGROUNDS}
        />
        {config.background === "image" && (
          <div className="flex items-center justify-between gap-3">
            <label className="w-1/3 text-sm font-medium text-gray-300">
              Image
            </label>
            <div className="flex w-2/3 gap-2">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 rounded bg-gray-700 px-2 py-0.5 text-sm text-gray-300 hover:bg-gray-600"
              >
                Upload
              </button>
              <button
                onClick={() => setImageSrc(DEFAULT_IMAGE)}
                className="flex-1 rounded bg-gray-700 px-2 py-0.5 text-sm text-gray-300 hover:bg-gray-600"
              >
                Reset
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={onImageUpload}
              className="hidden"
            />
          </div>
        )}
        <Toggle label="Lens" checked={config.lens} onChange={set("lens")} />
        <Toggle label="Debug" checked={config.debug} onChange={set("debug")} />
      </ControlPanel>
    </div>
  );
}

const GLASS_KEYS = {
  width: 1,
  height: 1,
  radius: 1,
  scale: 1,
  blur: 1,
  bezel: 1,
  chroma: 1,
  tint: 1,
  lens: 1,
};

function GlassContent({ preset }: { preset: Preset }) {
  const base =
    "pointer-events-none flex h-full w-full items-center justify-center text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]";

  switch (preset) {
    case "toolbar":
      return (
        <div className={`${base} gap-2 text-base font-medium`}>
          <Lock size={16} className="drop-shadow" />
          example.com
        </div>
      );
    case "frosted":
      return (
        <div className={`${base} flex-col gap-2`}>
          <Music size={36} className="drop-shadow" />
          <span className="text-lg font-semibold">Now Playing</span>
          <span className="text-sm opacity-80">Track title · Artist</span>
        </div>
      );
    case "call":
      return (
        <div className={base}>
          <Phone size={32} className="drop-shadow" />
        </div>
      );
    default:
      return null;
  }
}

function BackgroundLayer({
  kind,
  imageSrc,
}: {
  kind: Background;
  imageSrc: string;
}) {
  if (kind === "image") {
    return (
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url("${imageSrc}")` }}
      />
    );
  }

  if (kind === "text") {
    return (
      <div className="absolute inset-0 overflow-hidden bg-white p-6 text-3xl font-bold leading-tight text-black">
        {Array.from({ length: 40 }).map((_, i) => (
          <span key={i} className={i % 3 === 0 ? "text-blue-600" : ""}>
            liquid glass refraction test{" "}
          </span>
        ))}
      </div>
    );
  }

  const styles: Record<
    Exclude<Background, "text" | "image">,
    React.CSSProperties
  > = {
    grid: {
      backgroundColor: "#f5f5f5",
      backgroundImage:
        "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
      backgroundSize: "40px 40px",
    },
    stripes: {
      backgroundImage:
        "repeating-linear-gradient(45deg, #111 0 20px, #f5f5f5 20px 40px)",
    },
    gradient: {
      backgroundImage:
        "radial-gradient(circle at 20% 30%, #ff3d77, transparent 40%), radial-gradient(circle at 80% 70%, #3d8bff, transparent 40%), radial-gradient(circle at 50% 50%, #ffd23d, transparent 50%), #111",
    },
  };

  return <div className="absolute inset-0" style={styles[kind]} />;
}
