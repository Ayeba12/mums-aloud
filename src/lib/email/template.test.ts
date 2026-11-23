import { describe, expect, it } from "vitest";
import { button, buttonRow, shell } from "./template";

describe("email buttons", () => {
  const row = buttonRow([
    { label: "Reply to Amara", href: "mailto:amara@example.com" },
    { label: "Open the applications sheet", href: "https://example.com", variant: "secondary" },
  ]);

  it("puts each pill's colour on a table cell, so it survives apps that drop styles and Outlook", () => {
    expect(button({ label: "Go", href: "https://example.com" })).toMatch(/<td class="btn-cell"[^>]*bgcolor="#8b0e42"/);
    expect(button({ label: "Go", href: "https://example.com", variant: "secondary" })).toMatch(/<td class="btn-cell"[^>]*border:2px solid #8b0e42/);
  });

  it("lays buttons out as inline blocks that drop below one another when there is no room", () => {
    expect(row.match(/class="btn-wrap" style="display:inline-block;/g)).toHaveLength(2);
    expect(row.match(/class="btn-table"/g)).toHaveLength(2);
    // A label may wrap inside a very narrow column rather than run off the screen.
    expect(row).not.toContain("white-space:nowrap");
  });

  it("escapes what goes into a button", () => {
    const html = button({ label: "<b>x</b>", href: 'https://example.com/?a="1"' });
    expect(html).toContain("&lt;b&gt;x&lt;/b&gt;");
    expect(html).toContain("&quot;1&quot;");
  });
});

describe("email shell", () => {
  const html = shell({ title: "t", preheader: "p", origin: "https://example.com", body: "<p>body</p>", footerNote: "n" });

  it("is a fluid column up to 600px, so phones that ignore media queries still fit it on screen", () => {
    expect(html).toContain('class="wrap" width="100%"');
    expect(html).toContain("max-width:600px");
    // The only fixed 600px table is the one Outlook for Windows reads inside its conditional comment.
    const outsideMso = html.replace(/<!--\[if mso\]>[\s\S]*?<!\[endif\]-->/g, "");
    expect(outsideMso).not.toMatch(/width="600"|[^-]width:600px/);
  });

  it("still gives phones that honour media queries full-width buttons", () => {
    expect(html).toMatch(/@media \(max-width:480px\)\{\.btn-wrap\{display:block !important;[^}]*\}\.btn-table\{width:100% !important;\}\.btn\{display:block !important;/);
  });
});
