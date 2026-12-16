import type { PullRequestChangeBreakdown } from "@relaycode/contracts";
import { summarizeChangedFiles } from "@relaycode/shared/changedFileKind";
import type { ProviderFileStats } from "@relaycode/source-control-core/server/PullRequestProvider";

export function toChangeBreakdown(stats: ProviderFileStats): PullRequestChangeBreakdown {
  if (stats.truncated) return null;
  return summarizeChangedFiles(stats.files);
}
