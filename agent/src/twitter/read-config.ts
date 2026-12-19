export function twitterReadConfig(env: Record<string, string | undefined>) {
  const key = env.BLIPBIRD_API_KEY?.trim();
  if (key) {
    return { baseUrl: 'https://api.blipbird.com', apiKey: key };
  }
  if (env.TWITTER_IO_API_KEY?.trim()) {
    return {
      baseUrl: 'https://api.twitterapi.io',
      apiKey: env.TWITTER_IO_API_KEY.trim(),
    };
  }
  throw new Error('Configure BLIPBIRD_API_KEY for live X ingestion');
}
