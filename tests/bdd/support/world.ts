import { World, type IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import type { Browser, BrowserContext, Page, APIRequestContext } from 'playwright'; // NOU: adăugat APIRequestContext
import { AboutPage, AddCarPage, AddOwnerPage, CarsPage, OwnerCarsPage, OwnersPage, ViewCarPage } from '../../ui/pages';
import { InsuranceApiClient } from '../../api/client/insurance-api.client'; // NOU: Clientul tău de API

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  
  apiContext!: APIRequestContext; // NOU
  apiClient!: InsuranceApiClient; // NOU
  
  // Variabile temporare pentru curățenie (cleanup) la finalul testului // NOU
  tempOwnerId?: string; 
  tempCarId?: string;

  ownersPage!: OwnersPage;
  addOwnerPage!: AddOwnerPage;
  ownerCarsPage!: OwnerCarsPage;
  addCarPage!: AddCarPage;
  carsPage!: CarsPage;
  viewCarPage!: ViewCarPage;
  aboutPage!: AboutPage;

  ownerRowCountBeforeFilter?: number;

  constructor(options: IWorldOptions) {
    super(options);
  }

  setPage(page: Page) {
    this.page = page;
    this.ownersPage = new OwnersPage(page);
    this.addOwnerPage = new AddOwnerPage(page);
    this.ownerCarsPage = new OwnerCarsPage(page);
    this.addCarPage = new AddCarPage(page);
    this.carsPage = new CarsPage(page);
    this.viewCarPage = new ViewCarPage(page);
    this.aboutPage = new AboutPage(page);
  }
}

setWorldConstructor(CustomWorld);