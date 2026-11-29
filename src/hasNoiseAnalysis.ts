export function hasNoiseAnalysis(netList: string): boolean {
  const lines = netList.split(/\r?\n/);
  let controlDepth = 0;

  for (let lineIndex = 1; lineIndex < lines.length; lineIndex++) {
    const trimmed = lines[lineIndex].trimStart();
    if (!trimmed || trimmed.startsWith("*")) {
      continue;
    }
    if (/^\.control\b/i.test(trimmed)) {
      controlDepth++;
      continue;
    }
    if (/^\.endc\b/i.test(trimmed)) {
      controlDepth = Math.max(0, controlDepth - 1);
      continue;
    }
    if (controlDepth === 0 && /^\.noise\b/i.test(trimmed)) {
      return true;
    }
  }

  return false;
}
