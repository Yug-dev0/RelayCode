import { makeSecretProviderDefinitionRegistry } from "@relaycode/secret-provider-core/shared/definition";
import * as OnePassword from "@relaycode/secret-provider-onepassword/shared/definition";

export const builtInSecretProviderDefinitions = makeSecretProviderDefinitionRegistry([
  OnePassword.definition,
]);
