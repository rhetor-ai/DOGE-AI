import assert from 'node:assert/strict';
import test from 'node:test';
import { twitterReadConfig } from './read-config';

test('a dedicated read key overrides only the legacy reader', () => {
  assert.deepEqual(
    twitterReadConfig({ BLIPBIRD_API_KEY: ' new ', TWITTER_IO_API_KEY: 'old' }),
    { baseUrl: 'https://api.blipbird.com', apiKey: 'new' },
  );
});

test('a legacy key is never sent to the replacement host', () => {
  assert.deepEqual(
    twitterReadConfig({ BLIPBIRD_API_KEY: ' ', TWITTER_IO_API_KEY: 'old' }),
    { baseUrl: 'https://api.twitterapi.io', apiKey: 'old' },
  );
});

test('missing credentials fail at startup', () => {
  assert.throws(() => twitterReadConfig({}), /BLIPBIRD_API_KEY/);
});
