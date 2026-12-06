import { defineConfig, devices } from "@playwright/test";

const hostname = "127.0.0.1";
const port = 3137;
const baseURL = `http://${hostname}:${port}`;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  workers: 2,
  use: {
    ...devices["Desktop Chrome"],
    channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL || undefined,
    baseURL,
    trace: "retain-on-failure",
  },
  webServer: {
    command: `npm run start -- --hostname ${hostname} --port ${port}`,
    url: baseURL,
    reuseExistingServer: false,
  },
});
