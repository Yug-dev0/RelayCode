import { describe, expect, it } from "vite-plus/test";
import type { EnvironmentProject } from "@relaycode/client-runtime/state/models";
import type { EnvironmentConnectionPhase } from "@relaycode/client-runtime/connection";
import { EnvironmentId } from "@relaycode/contracts";
import { pullRequestFallbackEnvironment } from "./pullRequestEnvironmentFallback";

const project = (environmentId: string, id: string, canonicalKey: string) =>
  ({
    environmentId,
    id,
    repositoryIdentity: { canonicalKey },
  }) as unknown as EnvironmentProject;

const projects = [
  project("laptop", "t3", "github.com/yug-dev0/relaycode"),
  project("desktop", "other", "github.com/yug-dev0/other"),
  project("server", "t3-copy", "github.com/yug-dev0/relaycode"),
];
const target = {
  environmentId: "laptop",
  projectId: "t3",
  repository: "yug-dev0/relaycode",
  host: "github.com",
};
const environment = (
  environmentId: string,
  connectionState: EnvironmentConnectionPhase = "connected",
  isEnabled = true,
) => ({ environmentId: EnvironmentId.make(environmentId), connectionState, isEnabled });

describe("pullRequestFallbackEnvironment", () => {
  it("moves to a connected copy of the repository when the original is down", () => {
    expect(
      pullRequestFallbackEnvironment(target, projects, [
        environment("desktop"),
        environment("server"),
      ]),
    ).toEqual({ environmentId: "server", projectId: "t3-copy" });
  });

  it("stays put while the original is connected or nothing else holds the repository", () => {
    expect(
      pullRequestFallbackEnvironment(target, projects, [
        environment("laptop"),
        environment("server"),
      ]),
    ).toBe(null);
    expect(pullRequestFallbackEnvironment(target, projects, [environment("desktop")])).toBe(null);
  });
});
