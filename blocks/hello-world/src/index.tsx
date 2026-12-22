import "@notionhq/custom-blocks/nds.css";
import { NotionCustomBlock } from "@notionhq/custom-blocks/react";
import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  base,
  icons,
  thumbnails,
  wallpaperNames,
  wallpaperIcons,
  wallpaperLabels,
  groups,
  formats,
  palette,
  draw,
  upload,
  type Draft,
} from "./studio";
import "./index.css";
import { useLibrary, type Row } from "./library";
import { Modal } from "./Modal";
import { Stage } from "./Stage";
function App() {
  const { rows, status, ready, persist } = useLibrary();
  const [d, set] = useState(base),
    [tab, setTab] = useState("Event"),
    [q, setQuery] = useState(""),
    [group, setGroup] = useState("All"),
    [wallSlot, setWallSlot] = useState(0),
    [slot, setSlot] = useState<"icon" | "second">("icon"),
    [active, setActive] = useState<Row>(),
    [msg, setMessage] = useState(""),
    [busy, setBusy] = useState(false),
    [selected, selectLayer] = useState(""),
    [result, setExport] = useState(""),
    [past, setHistory] = useState<Draft[]>([]),
    [confirm, setConfirmation] = useState<Row | null | false>(false),
    [dirty, setDirty] = useState(false);
  const wall = d.fmt === 3,
    art = Object.keys(icons).filter(
      (k) =>
        (group === "All" || groups[k] === group) &&
        k
          .replaceAll("-", " ")
          .toLowerCase()
          .includes(q.toLowerCase().replaceAll("-", " ")),
    );
  function change(v: Partial<Draft>, remember = true) {
    if (remember) setHistory((a) => [...a.slice(-29), d]);
    set((a) => ({ ...a, ...v }));
    setDirty(true);
    setMessage("");
  }
  function open(r: Row | null, force = false) {
    if (dirty && !force) {
      setConfirmation(r);
      return;
    }
    selectLayer("");
    setConfirmation(false);
    setActive(r || undefined);
    set(r?.d || { ...base, title: "Your event" });
    setTab("Event");
    setHistory([]);
    setMessage("");
    setDirty(false);
    setSlot("icon");
    setWallSlot(0);
    setQuery("");
    setGroup("All");
  }
  async function save(copy = false) {
    setBusy(true);
    try {
      setActive(await persist(d, copy ? undefined : active));
      setDirty(false);
      setMessage("Saved to Notion");
    } catch (e) {
      setMessage(String(e) + " · Check designs before retrying.");
    } finally {
      setBusy(false);
    }
  }
  async function download() {
    setBusy(true);
    try {
      const url = (await draw(d)).toDataURL();
      setExport(url);
      const a = document.createElement("a");
      a.href = url;
      a.download =
        d.title.replace(/[^\p{L}\p{N}]+/gu, "-") +
        "-" +
        ["luma", "social", "story", "wallpaper"][d.fmt] +
        ".png";
      document.body.append(a);
      a.click();
      a.remove();
    } catch {
      setMessage("Could not export this design.");
    } finally {
      setBusy(false);
    }
  }
  function field(
    k: "title" | "date" | "place" | "city",
    name: string,
    placeholder: string,
  ) {
    return (
      <label>
        {name}
        <input
          value={d[k]}
          placeholder={placeholder}
          maxLength={k === "title" ? 100 : 55}
          onChange={(e) => change({ [k]: e.target.value })}
        />
      </label>
    );
  }
  function range(
    k: "angle" | "size" | "scale",
    name: string,
    min: number,
    max: number,
    step: number,
  ) {
    return (
      <label>
        {name}
        <output>
          {k === "angle" ? d[k] + "°" : Math.round(d[k] * 100) + "%"}
        </output>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={d[k]}
          onChange={(e) => change({ [k]: +e.target.value })}
        />
      </label>
    );
  }
  function pickLayer(id: string) {
    selectLayer(id);
    const i = wallpaperNames.findIndex((n) => id === "3:" + n);
    if (wall && i >= 0) {
      setWallSlot(i);
      setTab("Artwork");
    }
  }
  function media(k: "photos" | "logos", label: string) {
    return (
      <section>
        <strong>{label}</strong> · {d[k].length}/3
        <div className="uploads">
          {d[k].map((src, i) => (
            <button
              aria-label={`Remove ${k === "photos" ? "photo" : "logo"} ${i + 1}`}
              key={i}
              onClick={() => change({ [k]: d[k].filter((_, j) => i !== j) })}
            >
              <img src={src} alt="" /> ×
            </button>
          ))}
          {d[k].length < 3 && (
            <label className="add">
              ＋ Upload
              <input
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={async (e) => {
                  const files = Array.from(e.target.files || []);
                  e.target.value = "";
                  if (files.length > 3 - d[k].length)
                    return setMessage("Choose up to three images per group.");
                  try {
                    setBusy(true);
                    const imgs = await Promise.all(
                      files.map((f) => upload(f, k === "photos")),
                    );
                    change({ [k]: [...d[k], ...imgs] });
                  } catch {
                    setMessage("Could not open image. Try a PNG or JPEG.");
                  } finally {
                    setBusy(false);
                  }
                }}
              />
            </label>
          )}
        </div>
      </section>
    );
  }
  return (
    <main>
      <header>
        <b>
          <img src={icons.Community} alt="" />
          Community Studio
        </b>
        <button disabled={busy} onClick={() => open(null)}>
          ＋ New
        </button>
        <button
          disabled={busy || !past.length}
          onClick={() => {
            change(past.at(-1)!, false);
            setHistory(past.slice(0, -1));
          }}
        >
          ↶ Undo
        </button>
        <span className="spacer" />
        <small role="status">
          {msg ||
            (dirty
              ? "Unsaved · Saved designs may be public"
              : status || "Saved designs may be public")}
        </small>
        {active && (
          <button onClick={() => save(true)} disabled={busy || !ready}>
            Save copy
          </button>
        )}
        <button onClick={() => save()} disabled={busy || !ready}>
          {busy ? "Working…" : "Save"}
        </button>
        <button className="primary" disabled={busy} onClick={download}>
          ↓ Export PNG
        </button>
      </header>
      <div className="body" inert={busy}>
        <Stage
          d={d}
          selected={selected}
          selectLayer={selectLayer}
          pickLayer={pickLayer}
          change={change}
          setMessage={setMessage}
        />
        <aside>
          <nav>
            {["Event", "Artwork", "Media", "Saved"].map((t) => (
              <button
                key={t}
                aria-pressed={tab === t}
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </nav>
          <article key={tab}>
            {tab === "Event" && (
              <>
                {field(
                  "title",
                  wall ? "Design name" : "Headline",
                  "Your event",
                )}
                {wall ? (
                  field("city", "Community city", d.title)
                ) : (
                  <>
                    {d.fmt === 2 ? (
                      <label>
                        Story layout
                        <select
                          value={d.story}
                          onChange={(e) => change({ story: e.target.value })}
                        >
                          <option value="auto">Automatic</option>
                          <option value="one">One centered icon</option>
                          <option value="two">Two staggered icons</option>
                        </select>
                      </label>
                    ) : (
                      <label>
                        Layout
                        <select
                          value={d.layout}
                          onChange={(e) =>
                            change({
                              layout: e.target.value,
                              header: e.target.value === "chapter",
                            })
                          }
                        >
                          <option value="auto">Automatic</option>
                          <option value="single">One icon</option>
                          <option value="pair">Two icons</option>
                          <option value="chapter">Community header</option>
                        </select>
                      </label>
                    )}
                    {range("size", "Headline size", 0.5, 1.4, 0.05)}
                    {field("date", "Date & time", "Jan 23 · 6–8 PM")}
                    {field("place", "Location", "Venue or city")}
                  </>
                )}
                <section>
                  <output>{d.color}</output>
                  <strong>Background</strong>
                  <div className="palette">
                    {palette.map((color) => (
                      <button
                        key={color}
                        aria-pressed={color === d.color}
                        aria-label={`Background ${color}`}
                        title={color}
                        style={{
                          background: color,
                          color: color === palette.at(-1) ? "white" : "black",
                        }}
                        onClick={() => change({ color })}
                      >
                        {color === d.color ? "✓" : ""}
                      </button>
                    ))}
                  </div>
                </section>
                {!wall && (
                  <>
                    <label className="check">
                      <input
                        type="checkbox"
                        checked={d.header}
                        onChange={() =>
                          change({
                            header: !d.header,
                            layout: d.layout === "chapter" ? "pair" : d.layout,
                          })
                        }
                      />{" "}
                      Notion Community header
                    </label>
                    {d.header && field("city", "Chapter", "City")}
                    {d.fmt !== 2 && (
                      <label className="check">
                        <input
                          type="checkbox"
                          checked={d.logo}
                          onChange={() => change({ logo: !d.logo })}
                        />{" "}
                        Community mark
                      </label>
                    )}
                  </>
                )}
                <button className="pick" onClick={() => setTab("Artwork")}>
                  <img
                    alt=""
                    src={icons[wall ? d.wallArt[wallSlot] : d.icon]}
                  />{" "}
                  Choose artwork
                </button>
              </>
            )}
            {tab === "Artwork" && (
              <>
                {!!d.photos.length && !wall && (
                  <p>
                    Speaker photos replace illustrations. Remove photos in Media
                    to show artwork.
                  </p>
                )}
                {wall ? (
                  <>
                    <strong>Wallpaper artwork</strong>
                    <p>Select a position, then choose an illustration below.</p>
                    <div className="wallSlots">
                      {d.wallArt.map((k, i) => (
                        <button
                          key={i}
                          title={wallpaperLabels[i]}
                          aria-pressed={wallSlot === i}
                          onClick={() => {
                            setWallSlot(i);
                            selectLayer("3:" + wallpaperNames[i]);
                            setQuery("");
                            setGroup("All");
                          }}
                        >
                          <img alt="" src={thumbnails[k] || icons[k]} />
                          {i + 1}
                        </button>
                      ))}
                    </div>
                    <strong>
                      {wallSlot + 1} · {wallpaperLabels[wallSlot]}
                    </strong>
                    <button
                      onClick={() => change({ wallArt: [...wallpaperIcons] })}
                    >
                      Reset artwork
                    </button>
                    {wallSlot === 6 && (
                      <>
                        {range("scale", "Artwork size", 0.3, 1.6, 0.05)}
                        {range("angle", "Rotation", -90, 90, 1)}
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <div className="slots">
                      {(["icon", "second"] as const).map((s, i) => (
                        <button
                          key={s}
                          aria-pressed={slot === s}
                          onClick={() => setSlot(s)}
                        >
                          {d[s] && <img src={icons[d[s]]} />}
                          {i ? "Second" : "Primary"}
                        </button>
                      ))}
                    </div>
                    {slot === "second" && (
                      <button
                        onClick={() =>
                          change({
                            second: "",
                            ...(d.fmt === 2
                              ? { story: "one" }
                              : { layout: "single" }),
                          })
                        }
                      >
                        Remove second
                      </button>
                    )}
                    {slot === "icon" && (
                      <>
                        {range("scale", "Artwork size", 0.3, 1.6, 0.05)}
                        {range("angle", "Rotation", -90, 90, 1)}
                      </>
                    )}
                  </>
                )}
                <input
                  aria-label="Search illustrations"
                  type="search"
                  placeholder="Search illustrations"
                  value={q}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <select
                  aria-label="Category"
                  value={group}
                  onChange={(e) => setGroup(e.target.value)}
                >
                  {["All", ...new Set(Object.values(groups))].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
                <div className="grid">
                  {art.map((k) => (
                    <button
                      key={k}
                      title={k}
                      aria-pressed={
                        wall ? d.wallArt[wallSlot] === k : d[slot] === k
                      }
                      onClick={() =>
                        wall
                          ? change({
                              wallArt: d.wallArt.map((v, i) =>
                                i === wallSlot ? k : v,
                              ),
                            })
                          : change({
                              [slot]: k,
                              ...(slot === "second"
                                ? d.fmt === 2
                                  ? { story: "two" }
                                  : d.layout === "single"
                                    ? { layout: "pair" }
                                    : {}
                                : {}),
                            })
                      }
                    >
                      <img
                        loading="lazy"
                        alt={k}
                        src={thumbnails[k] || icons[k]}
                      />
                    </button>
                  ))}
                </div>
                {!art.length && "No matches"}
              </>
            )}
            {tab === "Media" &&
              (wall ? (
                <p>
                  Choose artwork for the wallpaper in Artwork. Speaker photos
                  and sponsors are available on event graphics.
                </p>
              ) : (
                <>
                  {media("photos", "Speaker photos")}
                  <p>Photos replace the illustrations and crop to squares.</p>
                  {media("logos", "Sponsor logos")}
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={d.blackLogos}
                      onChange={() => change({ blackLogos: !d.blackLogos })}
                    />
                    Black sponsor logos
                  </label>
                  <p>
                    The sponsor strip matches the background. Use transparent
                    logos for black lettering, or uncheck to keep original
                    colors.
                  </p>
                  <p>
                    Use only public event images. Saved images are compressed
                    and may be publicly accessible through the parent page.
                  </p>
                </>
              ))}
            {tab === "Saved" && (
              <>
                <p>
                  Use public event details only. This library may inherit public
                  access.
                </p>
                <strong>Shared designs</strong>
                <p>
                  {status ||
                    (!rows.length
                      ? "Save a design to see it here."
                      : "Open a design to edit or save a copy.")}
                </p>
                {rows.map((r) => (
                  <button className="pick" key={r.id} onClick={() => open(r)}>
                    <img
                      alt=""
                      style={{ background: r.d.color }}
                      src={icons[r.d.icon]}
                    />
                    <div>
                      {r.d.title}
                      <small>{formats[r.d.fmt]}</small>
                    </div>
                  </button>
                ))}
              </>
            )}
          </article>
        </aside>
      </div>
      {(result || confirm !== false) && (
        <Modal
          label={result ? "PNG export" : "Discard unsaved changes?"}
          close={() => {
            setExport("");
            setConfirmation(false);
          }}
        >
          {result ? (
            <>
              <img src={result} alt="Full resolution PNG" />
              <p>
                If the download didn’t start, right-click or hold the image to
                save it.
              </p>
              <button onClick={() => setExport("")}>Done</button>
            </>
          ) : (
            <>
              <p>Discard unsaved changes?</p>
              <button onClick={() => setConfirmation(false)}>Cancel</button>
              <button onClick={() => open(confirm || null, true)}>
                Discard
              </button>
            </>
          )}
        </Modal>
      )}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(
  <NotionCustomBlock>
    <App />
  </NotionCustomBlock>,
);
