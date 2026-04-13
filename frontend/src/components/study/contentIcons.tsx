import { ClipboardList, FileText, Play, Radio } from "lucide-react";

export function contentTypeIcon(type: string) {
  const t = type.toLowerCase();
  if (t.includes("video")) return Play;
  if (t.includes("note")) return FileText;
  if (t.includes("live")) return Radio;
  if (t.includes("test") || t.includes("mcq") || t.includes("mock")) return ClipboardList;
  return FileText;
}
