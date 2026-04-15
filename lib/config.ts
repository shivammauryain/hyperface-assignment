function getEnvValue(key: string, fallback = ""): string {
  const value = process.env[key];

  if (!value) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(`Missing required environment variable: ${key}`);
    }

    return fallback;
  }

  return value;
}

export const env = {
  supabaseUrl: getEnvValue(
    "NEXT_PUBLIC_SUPABASE_URL",
    "https://placeholder.supabase.co",
  ),
  supabaseAnonKey: getEnvValue(
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "placeholder-anon-key",
  ),
  geminiApiKey: getEnvValue("GEMINI_API_KEY", "placeholder-gemini-key"),
} as const;

export function hasConfiguredEnv(): boolean {
  return !(
    env.supabaseUrl.includes("placeholder") ||
    env.supabaseAnonKey === "placeholder-anon-key" ||
    env.geminiApiKey === "placeholder-gemini-key"
  );
}
