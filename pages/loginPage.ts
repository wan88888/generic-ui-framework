import { BasePage } from './basePage';
import { logger } from '../utils/logging'; 

// Constants for selectors and URLs
const SELECTORS = {
  USERNAME: '#user-name',
  PASSWORD: '#password',
  LOGIN_BUTTON: '#login-button',
  ERROR_MESSAGE: '[data-test="error"]'
};

const URLS = {
  INVENTORY: '/inventory.html'
};

export class LoginPage extends BasePage {
  constructor() {
    super();
  }

  async login(username: string, password: string): Promise<boolean> {
    try {
      await this.fillLoginForm(username, password);
      await this.submitLogin();
      return await this.verifyLoginResult();
    } catch (error) {
      logger.info(`Login failed: ${error.message}`);
      return false;
    }
  }

  private async fillLoginForm(username: string, password: string): Promise<void> {
    await this.fill(SELECTORS.USERNAME, username);
    logger.info(`Filled username: ${username}`);
    await this.fill(SELECTORS.PASSWORD, password);
    logger.info('Filled password');
  }

  private async submitLogin(): Promise<void> {
    await this.click(SELECTORS.LOGIN_BUTTON);
    logger.info('Clicked login button');
    await this.page.waitForTimeout(2000); // Wait for response
  }

  private async verifyLoginResult(): Promise<boolean> {
    const currentUrl = this.page.url();
    
    if (currentUrl.includes(URLS.INVENTORY)) {
      return true;
    }
    
    const errorElement = await this.page.$(SELECTORS.ERROR_MESSAGE);
    if (errorElement) {
      const errorText = await errorElement.textContent();
      logger.info(`Login failed with error: ${errorText}`);
    }
    
    return false;
  }

  async getErrorMessage(): Promise<string | null> {
    const errorElement = await this.page.$(SELECTORS.ERROR_MESSAGE);
    return errorElement ? await errorElement.textContent() : null;
  }

  async hasErrorMessage(): Promise<boolean> {
    return await this.isVisible(SELECTORS.ERROR_MESSAGE);
  }
}