// AUTOMATING AMAZON SITE INTERACTIONS WITH CYPRESS
// This guide demonstrates how to automate basic interactions with Amazon using Cypress

// SETUP AND INSTALLATION
// First, ensure you have Node.js installed
// Then set up a new project and install Cypress:
// mkdir amazon-automation
// cd amazon-automation
// npm init -y
// npm install cypress --save-dev
// npx cypress open (to initialize cypress)

// Create a new test file in cypress/e2e folder named amazon-automation.cy.js

// BASIC AMAZON AUTOMATION TEST
describe('Amazon Site Automation', () => {
  beforeEach(() => {
    // Visit Amazon website
    // Note: Amazon may detect automation tools and might show captcha
    cy.visit('https://www.amazon.com');
    
    // If you need to handle cookies consent, add code here
    // cy.get('#sp-cc-accept').click();
  });

  it('should search for a product and select an option', () => {
    // Type a search term in the search box
    cy.get('#twotabsearchtextbox').type('laptop');
    
    // Click the search button
    cy.get('#nav-search-submit-button').click();
    
    // Wait for results to load and verify we're on the search results page
    cy.url().should('include', 'laptop');
    cy.get('.s-result-item').should('be.visible');
    
    // Select the first product from search results
    cy.get('.s-result-item [data-component-type="s-product-image"] a').first().click();
    
    // Verify we've navigated to a product page
    cy.get('#productTitle').should('be.visible');
    
    // Add to cart (if desired)
    cy.get('#add-to-cart-button').click();
    
    // Verify item added to cart
    cy.get('#NATC_SMART_WAGON_CONF_MSG_SUCCESS').should('be.visible');
  });

  it('should navigate categories and select options', () => {
    // Open the hamburger menu to access categories
    cy.get('#nav-hamburger-menu').click();
    
    // Wait for the side menu to appear
    cy.get('#hmenu-content').should('be.visible');
    
    // Select a main category (e.g., Electronics)
    cy.get('#hmenu-content .hmenu-item').contains('Electronics').click();
    
    // Select a subcategory (e.g., Computers & Accessories)
    cy.get('#hmenu-content .hmenu-item').contains('Computers & Accessories').click();
    
    // Verify we're on the category page
    cy.url().should('include', 'electronics');
    
    // Select a product from category page
    cy.get('.s-result-item [data-component-type="s-product-image"] a').eq(2).click();
  });

  it('should filter search results', () => {
    // Search for a product
    cy.get('#twotabsearchtextbox').type('smartphone');
    cy.get('#nav-search-submit-button').click();
    
    // Apply a price filter
    cy.get('[data-csa-c-content-id="p_36/1253507011"]').click();
    
    // Apply a brand filter (e.g., Samsung)
    cy.get('[aria-label="Samsung"]').click();
    
    // Sort by (e.g., Price: High to Low)
    cy.get('#a-autoid-0-announce').click();
    cy.get('#s-result-sort-select_2').click();
    
    // Verify filter has been applied
    cy.url().should('include', 'Samsung');
  });

  it('should handle login process', () => {
    // Click on sign in
    cy.get('#nav-link-accountList').click();
    
    // Input email
    cy.get('#ap_email').type('your-test-email@example.com');
    
    // Click continue
    cy.get('#continue').click();
    
    // Input password
    cy.get('#ap_password').type('your-test-password');
    
    // Click submit
    cy.get('#signInSubmit').click();
    
    // Note: For testing purposes, use a test account or mock this interaction
    // Actual login testing in Cypress should be done with cy.session or programmatic login
  });

  it('should add item to wishlist', () => {
    // Search for an item
    cy.get('#twotabsearchtextbox').type('headphones');
    cy.get('#nav-search-submit-button').click();
    
    // Click on a product
    cy.get('.s-result-item [data-component-type="s-product-image"] a').first().click();
    
    // Add to wishlist
    cy.get('#add-to-wishlist-button-submit').click();
    
    // Handle the wishlist modal
    cy.get('#WLHUC_result_success').should('be.visible');
  });
});

// ADVANCED TECHNIQUES

// 1. Handling captchas and anti-bot measures
// Amazon uses sophisticated anti-bot measures. For real testing:
// - Use cy.session to maintain login state
// - Consider using API calls instead of UI for some operations
// - Add random delays and human-like interaction patterns

// 2. Custom command for product search
Cypress.Commands.add('searchAndSelectProduct', (searchTerm, resultIndex = 0) => {
  cy.get('#twotabsearchtextbox').clear().type(searchTerm);
  cy.get('#nav-search-submit-button').click();
  cy.get('.s-result-item [data-component-type="s-product-image"] a').eq(resultIndex).click();
});

// Usage:
// cy.searchAndSelectProduct('wireless mouse', 2);

// 3. Handle country/region selection
Cypress.Commands.add('selectCountry', (country) => {
  cy.get('#nav-global-location-popover-link').click();
  cy.get('#GLUXCountryListDropdown').click();
  cy.get(`#GLUXCountryList_${country}`).click();
  cy.get('#GLUXCountryList-announce').contains(country);
  cy.get('#GLUXConfirmClose').click();
});

// 4. Handle dynamic content loading
Cypress.Commands.add('waitForProductLoad', () => {
  cy.get('#productTitle', { timeout: 10000 }).should('be.visible');
  cy.get('#imgTagWrapperId', { timeout: 10000 }).should('be.visible');
});

// BEST PRACTICES FOR AMAZON AUTOMATION

// 1. Avoid detection
// - Add random delays between actions
cy.wait(Math.floor(Math.random() * 3000) + 1000);

// - Simulate human-like mouse movements
cy.get('#twotabsearchtextbox').trigger('mouseover')
  .wait(300)
  .trigger('mousedown')
  .wait(200)
  .trigger('mouseup')
  .click();

// 2. Use robust selectors
// Prefer data attributes over CSS classes or XPaths when possible
// Bad: cy.get('.a-button-input')
// Better: cy.get('[data-action-type="add-to-cart"]')

// 3. Handle various states
// Products can be out of stock, have different buying options, etc.
cy.get('body').then(($body) => {
  if ($body.find('#outOfStock').length > 0) {
    // Handle out of stock case
  } else if ($body.find('#add-to-cart-button').length > 0) {
    // Add to cart
    cy.get('#add-to-cart-button').click();
  }
});

// 4. Handle Amazon's A/B testing
// Amazon frequently changes UI elements for testing
// Use conditional logic and multiple selector options
cy.get('body').then(($body) => {
  if ($body.find('#old-style-button').length > 0) {
    cy.get('#old-style-button').click();
  } else {
    cy.get('#new-style-button').click();
  }
});

// IMPORTANT NOTES
// 1. Amazon's terms of service may prohibit scraping or automated interactions
// 2. Use this code responsibly and only for legitimate testing purposes
// 3. Running these tests frequently might lead to IP blocking
// 4. Consider using Amazon's official APIs for product information when possible
