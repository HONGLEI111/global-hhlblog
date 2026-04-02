// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />
/// <reference types="vite/client" />
/// <reference types="../vendor/integration/types.d.ts" />
PUBLIC_PAYLOAD_URL=http://localhost:3000
interface ImportMetaEnv {
  readonly PUBLIC_PAYLOAD_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
