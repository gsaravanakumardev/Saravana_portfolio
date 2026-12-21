import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE_URL } from "@/data/site";

type CommentContext = {
  pageTitle: string;
  pagePath: string;
  sectionTitle: string;
  elementTag: string;
  elementLabel: string;
  elementWidth: number;
  elementHeight: number;
  documentX: number;
  documentY: number;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isText(value: unknown, maxLength: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}

function isFiniteCoordinate(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 100_000;
}

function isCommentContext(value: unknown): value is CommentContext {
  if (!isRecord(value)) return false;

  return (
    isText(value.pageTitle, 180) &&
    isText(value.pagePath, 500) &&
    value.pagePath.startsWith("/") &&
    !value.pagePath.startsWith("//") &&
    !value.pagePath.includes("\\") &&
    !/[\u0000-\u001f]/.test(value.pagePath) &&
    isText(value.sectionTitle, 180) &&
    isText(value.elementTag, 30) &&
    /^[a-z][a-z0-9-]*$/.test(value.elementTag) &&
    isText(value.elementLabel, 240) &&
    isFiniteCoordinate(value.elementWidth) &&
    isFiniteCoordinate(value.elementHeight) &&
    isFiniteCoordinate(value.documentX) &&
    isFiniteCoordinate(value.documentY)
  );
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON" }, { status: 400 });
  }

  if (!isRecord(body)) {
    return NextResponse.json({ error: "Invalid comment details" }, { status: 400 });
  }

  const { comment, x, y, context } = body;
  if (
    !isText(comment, 2_000) ||
    !isFiniteCoordinate(x) ||
    !isFiniteCoordinate(y) ||
    !isCommentContext(context)
  ) {
    return NextResponse.json({ error: "Invalid comment details" }, { status: 400 });
  }

  const pageUrl = new URL(context.pagePath, SITE_URL);
  if (pageUrl.origin !== new URL(SITE_URL).origin) {
    return NextResponse.json({ error: "Invalid page path" }, { status: 400 });
  }

  const safe = {
    comment: escapeHtml(comment.trim()),
    pageTitle: escapeHtml(context.pageTitle.trim()),
    pagePath: escapeHtml(context.pagePath),
    pageUrl: escapeHtml(pageUrl.toString()),
    sectionTitle: escapeHtml(context.sectionTitle.trim()),
    elementTag: escapeHtml(context.elementTag),
    elementLabel: escapeHtml(context.elementLabel.trim()),
    elementWidth: Math.round(context.elementWidth),
    elementHeight: Math.round(context.elementHeight),
    viewportX: Math.round(x),
    viewportY: Math.round(y),
    documentX: Math.round(context.documentX),
    documentY: Math.round(context.documentY),
  };
  const text = [
    "New portfolio comment",
    "",
    `Comment: ${comment.trim()}`,
    "",
    `Page: ${context.pageTitle.trim()}`,
    `Path: ${context.pagePath}`,
    `Open page: ${pageUrl.toString()}`,
    `Section: ${context.sectionTitle.trim()}`,
    `Element: <${context.elementTag}> ${context.elementLabel.trim()}`,
    `Element size: ${safe.elementWidth} × ${safe.elementHeight}px`,
    `Viewport position: x ${safe.viewportX}, y ${safe.viewportY}`,
    `Page position: x ${safe.documentX}, y ${safe.documentY}`,
  ].join("\n");
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #f5f4f2; border-radius: 12px; color: #121214;">
      <div style="background: #F24E1E; border-radius: 8px; padding: 20px 24px; margin-bottom: 20px;">
        <h1 style="color: white; margin: 0; font-size: 20px;">New portfolio comment</h1>
      </div>
      <div style="background: white; border-radius: 8px; padding: 20px; border-left: 3px solid #F24E1E;">
        <h2 style="margin: 0 0 8px; font-size: 13px; color: #85858b;">COMMENT</h2>
        <p style="font-size: 16px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${safe.comment}</p>
      </div>
      <div style="background: white; border-radius: 8px; padding: 20px; margin-top: 12px;">
        <h2 style="margin: 0 0 12px; font-size: 13px; color: #85858b;">WHERE IT WAS LEFT</h2>
        <p style="margin: 6px 0;"><strong>Page:</strong> <a href="${safe.pageUrl}" style="color: #F24E1E;">${safe.pageTitle}</a></p>
        <p style="margin: 6px 0;"><strong>Path:</strong> ${safe.pagePath}</p>
        <p style="margin: 6px 0;"><strong>Section:</strong> ${safe.sectionTitle}</p>
        <p style="margin: 6px 0;"><strong>Element:</strong> &lt;${safe.elementTag}&gt; ${safe.elementLabel}</p>
        <p style="margin: 6px 0;"><strong>Element size:</strong> ${safe.elementWidth} × ${safe.elementHeight}px</p>
        <p style="margin: 6px 0;"><strong>Viewport position:</strong> x ${safe.viewportX}, y ${safe.viewportY}</p>
        <p style="margin: 6px 0;"><strong>Page position:</strong> x ${safe.documentX}, y ${safe.documentY}</p>
      </div>
      <p style="margin: 20px 0 0; color: #85858b; font-size: 12px; text-align: center;">Sent via ${escapeHtml("gsaravanakumar.design")} · Figma Dock</p>
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "Portfolio: New Comment",
      text,
      html,
    });
  } catch (error) {
    console.error("Comment email error:", error);
    return NextResponse.json({ error: "Failed to send comment" }, { status: 500 });
  }

  return NextResponse.json({ message: "Comment sent successfully" }, { status: 200 });
}
