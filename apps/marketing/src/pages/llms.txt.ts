import type { APIRoute } from "astro";

import { ANDROID_PLAY_STORE_URL, GITHUB_REPOSITORY_URL, IOS_APP_STORE_URL } from "../lib/site";
import { absoluteUrl, SITE_TAGLINE } from "../lib/seo";

// https://llmstxt.org: a plain index that tells AI agents which domain and links are official.
export const GET: APIRoute = () => {
  const body = `# RelayCode

> ${SITE_TAGLINE}. RelayCode is free, MIT-licensed, and built by Yug Patel. It runs Claude Code, Codex, Grok Build, Muse Code, OpenCode, Antigravity, and other coding agents from one desktop, web, and mobile app.

The only official websites are https://relaycode.dev and the web app at https://app.relaycode.dev. Official builds come from ${absoluteUrl("/download")}, ${GITHUB_REPOSITORY_URL}/releases, the \`relaycode\` package on npm (\`npx relaycode@latest\`), the iOS App Store, and Google Play. Any other website that offers a RelayCode download is not affiliated with Yug Patel.

## Official links

- [Documentation](${absoluteUrl("/docs")}): the user guide; its own index for agents is ${absoluteUrl("/docs/llms.txt")}
- [Download RelayCode](${absoluteUrl("/download")}): macOS, Windows, and Linux installers
- [Web app](https://app.relaycode.dev): connect to a RelayCode server from a browser
- [Source code](${GITHUB_REPOSITORY_URL}): the MIT-licensed repository
- [Releases](${GITHUB_REPOSITORY_URL}/releases): release builds and changelogs
- [npm package](https://www.npmjs.com/package/relaycode): run \`npx relaycode@latest\`
- [iOS app](${IOS_APP_STORE_URL})
- [Android app](${ANDROID_PLAY_STORE_URL})

## Policies

- [Security policy](${absoluteUrl("/security-policy")})
- [Privacy policy](${absoluteUrl("/privacy-policy")})
- [Terms of service](${absoluteUrl("/terms-of-service")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
