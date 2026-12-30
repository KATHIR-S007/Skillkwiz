function escapePdfText(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function buildMinimalPdf(title: string, lines: string[]): Blob {
  const safeTitle = escapePdfText(title);
  const contentLines = [
    "BT",
    "/F1 18 Tf",
    "50 760 Td",
    `(${safeTitle}) Tj`,
    "/F1 12 Tf",
    "0 -28 Td",
    ...lines.flatMap((line) => [`(${escapePdfText(line)}) Tj`, "0 -20 Td"]),
    "ET",
  ].join("\n");

  const obj1 = "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n";
  const obj2 = "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n";
  const obj3 =
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R >> >> /MediaBox [0 0 612 792] /Contents 5 0 R >>\nendobj\n";
  const obj4 =
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n";
  const obj5 = `5 0 obj\n<< /Length ${contentLines.length} >>\nstream\n${contentLines}\nendstream\nendobj\n`;

  const header = "%PDF-1.4\n";
  const parts = [obj1, obj2, obj3, obj4, obj5];
  let offset = header.length;
  const offsets = [0];

  for (const part of parts) {
    offsets.push(offset);
    offset += part.length;
  }

  const xref = [
    "xref",
    `0 ${offsets.length}`,
    ...offsets.map((off, idx) =>
      idx === 0
        ? "0000000000 65535 f "
        : `${String(off).padStart(10, "0")} 00000 n `
    ),
  ].join("\n");

  const trailer = `\ntrailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${offset}\n%%EOF`;
  return new Blob([header + parts.join("") + xref + trailer], {
    type: "application/pdf",
  });
}

export function triggerDummyDownload(
  filename: string,
  title: string,
  lines: string[] = [
    "SkillKwiz - Verified Skill Assessment Platform",
    "This is a sample dummy document generated for demonstration.",
    `Generated on: ${new Date().toLocaleDateString()}`,
  ]
): void {
  const blob = buildMinimalPdf(title, lines);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename.endsWith(".pdf") ? filename : `${filename}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
