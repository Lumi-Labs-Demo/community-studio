import list from "./art/list.json";
import mark from "./art/CommunityLogo.svg";
import target from "./art/BullseyeDarkmode.svg";
import pencil from "./art/PencilTwistDarkmode.svg";
const png = import.meta.glob("./art/*.png", {
  eager: true,
  import: "default",
}) as Record<string, string>;
export const icons: Record<string, string> = { Community: mark };
const thumbs = import.meta.glob("./art/thumb/*.webp", {
  query: "?inline",
  eager: true,
  import: "default",
}) as Record<string, string>;
export const thumbnails: Record<string, string> = {};
export const groups: Record<string, string> = { Community: "Community" };
list.forEach(([name, group], i) => {
  const key = icons[name] ? name + " 2" : name;
  icons[key] = png[`./art/${i}.png`];
  thumbnails[key] = thumbs[`./art/thumb/${i}.webp`];
  groups[key] = group;
});
Object.assign(icons, {
  bullseye: target,
  "pencil-twist": pencil,
  "Face A": png["./art/e79a2d5d3131316e.png"],
  "Face B": png["./art/e71df498862f94cf.png"],
});
groups["Face A"] = groups["Face B"] = "Community";
export const formats = [
  "Luma thumbnail",
  "LinkedIn / X",
  "Instagram Story",
  "Wallpaper",
];
export const sizes = [
  [1080, 1080],
  [1600, 900],
  [1080, 1920],
  [2378, 454],
];
export const palette = [
  "#FF7D6C",
  "#FF9C52",
  "#FFC95E",
  "#79EB92",
  "#3EC2BE",
  "#75BFFF",
  "#C78EFF",
  "#FF83DD",
  "#F6F5F4",
  "#000000",
];
export const wallpaperNames = [
  "pencil-twist",
  "Face B",
  "document-list",
  "flower",
  "geography",
  "Second artwork",
  "Artwork",
];
export const wallpaperIcons = [
  "color-palette",
  "cat",
  "document",
  "flower",
  "geography",
  "cafe",
  "notepad",
];
export const wallpaperLabels = [
  "Upper left",
  "Lower left",
  "Left of badge",
  "Below badge",
  "Above badge",
  "Right of badge",
  "Far right",
];
const wallpaperGeometry = [
  [177, 56, 317, 24],
  [413, 383, 317, 12],
  [842, 101, 261, 3],
  [1437, 385, 317, 0],
  [1534, 66, 317, -17],
  [1909, 308, 317, -8],
  [2307, 211, 285, -9],
];
export const tints = [
  "#FFB7AE",
  "#FFCEAA",
  "#FFEABF",
  "#BEFFCC",
  "#85E3E0",
  "#BDE0FF",
  "#E2C5FF",
  "#FFB6EB",
  "#FFFFFF",
  "#EAEAEA",
];
// Reference centers, image widths and clockwise rotations, indexed by speaker count.
const portraits: Record<string, number[][][]> = {
  square: [
    [[704, 719, 509, 3]],
    [
      [485, 798, 361, -10],
      [809, 664, 361, 5],
    ],
    [
      [251, 670, 316, -8],
      [549, 805, 316, 3],
      [835, 596, 316, 1],
    ],
  ],
  squareLong: [
    [[754, 779, 409, 3]],
    [
      [439, 734, 361, -9],
      [809, 810, 361, 7],
    ],
    [
      [224, 720, 288, -3],
      [497, 838, 288, 8],
      [772, 698, 288, -6],
    ],
  ],
  squareBar: [
    [[764, 681, 429, 1]],
    [
      [458, 717, 361, -6],
      [826, 659, 361, 5],
    ],
    [
      [223, 682, 310, -8],
      [540, 739, 310, 3],
      [848, 630, 310, -8],
    ],
  ],
  squareBarLong: [
    [[773, 707, 371, 5]],
    [
      [492, 731, 325, -2],
      [827, 702, 325, 9],
    ],
    [
      [214, 722, 285, -5],
      [470, 665, 285, 2],
      [734, 724, 285, -5],
    ],
  ],
  wide: [
    [[1079, 491, 397, 3]],
    [
      [1172, 471, 338, 5],
      [815, 541, 338, -8],
    ],
    [
      [708, 557, 309, -8],
      [1196, 551, 309, 6],
      [972, 414, 309, -3],
    ],
  ],
  wideLong: [
    [[1119, 514, 397, 3]],
    [
      [1180, 482, 325, 5],
      [836, 549, 325, -8],
    ],
    [
      [738, 547, 278, -8],
      [1204, 581, 278, 5],
      [983, 465, 278, 3],
    ],
  ],
  wideBar: [
    [[1150, 443, 339, 3]],
    [
      [1170, 389, 291, 5],
      [857, 449, 291, -6],
    ],
    [
      [787, 466, 254, -5],
      [1239, 487, 254, 6],
      [1027, 387, 254, -3],
    ],
  ],
  wideBarLong: [
    [[1131, 422, 338, 3]],
    [
      [1214, 427, 291, 5],
      [901, 487, 291, -6],
    ],
    [
      [707, 480, 244, -7],
      [1221, 438, 244, -9],
      [966, 509, 244, 6],
    ],
  ],
};
export const base = {
  wallArt: [...wallpaperIcons],
  story: "auto",
  layout: "auto",
  blackLogos: true,
  title: "Build with AI in San Francisco",
  city: "",
  date: "",
  place: "",
  fmt: 0,
  color: palette[0],
  icon: "bullseye",
  second: "",
  header: false,
  logo: true,
  scale: 1,
  angle: 9,
  offsets: {} as Record<string, [number, number]>,
  x: 0,
  y: 0,
  size: 1,
  photos: [] as string[],
  logos: [] as string[],
};
export type Draft = typeof base;
export function parse(text: string) {
  const v = JSON.parse(text),
    d = { ...base };
  if (
    !v ||
    typeof v !== "object" ||
    Array.isArray(v) ||
    typeof v.title !== "string" ||
    Object.keys(v).some((k) => !Object.hasOwn(base, k)) ||
    [v.x, v.y, v.angle, v.scale].some(
      (n) => n !== undefined && !Number.isFinite(n),
    )
  )
    throw Error("Unsupported design");
  for (const k of Object.keys(base) as (keyof Draft)[]) {
    if (!(k in v)) continue;
    if (k === "wallArt") {
      if (
        !Array.isArray(v[k]) ||
        v[k].length !== 7 ||
        v[k].some(
          (i: unknown) => typeof i !== "string" || !Object.hasOwn(icons, i),
        )
      )
        throw Error("Unknown wallpaper");
      d.wallArt = v[k];
      continue;
    }
    if (
      typeof v[k] !== typeof base[k] ||
      (Array.isArray(base[k]) &&
        (!Array.isArray(v[k]) ||
          v[k].length > 3 ||
          v[k].some(
            (s: string) =>
              typeof s !== "string" || !s.startsWith("data:image/webp;base64,"),
          )))
    )
      throw Error("Invalid design");
    Object.assign(d, { [k]: v[k] });
  }
  if (
    !sizes[d.fmt] ||
    !Object.hasOwn(icons, d.icon) ||
    (d.second && !Object.hasOwn(icons, d.second)) ||
    !palette.includes(d.color) ||
    d.size > 2 ||
    d.size <= 0 ||
    d.title.length > 120
  )
    throw Error("Unknown template");
  if (
    !d.offsets ||
    Array.isArray(d.offsets) ||
    Object.values(d.offsets).some(
      (a) =>
        !Array.isArray(a) ||
        a.length !== 2 ||
        !a.every((n) => Number.isFinite(n) && Math.abs(n) <= 5000),
    )
  )
    throw Error("Invalid positions");
  if (!("wallArt" in v) && d.fmt === 3)
    d.wallArt = [
      "pencil-twist",
      "Face B",
      "document-list",
      "star",
      "geography",
      d.second || "Face A",
      d.icon,
    ];
  if (d.x || d.y) {
    d.offsets[`${d.fmt}:Artwork`] = [
      d.x * sizes[d.fmt][0],
      d.y * sizes[d.fmt][1],
    ];
    d.x = d.y = 0;
  }
  return d;
}
export async function load(src: string) {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
}
export async function upload(f: File, photo: boolean) {
  const u = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(f);
  });
  {
    const im = await load(u),
      c = document.createElement("canvas"),
      s = Math.min(1, 420 / Math.max(im.width, im.height));
    c.width = Math.max(1, im.width * s);
    c.height = Math.max(1, im.height * s);
    const g = c.getContext("2d")!;
    g.drawImage(im, 0, 0, c.width, c.height);
    return c.toDataURL("image/webp", photo ? 0.78 : 0.9);
  }
}
export type Layer = {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
};
const cache = new Map<string, Promise<HTMLImageElement>>();
function decoded(src: string) {
  if (!cache.has(src)) {
    if (cache.size >= 24) cache.delete(cache.keys().next().value!);
    cache.set(
      src,
      load(src).catch((e) => {
        cache.delete(src);
        throw e;
      }),
    );
  }
  return cache.get(src)!;
}
export async function draw(d: Draft, layers: Layer[] = []) {
  const [w, h] = sizes[d.fmt],
    c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!,
    wide = d.fmt === 1,
    tall = d.fmt === 2,
    wall = d.fmt === 3,
    ink = d.color === "#000000" ? "white" : "black";
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = "high";
  g.fillStyle = d.color;
  g.fillRect(0, 0, w, h);
  g.fillStyle = ink;
  const keys = [
    ...new Set(
      [
        "Community",
        "sparkle",
        "ringed-planet",
        d.icon,
        d.second,
        ...d.photos,
        ...d.logos,
        ...(wall ? d.wallArt : []),
      ].filter(Boolean),
    ),
  ];
  const images = new Map(
    await Promise.all(
      keys.map(async (k) => [k, await decoded(icons[k] || k)] as const),
    ),
  );
  await Promise.all([
    document.fonts.load("120px NotionHandCommunity"),
    document.fonts.load("94px EventDetails"),
  ]);
  function layer(
    name: string,
    x: number,
    y: number,
    width: number,
    height: number,
  ) {
    const id = `${d.fmt}:${name}`;
    const [dx, dy] = d.offsets[id] ?? [0, 0];
    layers.push({ id, name, x: x + dx, y: y + dy, width, height });
    g.translate(dx, dy);
  }
  function asset(
    name: string,
    k: string,
    x: number,
    y: number,
    box: number,
    angle = 0,
    bh = box,
    photo = false,
  ) {
    const i = images.get(k)!;
    g.save();
    const ratio = Math.min(box / i.width, bh / i.height),
      bw = photo ? box : i.width * ratio,
      hh = photo ? box : i.height * ratio;
    layer(name, x - bw / 2, y - hh / 2, bw, hh);
    g.translate(x, y);
    g.rotate((angle * Math.PI) / 180);
    const fit = Math.min(box / i.width, bh / i.height);
    if (photo) {
      g.save();
      g.fillStyle = "white";
      g.beginPath();
      g.roundRect(
        -box * 0.563,
        -box * 0.563,
        box * 1.126,
        box * 1.126,
        box * 0.087,
      );
      g.fill();
      g.beginPath();
      g.roundRect(-box / 2, -box / 2, box, box, box * 0.035);
      g.clip();
    }
    if (name.startsWith("Sponsor") && d.blackLogos) {
      const probe = document.createElement("canvas");
      probe.width = probe.height = 24;
      const ctx = probe.getContext("2d")!;
      ctx.drawImage(i, 0, 0, 24, 24);
      if (
        ctx
          .getImageData(0, 0, 24, 24)
          .data.some((v, j) => j % 4 === 3 && v < 16)
      )
        g.filter = "brightness(0)";
    }
    const scale = photo ? Math.max(box / i.width, box / i.height) : fit;
    g.drawImage(
      i,
      (-i.width * scale) / 2,
      (-i.height * scale) / 2,
      i.width * scale,
      i.height * scale,
    );
    if (photo) {
      g.restore();
      g.beginPath();
      g.roundRect(-box / 2, -box / 2, box, box, box * 0.035);
      g.lineWidth = box * 0.03165;
      g.strokeStyle = "#000";
      g.stroke();
    }
    g.restore();
  }
  function title(
    text: string,
    x: number,
    y: number,
    max: number,
    height: number,
    start: number,
    center = false,
    leading = 1.05,
  ) {
    let fs = start,
      lines: string[] = [];
    const width = (s: string) => g.measureText(s).width;
    do {
      g.font = `${fs}px NotionHandCommunity, sans-serif`;
      g.letterSpacing = `${-fs * (wide ? 0.05 : 0.03)}px`;
      lines = [];
      for (const para of text.toUpperCase().split("\n")) {
        let line = "";
        for (const word of para.split(/\s+/)) {
          if (line && width(line + " " + word) > max) {
            lines.push(line);
            line = "";
          }
          if (line) line += " ";
          for (const ch of word) {
            if (width(line + ch) > max) {
              lines.push(line);
              line = "";
            }
            line += ch;
          }
        }
        lines.push(line);
      }
      if (lines.length * fs * leading <= height || fs < 8) break;
      fs *= 0.96;
    } while (true);
    g.save();
    const length = Math.min(max, Math.max(...lines.map(width)));
    if (!wall && text.trim())
      layer(
        "Headline",
        center ? x + (max - length) / 2 : x,
        y,
        length,
        lines.length * fs * leading,
      );
    g.translate(center ? x + max / 2 : x, y);
    g.textAlign = center ? "center" : "left";
    g.textBaseline = "middle";
    lines.forEach((l, j) => g.fillText(l, 0, (j + 0.48) * fs * leading, max));
    g.restore();
    g.letterSpacing = "0px";
  }
  if (wall) {
    wallpaperGeometry.forEach(([x, y, side, angle], i) =>
      asset(
        wallpaperNames[i],
        d.wallArt[i],
        x,
        y,
        side * (i === 6 ? d.scale : 1),
        angle + (i === 6 ? d.angle - 9 : 0),
      ),
    );
    layer("Community badge", 905, 51, 598, 364);
    g.translate(1204, 233);
    g.rotate(-0.095);
    g.fillStyle = "white";
    g.strokeStyle = "#000";
    g.lineWidth = 9.6;
    g.beginPath();
    g.roundRect(-294, -177, 588, 354, 24);
    g.fill();
    g.stroke();
    g.fillStyle = "black";
    title(
      "NOTION\nCOMMUNITY\n" + (d.city || d.title),
      -248,
      -137,
      496,
      274,
      88,
      false,
      1.03,
    );
    return c;
  }
  const sponsored = d.logos.length > 0,
    photos = d.photos.length,
    ratio = w / 1413,
    end = !sponsored ? h : wide ? 679 * ratio : tall ? 1720 : 951;
  const details = [d.date, d.place].filter(Boolean),
    long = d.title.trim().length > 19 || d.size < 0.83;
  const dual = tall
    ? d.story === "two" || (d.story === "auto" && !!d.second)
    : !photos &&
      (d.layout === "pair" ||
        (d.layout === "chapter" && !(wide && sponsored)) ||
        (d.layout === "auto" && (!!d.second || (!wide && sponsored))));
  const chapter = d.header || (!tall && d.layout === "chapter");
  const alt = d.second || (d.logo ? "Community" : "sparkle");
  if (sponsored) {
    g.fillStyle = tints[palette.indexOf(d.color)];
    g.fillRect(0, end, w, h - end);
    g.fillStyle = ink;
  }
  function textAt(
    name: string,
    text: string,
    x: number,
    y: number,
    fs: number,
    max: number,
    center = false,
    hand = false,
  ) {
    if (!text) return;
    g.save();
    g.font = `${fs}px ${hand ? "NotionHandCommunity" : "EventDetails"},sans-serif`;
    g.letterSpacing = `${-fs * 0.03}px`;
    g.textBaseline = "middle";
    const label = text.toUpperCase(),
      len = Math.min(max, g.measureText(label).width),
      left = center ? x - len / 2 : x;
    layer(name, left, y, len, fs * 1.12);
    g.fillText(label, left, y + fs * 0.53, max);
    g.restore();
  }
  const label = "NOTION COMMUNITY" + (d.city ? " / " + d.city : "");
  if (chapter) {
    const off = wide ? 61 : tall ? 74 : 68,
      y = wide ? 48 : tall ? 154 : 62,
      fs = wide ? 74 : tall ? 67 : 98,
      max = wide ? 875 : 942;
    g.save();
    const [dx, dy] = d.offsets[`${d.fmt}:Header`] || [0, 0];
    g.translate(dx, dy);
    g.strokeStyle = ink;
    g.lineWidth = wide ? 6 : 8;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(off, y + fs * 1.13);
    g.quadraticCurveTo(
      off + max * 0.51,
      y + fs * 1.06,
      off + max * 0.97,
      y + fs * 1.15,
    );
    g.stroke();
    g.restore();
    textAt("Header", label, off, y, fs, max, false, true);
  }
  const detailStep = wide ? 91 : tall ? 108 : 49;
  const detailY = tall
    ? Math.min(
        dual ? (long ? 1548 : 1513) : 1413,
        end - 55 - details.length * detailStep,
      )
    : end - (wide ? 38 : 48) - details.length * detailStep;
  if (tall) {
    const centered = !dual || !!photos;
    title(
      d.title,
      centered ? 0 : long ? 56 : 78,
      centered || long ? 271 : 327,
      centered ? 1080 : long ? 959 : 925,
      long ? 435 : 390,
      (long ? 126.315 : 183.306) * d.size,
      centered,
      long ? 1.14 : dual ? 1.06 : 1.05,
    );
    if (!photos) {
      if (dual) {
        asset("Artwork", d.icon, 341, 976, 517 * d.scale, d.angle + 3);
        asset(
          alt === "Community" ? "Community logo" : "Second artwork",
          alt,
          792,
          1215,
          421,
          0,
        );
      } else asset("Artwork", d.icon, 539, 1028, 743 * d.scale, d.angle - 8.31);
    }
  } else if (wide) {
    const max = photos > 1 ? (photos === 3 ? 820 : 890) : dual ? 960 : 1010;
    title(
      d.title,
      60,
      chapter ? 178 : 56,
      max,
      Math.min(
        chapter ? 310 : photos === 3 ? 304 : 430,
        detailY - (chapter ? 195 : 78),
      ),
      (chapter ? 131 : long ? 132 : 195) * d.size,
    );
    if (!photos) {
      if (dual) {
        asset(
          "Artwork",
          d.icon,
          1010,
          sponsored ? 561 : 660,
          490 * d.scale,
          d.angle - 18,
        );
        asset(
          "Second artwork",
          d.second || "ringed-planet",
          1432,
          sponsored ? 414 : 515,
          490,
          38,
        );
      } else
        asset(
          "Artwork",
          d.icon,
          sponsored ? 1320 : 1248,
          sponsored ? 480 : 551,
          (sponsored ? 500 : 619) * d.scale,
          d.angle - 8,
        );
    }
    if (d.logo && d.icon !== "Community" && (!dual || d.second !== "Community"))
      asset("Community logo", "Community", 1475, 118, 144);
  } else {
    const top = chapter ? 224 : long ? 69 : 60;
    const stop = photos
      ? details.length
        ? end * 0.45
        : long
          ? 505
          : 420
      : dual
        ? details.length
          ? end * 0.43
          : sponsored
            ? 445
            : 495
        : end * 0.45;
    title(
      d.title,
      chapter ? 68 : 60,
      top,
      chapter ? 938 : 968,
      stop - top,
      (chapter ? 98 : long ? 126 : 165) * d.size,
      false,
      long ? 1.11 : 1.05,
    );
    if (!photos) {
      if (dual) {
        const compact = details.length > 0;
        asset(
          "Artwork",
          d.icon,
          sponsored ? 322 : 306,
          compact ? detailY - 215 : sponsored ? 717 : long ? 787 : 684,
          (compact ? 378 : sponsored ? 454 : 498) * d.scale,
          d.angle - 6,
        );
        asset(
          alt === "Community" ? "Community logo" : "Second artwork",
          alt,
          sponsored ? 778 : 776,
          compact ? detailY - 175 : sponsored ? 637 : long ? 750 : 792,
          compact ? 363 : sponsored ? 389 : 424,
          sponsored ? 6 : -4,
        );
      } else
        asset(
          "Artwork",
          d.icon,
          737,
          end * 0.707,
          end * 0.55 * d.scale,
          d.angle,
        );
    }
    if (d.logo && (photos || (!dual && d.icon !== "Community"))) {
      const right = photos === 3,
        b = photos && sponsored ? 100 : 162;
      asset(
        "Community logo",
        "Community",
        right ? 1080 - b / 2 - 48 : 60 + b / 2,
        right
          ? end - b / 2 - 37
          : details.length
            ? detailY - 36 - b / 2
            : end - b / 2 - 48,
        b,
      );
    }
  }
  if (photos) {
    const rows =
      portraits[
        (wide ? "wide" : "square") +
          (sponsored ? "Bar" : "") +
          (long ? "Long" : "")
      ][photos - 1];
    d.photos.forEach((src, j) => {
      let [x, y, box, angle] = rows[j];
      if (wide) {
        x *= ratio;
        y *= ratio;
        box *= ratio;
      } else if (tall) {
        x = 540 + (j - (photos - 1) / 2) * (photos === 3 ? 302 : 430);
        y = 1010 + (j % 2 ? -42 : 40);
        box = [0, 555, 416, 308][photos];
      } else if (details.length) {
        if (photos === 3) {
          x = 187 + j * 288;
          y = end - 314 + (j === 1 ? -32 : 0);
          box = 259;
        } else if (photos === 2) {
          x = 491 + j * 327;
          box = 306;
          y = end - 320 + (j === 1 ? 34 : -10);
        } else {
          box = Math.min(box, sponsored ? 373 : 429);
          y = end - 300;
          x = 752;
        }
      }
      asset(`Speaker ${j + 1}`, src, x, y, box, angle, box, true);
    });
  }
  details.forEach((s, i) => {
    const center = tall && (!dual || !!photos);
    const max = tall
      ? center
        ? 1030
        : 909
      : wide
        ? photos >= 2
          ? 587
          : dual
            ? 690
            : 800
        : photos === 3
          ? 815
          : 435;
    textAt(
      !i && d.date ? "Date & time" : "Location",
      s,
      center ? 540 : tall ? 74 : 61,
      detailY + i * detailStep,
      tall ? 94 : wide ? 73.4 : 40,
      max,
      center,
    );
  });
  if (sponsored) {
    const step = wide ? 351 * ratio : 360;
    d.logos.forEach((p, j) => {
      asset(
        `Sponsor ${j + 1}`,
        p,
        wide
          ? 192 * ratio + j * step
          : 540 + (j - (d.logos.length - 1) / 2) * step,
        (end + h) / 2,
        wide ? 283 * ratio : 312,
        0,
        (h - end) * 0.6,
      );
    });
  }
  return c;
}
