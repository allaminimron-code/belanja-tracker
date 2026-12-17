/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  readonly VITE_ADMIN_TWIG_USER: string;
  readonly VITE_ADMIN_TWIG_PASS: string;
  readonly VITE_ADMIN_KIMY_USER: string;
  readonly VITE_ADMIN_KIMY_PASS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
