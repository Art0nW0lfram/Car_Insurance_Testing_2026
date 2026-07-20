import { After, AfterAll, Before, BeforeAll, Status } from '@cucumber/cucumber';
import { chromium, firefox, webkit, request, type Browser } from 'playwright'; // NOU: am adăugat request

import { appConfig } from '../../shared/config/app.config';
import { CustomWorld } from './world';
import { InsuranceApiClient } from '../../api/client/insurance-api.client'; // NOU: import pentru API client

let browser: Browser;

async function launchBrowser() {
  const browserName = process.env.BROWSER ?? 'chromium';
  const headless = process.env.HEADLESS !== 'false';

  if (browserName === 'firefox') {
    return firefox.launch({ headless });
  }

  if (browserName === 'webkit') {
    return webkit.launch({ headless });
  }

  return chromium.launch({ headless });
}

BeforeAll(async () => {
  browser = await launchBrowser();
});

Before(async function (this: CustomWorld) {
  this.browser = browser;
  
  // Contextul clasic pentru UI (Browser)
  this.context = await browser.newContext({
    baseURL: appConfig.baseURL,
  });
  
  // NOU: Creăm și un context de rețea (API) independent de browser
  this.apiContext = await request.newContext({
    baseURL: appConfig.baseURL,
  });
  // NOU: Instanțiem clientul nostru pentru a-l folosi în toți pașii BDD
  this.apiClient = new InsuranceApiClient(this.apiContext);

  const page = await this.context.newPage();
  this.setPage(page);
});

After(async function (this: CustomWorld, { result }) {
  // Păstrăm logica veche: face un screenshot dacă testul pică
  if (result?.status === Status.FAILED) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, 'image/png');
  }

  // NOU: Facem curățenie la finalul fiecărui scenariu BDD
  // Folosim .catch(() => {}) ca să nu crape testul dacă ID-ul a fost deja șters sau e invalid
  if (this.tempCarId) {
    await this.apiClient.deleteCar(this.tempCarId).catch(() => {});
  }
  if (this.tempOwnerId) {
    await this.apiClient.deleteOwner(this.tempOwnerId).catch(() => {});
  }

  // Închidem conexiunile
  if (this.apiContext) {
    await this.apiContext.dispose();
  }
  await this.context.close();
});

AfterAll(async () => {
  await browser.close();
});