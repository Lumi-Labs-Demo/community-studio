import { NotionDataSource } from "@notionhq/custom-blocks/data-sources";
import { createPage, NotionPage } from "@notionhq/custom-blocks/pages";
import { useState, useEffect } from "react";
import { parse, type Draft } from "./studio";
const ds = NotionDataSource.fromKey("designs");
function rich(s: string) {
  if (typeof s !== "string" || s.length > 175000)
    throw Error("Design too large. Try smaller images.");
  return (s.match(/[\s\S]{1,1800}/gu) || []).map((content) => ({
    type: "text",
    text: { content },
  }));
}
export type Row = { id: string; d: Draft; raw: string };

export function useLibrary() {
  const [rows, setRows] = useState<Row[]>([]),
    [status, setStatus] = useState("Loading designs…"),
    [ready, setReady] = useState(false);
  useEffect(() => {
    let stop = () => {},
      live = true;
    ds.get()
      .then((b) => {
        if (!live) return;
        if (b.status === "error" || b.type !== "available") {
          setStatus("Library unavailable. Check Notion access.");
          return;
        }
        stop = ds.createQuery().subscribe({
          limit: 999,
          onSnapshot: (s) => {
            if (!live || s.status === "loading") return;
            if (s.status === "error") {
              setReady(false);
              setStatus("Could not read designs");
              return;
            }
            const a: Row[] = [];
            for (const { data, page } of s.items) {
              const p = data.getPropertyByKey("design");
              if (p?.type === "rich_text") {
                if (p.richText?.some((t) => t.type !== "text" || t.href))
                  continue;
                const raw = (p.richText || [])
                  .map(
                    (t) =>
                      t.plainText ??
                      (t.text as { content?: string })?.content ??
                      "",
                  )
                  .join("");
                try {
                  a.push({ id: page.target.pageId, d: parse(raw), raw });
                } catch {
                  /* Unsupported rows stay untouched; report skipped rows below. */
                }
              }
            }
            setRows(a);
            setReady(true);
            setStatus(
              s.hasMore
                ? "Showing first 999"
                : s.items.length > a.length
                  ? "Some designs could not be read"
                  : "",
            );
          },
          onError: () => {
            if (live) {
              setReady(false);
              setStatus("Library disconnected");
            }
          },
        });
      })
      .catch(() => setStatus("Library unavailable"));
    return () => {
      live = false;
      stop();
    };
  }, []);
  async function persist(d: Draft, active?: Row) {
    if (!ready) throw Error("Wait for the library to reconnect.");
    if (!d.title.trim()) throw Error("Enter an event name.");
    const raw = JSON.stringify(d),
      properties = {
        event: { type: "title" as const, title: rich(d.title) },
        design: { type: "rich_text" as const, richText: rich(raw) },
      };
    let id = active?.id;
    if (id) {
      if (!active || rows.find((r) => r.id === id)?.raw !== active?.raw)
        throw Error("Design changed. Save a copy instead.");
      const r = await NotionPage.fromId(id).updateByKey({
        dataSource: ds,
        properties,
      });
      if (r.status === "error") throw Error(r.error.code);
    } else {
      const r = await createPage({ parent: ds, properties });
      if (r.status === "error") throw Error(r.error.code);
      id = r.page.target.pageId;
    }
    return { d, id, raw };
  }
  return { rows, status, ready, persist };
}
