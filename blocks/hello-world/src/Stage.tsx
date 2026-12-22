import { useState, useEffect, useRef } from "react";
import {
  draw,
  formats,
  sizes,
  wallpaperNames,
  wallpaperLabels,
  type Draft,
  type Layer,
} from "./studio";
type StageProps = {
  d: Draft;
  selected: string;
  selectLayer: (id: string) => void;
  pickLayer: (id: string) => void;
  change: (patch: Partial<Draft>, remember?: boolean) => void;
  setMessage: (message: string) => void;
};
export function Stage({
  d,
  selected,
  selectLayer,
  pickLayer,
  change,
  setMessage,
}: StageProps) {
  const [layers, setLayers] = useState<Layer[]>([]),
    wall = d.fmt === 3;
  const canvas = useRef<HTMLCanvasElement>(null),
    drag = useRef<{
      layer: Layer;
      start: Draft;
      x: number;
      y: number;
      moved: boolean;
    } | null>(null),
    [w, h] = sizes[d.fmt];
  useEffect(() => {
    let live = true;
    const list: Layer[] = [];
    const frame = requestAnimationFrame(() => {
      draw(d, list)
        .then((c) => {
          if (live && canvas.current) {
            const view = canvas.current;
            view.width = c.width;
            view.height = c.height;
            view.getContext("2d")!.drawImage(c, 0, 0);
            setLayers(list);
          }
        })
        .catch(() => {
          if (live) {
            if (canvas.current) canvas.current.width = canvas.current.width;
            setLayers([]);
            setMessage(
              "Artwork could not render. Choose another illustration.",
            );
          }
        });
    });
    return () => {
      cancelAnimationFrame(frame);
      live = false;
    };
  }, [d, setMessage]);
  function move(
    l: Layer,
    start: Draft,
    dx: number,
    dy: number,
    remember: boolean,
  ) {
    const [a, b] = start.offsets[l.id] || [0, 0];
    function bound(pos: number, size: number, max: number, delta: number) {
      const edge = Math.min(40, size);
      return Math.round(
        Math.max(
          Math.min(0, edge - size - pos),
          Math.min(Math.max(0, max - edge - pos), delta),
        ),
      );
    }
    change(
      {
        offsets: {
          ...start.offsets,
          [l.id]: [
            a + bound(l.x, l.width, w, dx),
            b + bound(l.y, l.height, h, dy),
          ],
        },
      },
      remember,
    );
  }
  function layerName(l: Layer) {
    return wall
      ? wallpaperLabels[wallpaperNames.indexOf(l.name)] || l.name
      : l.name;
  }
  return (
    <div className="stage">
      <div className="formats">
        {formats.map((f, i) => (
          <button
            key={f}
            aria-pressed={i === d.fmt}
            onClick={() => {
              selectLayer("");
              change({ fmt: i });
            }}
          >
            <i
              style={{
                aspectRatio: sizes[i][0] / sizes[i][1],
                width: i === 2 ? 8 : 16,
              }}
            />
            {f}
          </button>
        ))}
      </div>
      <div className="board" onPointerDown={() => selectLayer("")}>
        <div
          className="paper"
          style={{
            width: `min(100%, ${w}px, ${(96 * w) / h}cqh)`,
            aspectRatio: w / h,
          }}
        >
          <canvas ref={canvas} aria-label="Event graphic preview" />
          {layers.map((l) => (
            <button
              key={l.id}
              className="handle"
              aria-label={"Move " + layerName(l)}
              title={layerName(l) + " · Drag or use arrow keys"}
              aria-pressed={selected === l.id}
              style={{
                left: `${(100 * l.x) / w}%`,
                top: `${(100 * l.y) / h}%`,
                width: `${(100 * l.width) / w}%`,
                height: `${(100 * l.height) / h}%`,
                zIndex: [
                  "Headline",
                  "Header",
                  "Date & time",
                  "Location",
                  "Community logo",
                  "Community badge",
                ].includes(l.name)
                  ? 2
                  : 1,
              }}
              onFocus={() => pickLayer(l.id)}
              onPointerDown={(e) => {
                if (!e.isPrimary || e.button !== 0) return;
                e.stopPropagation();
                pickLayer(l.id);
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = {
                  layer: l,
                  start: d,
                  x: e.clientX,
                  y: e.clientY,
                  moved: false,
                };
              }}
              onPointerMove={(e) => {
                const a = drag.current;
                if (
                  !a ||
                  !e.currentTarget.hasPointerCapture(e.pointerId) ||
                  a.layer.id !== l.id
                )
                  return;
                const dx = e.clientX - a.x,
                  dy = e.clientY - a.y;
                if (!a.moved && Math.hypot(dx, dy) < 2) return;
                const r = canvas.current!.getBoundingClientRect();
                move(
                  a.layer,
                  a.start,
                  (dx * w) / r.width,
                  (dy * h) / r.height,
                  !a.moved,
                );
                a.moved = true;
              }}
              onLostPointerCapture={() => (drag.current = null)}
              onKeyDown={(e) => {
                const step = e.shiftKey ? 10 : 1;
                const delta: Record<string, number[]> = {
                  ArrowLeft: [-step, 0],
                  ArrowRight: [step, 0],
                  ArrowUp: [0, -step],
                  ArrowDown: [0, step],
                };
                if (delta[e.key]) {
                  e.preventDefault();
                  move(l, d, delta[e.key][0], delta[e.key][1], true);
                }
              }}
            />
          ))}
        </div>
      </div>
      <footer>
        {w} × {h} px ·{" "}
        <select
          aria-label="Select layer"
          value={layers.some((l) => l.id === selected) ? selected : ""}
          onChange={(e) => {
            pickLayer(e.target.value);
            const i = layers.findIndex((l) => l.id === e.target.value);
            if (i >= 0)
              canvas.current?.parentElement
                ?.querySelectorAll("button")
                [i]?.focus({ preventScroll: true });
          }}
        >
          <option value="">Drag text, artwork or logos</option>
          {layers.map((l) => (
            <option key={l.id} value={l.id}>
              {layerName(l)}
            </option>
          ))}
        </select>
        {layers.some((l) => l.id === selected) && (
          <button
            onClick={() =>
              change({ offsets: { ...d.offsets, [selected]: [0, 0] } })
            }
          >
            Reset selected
          </button>
        )}
        <button
          onClick={() =>
            change({
              offsets: Object.fromEntries(
                Object.entries(d.offsets).filter(
                  ([key]) => !key.startsWith(d.fmt + ":"),
                ),
              ),
              scale: 1,
              angle: 9,
            })
          }
        >
          Reset layout
        </button>
      </footer>
    </div>
  );
}
