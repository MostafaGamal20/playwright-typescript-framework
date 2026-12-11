/**
 * Demo sites used by this suite. Override with environment variables when the
 * demo sites move; nothing here points at a private or client system.
 */
export const URLS = {
  sauceDemo: process.env.UI_BASE_URL ?? 'https://www.saucedemo.com',
  theInternet: process.env.THE_INTERNET_URL ?? 'https://the-internet.herokuapp.com'
} as const;
