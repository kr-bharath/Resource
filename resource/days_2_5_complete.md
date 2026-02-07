# DAYS 2-5: Cypress → Playwright → Python Automation Stack

---

# DAY 2: Cypress Fundamentals
**Time: 8 hours | Goal: Build production-ready Cypress test suite**

## HOUR 1: Setup & Architecture (1 hour)

### Installation
```bash
mkdir cypress-basics-india
cd cypress-basics-india
npm init -y
npm install cypress --save-dev
npx cypress open
```

### Project Structure
```
cypress-basics-india/
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.js
│   │   ├── forms.cy.js
│   │   ├── tables.cy.js
│   │   └── api.cy.js
│   ├── fixtures/
│   │   ├── users.json
│   │   ├── products.json
│   │   └── testData.json
│   ├── support/
│   │   ├── commands.js
│   │   └── e2e.js
│   └── downloads/
├── cypress.config.js
└── package.json
```

### Configure `cypress.config.js`
```javascript
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://practice.expandtesting.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 8000,
    video: false,
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
```

---

## HOUR 2-3: Core Test Writing (2 hours)

### Exercise 1: Login Tests (30 min)
Create `cypress/e2e/login.cy.js`:
```javascript
describe('Login Functionality', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('should login with valid credentials', () => {
    // TASK: Complete this test
    cy.get('[data-test="username"]').type('practice');
    cy.get('[data-test="password"]').type('SuperSecretPassword!');
    cy.get('[data-test="login-button"]').click();
    
    // Add assertions
    cy.url().should('include', '/secure');
    cy.get('.flash.success').should('be.visible');
  });

  it('should show error for invalid credentials', () => {
    // TASK: Fill in the test
    // 1. Enter wrong credentials
    // 2. Click login
    // 3. Assert error message appears
  });

  it('should validate empty fields', () => {
    // TASK: Test form validation
  });
});
```

**Solution:**
```javascript
describe('Login Functionality', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('should login with valid credentials', () => {
    cy.get('[data-test="username"]').type('practice');
    cy.get('[data-test="password"]').type('SuperSecretPassword!');
    cy.get('[data-test="login-button"]').click();
    
    cy.url().should('include', '/secure');
    cy.get('.flash.success')
      .should('be.visible')
      .and('contain', 'You logged into a secure area!');
  });

  it('should show error for invalid credentials', () => {
    cy.get('[data-test="username"]').type('wronguser');
    cy.get('[data-test="password"]').type('wrongpass');
    cy.get('[data-test="login-button"]').click();
    
    cy.get('.flash.error')
      .should('be.visible')
      .and('contain', 'Your username is invalid!');
  });

  it('should validate empty fields', () => {
    cy.get('[data-test="login-button"]').click();
    
    cy.get('[data-test="username"]').then($input => {
      expect($input[0].validationMessage).to.exist;
    });
  });
});
```

### Exercise 2: Form Testing with Fixtures (45 min)
Create `cypress/fixtures/users.json`:
```json
{
  "validUser": {
    "username": "practice",
    "password": "SuperSecretPassword!",
    "email": "test@example.com"
  },
  "invalidUsers": [
    {
      "username": "",
      "password": "test123",
      "expectedError": "Username is required"
    },
    {
      "username": "test",
      "password": "",
      "expectedError": "Password is required"
    }
  ]
}
```

Create `cypress/e2e/forms.cy.js`:
```javascript
describe('Form Testing', () => {
  let testData;

  before(() => {
    cy.fixture('users').then((data) => {
      testData = data;
    });
  });

  it('should submit form with fixture data', () => {
    cy.visit('/form');
    
    // TASK: Use testData.validUser to fill form
    cy.get('#username').type(testData.validUser.username);
    // Complete the rest
  });

  it('should validate multiple invalid inputs', () => {
    // TASK: Loop through testData.invalidUsers
    // Test each invalid case
  });
});
```

**Solution:**
```javascript
describe('Form Testing', () => {
  let testData;

  before(() => {
    cy.fixture('users').then((data) => {
      testData = data;
    });
  });

  it('should submit form with fixture data', () => {
    cy.visit('/form');
    
    cy.get('#username').type(testData.validUser.username);
    cy.get('#password').type(testData.validUser.password);
    cy.get('#email').type(testData.validUser.email);
    cy.get('button[type="submit"]').click();
    
    cy.get('.success-message').should('be.visible');
  });

  it('should validate multiple invalid inputs', () => {
    testData.invalidUsers.forEach((user) => {
      cy.visit('/form');
      
      if (user.username) cy.get('#username').type(user.username);
      if (user.password) cy.get('#password').type(user.password);
      
      cy.get('button[type="submit"]').click();
      cy.get('.error').should('contain', user.expectedError);
    });
  });
});
```

### Exercise 3: Table Handling (45 min)
Create `cypress/e2e/tables.cy.js`:
```javascript
describe('Table Data Extraction', () => {
  beforeEach(() => {
    cy.visit('/tables');
  });

  it('should extract all table data', () => {
    const tableData = [];
    
    // TASK: Extract all rows from table
    cy.get('table tbody tr').each(($row) => {
      const rowData = {};
      // Extract cells
      // Push to tableData
    }).then(() => {
      cy.log(JSON.stringify(tableData));
      expect(tableData).to.have.length.greaterThan(0);
    });
  });

  it('should find specific row by name', () => {
    // TASK: Find row containing "Rahul Kumar"
    // Assert his email is correct
  });

  it('should sort table data', () => {
    // TASK: Click sort header
    // Verify data is sorted correctly
  });
});
```

**Solution:**
```javascript
describe('Table Data Extraction', () => {
  beforeEach(() => {
    cy.visit('/tables');
  });

  it('should extract all table data', () => {
    const tableData = [];
    
    cy.get('table tbody tr').each(($row) => {
      const cells = $row.find('td');
      const rowData = {
        name: cells.eq(0).text().trim(),
        email: cells.eq(1).text().trim(),
        age: cells.eq(2).text().trim()
      };
      tableData.push(rowData);
    }).then(() => {
      cy.log(JSON.stringify(tableData, null, 2));
      expect(tableData).to.have.length.greaterThan(0);
      
      // Verify structure
      expect(tableData[0]).to.have.all.keys('name', 'email', 'age');
    });
  });

  it('should find specific row by name', () => {
    cy.get('table tbody tr')
      .contains('td', 'Rahul Kumar')
      .parent('tr')
      .within(() => {
        cy.get('td').eq(1).should('contain', '@');
      });
  });

  it('should sort table data', () => {
    // Get data before sort
    let beforeSort = [];
    cy.get('table tbody tr td:first-child').each(($cell) => {
      beforeSort.push($cell.text().trim());
    });
    
    // Click sort
    cy.get('th').contains('Name').click();
    
    // Verify sorted
    cy.get('table tbody tr td:first-child').then(($cells) => {
      const afterSort = $cells.map((i, el) => Cypress.$(el).text().trim()).get();
      const expectedSort = [...beforeSort].sort();
      expect(afterSort).to.deep.equal(expectedSort);
    });
  });
});
```

---

## HOUR 4-5: API Testing & Intercepts (2 hours)

### Exercise 4: API Testing with cy.request()
Create `cypress/e2e/api.cy.js`:
```javascript
describe('API Testing', () => {
  const baseURL = 'https://jsonplaceholder.typicode.com';

  it('should GET users list', () => {
    cy.request('GET', `${baseURL}/users`).then((response) => {
      // TASK: Add assertions
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an('array');
      // More assertions
    });
  });

  it('should POST new user', () => {
    const newUser = {
      name: 'Priya Sharma',
      email: 'priya@example.in',
      username: 'priya.sharma'
    };

    // TASK: POST request
    // Assert response
  });

  it('should validate response schema', () => {
    cy.request('GET', `${baseURL}/users/1`).then((response) => {
      // TASK: Validate all expected fields exist
      expect(response.body).to.have.all.keys(
        'id', 'name', 'username', 'email', 'address', 'phone', 'website', 'company'
      );
    });
  });
});
```

**Solution:**
```javascript
describe('API Testing', () => {
  const baseURL = 'https://jsonplaceholder.typicode.com';

  it('should GET users list', () => {
    cy.request('GET', `${baseURL}/users`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an('array');
      expect(response.body).to.have.length(10);
      expect(response.body[0]).to.have.property('name');
      expect(response.body[0]).to.have.property('email');
    });
  });

  it('should POST new user', () => {
    const newUser = {
      name: 'Priya Sharma',
      email: 'priya@example.in',
      username: 'priya.sharma'
    };

    cy.request('POST', `${baseURL}/users`, newUser).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.include(newUser);
      expect(response.body).to.have.property('id');
    });
  });

  it('should PUT update user', () => {
    const updatedUser = {
      id: 1,
      name: 'Updated Name',
      email: 'updated@example.in'
    };

    cy.request('PUT', `${baseURL}/users/1`, updatedUser).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.name).to.eq(updatedUser.name);
    });
  });

  it('should DELETE user', () => {
    cy.request('DELETE', `${baseURL}/users/1`).then((response) => {
      expect(response.status).to.eq(200);
    });
  });

  it('should validate response schema', () => {
    cy.request('GET', `${baseURL}/users/1`).then((response) => {
      expect(response.body).to.have.all.keys(
        'id', 'name', 'username', 'email', 'address', 'phone', 'website', 'company'
      );
      
      // Nested validation
      expect(response.body.address).to.have.property('city');
      expect(response.body.company).to.have.property('name');
    });
  });
});
```

### Exercise 5: Network Intercepts (45 min)
```javascript
describe('Network Intercepts', () => {
  it('should intercept and modify API response', () => {
    // TASK: Intercept /api/users
    // Return mock data
    cy.intercept('GET', '**/users', {
      statusCode: 200,
      body: [
        { id: 1, name: 'Test User', email: 'test@example.in' }
      ]
    }).as('getUsers');

    cy.visit('/users');
    cy.wait('@getUsers');
    
    // Assert mocked data appears
    cy.contains('Test User').should('be.visible');
  });

  it('should simulate network failure', () => {
    // TASK: Intercept and force network error
    // Assert error handling
  });

  it('should add delay to API', () => {
    // TASK: Add 2 second delay
    // Assert loading state appears
  });
});
```

**Solution:**
```javascript
describe('Network Intercepts', () => {
  it('should intercept and modify API response', () => {
    cy.intercept('GET', '**/users', {
      statusCode: 200,
      body: [
        { id: 1, name: 'Test User', email: 'test@example.in' }
      ]
    }).as('getUsers');

    cy.visit('/users');
    cy.wait('@getUsers');
    
    cy.contains('Test User').should('be.visible');
  });

  it('should simulate network failure', () => {
    cy.intercept('GET', '**/users', {
      statusCode: 500,
      body: { error: 'Internal Server Error' }
    }).as('getUsersError');

    cy.visit('/users');
    cy.wait('@getUsersError');
    
    cy.get('.error-message').should('contain', 'Failed to load users');
  });

  it('should add delay to API', () => {
    cy.intercept('GET', '**/users', (req) => {
      req.reply({
        delay: 2000,
        statusCode: 200,
        body: []
      });
    }).as('getUsersDelayed');

    cy.visit('/users');
    cy.get('.loading-spinner').should('be.visible');
    cy.wait('@getUsersDelayed');
    cy.get('.loading-spinner').should('not.exist');
  });

  it('should verify request payload', () => {
    cy.intercept('POST', '**/users').as('createUser');

    cy.visit('/users/new');
    cy.get('#name').type('New User');
    cy.get('#email').type('new@example.in');
    cy.get('button[type="submit"]').click();

    cy.wait('@createUser').its('request.body').should('deep.include', {
      name: 'New User',
      email: 'new@example.in'
    });
  });
});
```

---

## HOUR 6: Custom Commands (1 hour)

### Create Reusable Commands
Edit `cypress/support/commands.js`:
```javascript
// Indian e-commerce specific commands

Cypress.Commands.add('login', (username, password) => {
  cy.session([username, password], () => {
    cy.visit('/login');
    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password);
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/secure');
  });
});

Cypress.Commands.add('addToCart', (productName) => {
  cy.contains('.product', productName)
    .find('button.add-to-cart')
    .click();
  cy.get('.cart-count').should('contain', '1');
});

Cypress.Commands.add('checkout', (paymentMethod = 'UPI') => {
  cy.get('.cart-icon').click();
  cy.get('button.checkout').click();
  cy.get(`input[value="${paymentMethod}"]`).check();
  cy.get('button.place-order').click();
});

// Data-driven command
Cypress.Commands.add('fillForm', (formData) => {
  Object.keys(formData).forEach((field) => {
    cy.get(`[name="${field}"]`).type(formData[field]);
  });
});

// API helper
Cypress.Commands.add('apiRequest', (method, endpoint, body = null) => {
  return cy.request({
    method: method,
    url: `${Cypress.config('baseUrl')}${endpoint}`,
    body: body,
    failOnStatusCode: false
  });
});
```

### Test Custom Commands
Create `cypress/e2e/custom-commands.cy.js`:
```javascript
describe('Using Custom Commands', () => {
  it('should login using custom command', () => {
    cy.login('practice', 'SuperSecretPassword!');
    cy.visit('/secure');
    cy.get('.welcome-message').should('be.visible');
  });

  it('should add product to cart', () => {
    cy.login('practice', 'SuperSecretPassword!');
    cy.visit('/products');
    cy.addToCart('Smartphone');
    cy.get('.cart-count').should('contain', '1');
  });

  it('should complete checkout flow', () => {
    cy.login('practice', 'SuperSecretPassword!');
    cy.visit('/products');
    cy.addToCart('Laptop');
    cy.checkout('UPI');
    cy.url().should('include', '/order-confirmation');
  });

  it('should fill registration form', () => {
    cy.visit('/register');
    cy.fillForm({
      firstName: 'Amit',
      lastName: 'Patel',
      email: 'amit@example.in',
      phone: '9876543210'
    });
    cy.get('button[type="submit"]').click();
  });
});
```

---

## HOUR 7-8: CI Integration & Documentation (2 hours)

### Create GitHub Actions Workflow
Create `.github/workflows/cypress.yml`:
```yaml
name: Cypress Tests

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  cypress-run:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout
        uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run Cypress tests
        uses: cypress-io/github-action@v5
        with:
          browser: chrome
          headed: false
      
      - name: Upload screenshots
        if: failure()
        uses: actions/upload-artifact@v3
        with:
          name: cypress-screenshots
          path: cypress/screenshots
```

### Professional README
```markdown
# Cypress Basics - India-Focused Test Suite

> Production-ready Cypress automation for Indian e-commerce & fintech

## 🎯 Features

- ✅ Login & Authentication flows
- ✅ Form validation with fixtures
- ✅ Table data extraction
- ✅ API testing (CRUD operations)
- ✅ Network intercepts & mocking
- ✅ Custom commands for reusability
- ✅ CI/CD with GitHub Actions

## 🚀 Quick Start

```bash
npm install
npx cypress open  # Interactive mode
npx cypress run   # Headless mode
```

## 📁 Structure

```
cypress-basics-india/
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.js           # Authentication tests
│   │   ├── forms.cy.js           # Form validation
│   │   ├── tables.cy.js          # Data extraction
│   │   ├── api.cy.js             # API CRUD tests
│   │   └── custom-commands.cy.js # Reusable commands demo
│   ├── fixtures/
│   │   └── users.json            # Test data
│   └── support/
│       └── commands.js           # Custom commands
```

## 💡 Key Patterns

### Login with Session
```javascript
cy.login('username', 'password');
```

### Data-Driven Testing
```javascript
cy.fixture('users').then((users) => {
  users.forEach(user => {
    // Test each user
  });
});
```

### API + UI Hybrid
```javascript
cy.apiRequest('POST', '/api/products', productData);
cy.visit('/products');
cy.contains(productData.name).should('be.visible');
```

## 🧪 Test Coverage

- **E2E Tests**: 15 scenarios
- **API Tests**: Full CRUD coverage
- **Test Data**: JSON fixtures
- **CI/CD**: Automated on push

## 📊 Sample Report

```
Passing: 14/15 (93%)
Duration: 45s
Browser: Chrome 120
```

## 🔗 Next Steps

- [ ] Add visual regression testing
- [ ] Integrate with Allure reports
- [ ] Add performance metrics
- [ ] Expand to mobile viewports

---
Built for Indian market • Razorpay/UPI ready • 2025 job-focused
```

### Commit Everything
```bash
git add .
git commit -m "Day 2: Cypress fundamentals - E2E, API, fixtures, intercepts, custom commands, CI"
git push
```

---

# DAY 3: Cypress Advanced
**Time: 8 hours | Goal: Data-driven testing & API automation**

## HOUR 1-2: CSV/JSON Data-Driven Tests (2 hours)

### Install CSV Parser
```bash
npm install csv-parse --save-dev
```

### Create Test Data
Create `cypress/fixtures/testData.csv`:
```csv
username,password,expectedResult
validuser,ValidPass123!,success
invaliduser,wrong,error
emptyuser,,error
test@user,Pass123,success
```

Create `cypress/fixtures/products.json`:
```json
[
  {
    "name": "iPhone 15",
    "price": 79900,
    "category": "Electronics",
    "inStock": true
  },
  {
    "name": "Samsung Galaxy S24",
    "price": 74999,
    "category": "Electronics",
    "inStock": true
  },
  {
    "name": "OnePlus 12",
    "price": 64999,
    "category": "Electronics",
    "inStock": false
  }
]
```

### Exercise 6: CSV-Driven Login Tests
Create `cypress/e2e/data-driven-login.cy.js`:
```javascript
import { parse } from 'csv-parse/sync';

describe('Data-Driven Login Tests', () => {
  let testCases;

  before(() => {
    // Read and parse CSV
    cy.readFile('cypress/fixtures/testData.csv').then((csvContent) => {
      testCases = parse(csvContent, {
        columns: true,
        skip_empty_lines: true
      });
    });
  });

  it('should test all CSV login scenarios', () => {
    testCases.forEach((testCase) => {
      cy.visit('/login');
      
      // TASK: Fill form based on testCase data
      if (testCase.username) {
        cy.get('[data-test="username"]').type(testCase.username);
      }
      if (testCase.password) {
        cy.get('[data-test="password"]').type(testCase.password);
      }
      cy.get('[data-test="login-button"]').click();
      
      // TASK: Assert based on expectedResult
      if (testCase.expectedResult === 'success') {
        // Assert success
      } else {
        // Assert error
      }
    });
  });
});
```

**Solution:**
```javascript
import { parse } from 'csv-parse/sync';

describe('Data-Driven Login Tests', () => {
  let testCases;

  before(() => {
    cy.readFile('cypress/fixtures/testData.csv').then((csvContent) => {
      testCases = parse(csvContent, {
        columns: true,
        skip_empty_lines: true
      });
    });
  });

  it('should test all CSV login scenarios', () => {
    testCases.forEach((testCase, index) => {
      cy.log(`Test Case ${index + 1}: ${testCase.username}`);
      cy.visit('/login');
      
      if (testCase.username) {
        cy.get('[data-test="username"]').clear().type(testCase.username);
      }
      if (testCase.password) {
        cy.get('[data-test="password"]').clear().type(testCase.password);
      }
      cy.get('[data-test="login-button"]').click();
      
      if (testCase.expectedResult === 'success') {
        cy.url().should('include', '/secure');
        cy.get('.flash.success').should('be.visible');
      } else {
        cy.get('.flash.error').should('be.visible');
      }
    });
  });
});
```

### Exercise 7: JSON-Driven Product Tests
Create `cypress/e2e/product-catalog.cy.js`:
```javascript
describe('Product Catalog Tests', () => {
  let products;

  before(() => {
    cy.fixture('products').then((data) => {
      products = data;
    });
  });

  it('should validate all products in catalog', () => {
    cy.visit('/products');
    
    products.forEach((product) => {
      // TASK: Find product card
      cy.contains('.product-card', product.name).within(() => {
        // Validate price
        cy.get('.price').should('contain', `₹${product.price.toLocaleString('en-IN')}`);
        
        // Validate stock status
        if (product.inStock) {
          cy.get('.stock-status').should('contain', 'In Stock');
          cy.get('button.add-to-cart').should('be.enabled');
        } else {
          cy.get('.stock-status').should('contain', 'Out of Stock');
          cy.get('button.add-to-cart').should('be.disabled');
        }
      });
    });
  });

  it('should filter products by category', () => {
    // TASK: Group products by category
    const categories = [...new Set(products.map(p => p.category))];
    
    categories.forEach((category) => {
      cy.visit('/products');
      cy.get(`[data-filter="${category}"]`).click();
      
      // Get expected products for this category
      const expectedProducts = products.filter(p => p.category === category);
      
      // TASK: Verify correct products show
      cy.get('.product-card').should('have.length', expectedProducts.length);
    });
  });
});
```

---

## HOUR 3-5: Advanced API Testing (3 hours)

### Exercise 8: Full CRUD API Suite
Create `cypress/e2e/api-crud.cy.js`:
```javascript
describe('Complete CRUD API Testing', () => {
  const baseURL = 'https://jsonplaceholder.typicode.com';
  let createdUserId;

  it('should CREATE new user (POST)', () => {
    const newUser = {
      name: 'Vikram Singh',
      email: 'vikram@example.in',
      username: 'vikram.singh',
      phone: '+91-9876543210',
      address: {
        street: 'MG Road',
        city: 'Bangalore',
        zipcode: '560001'
      }
    };

    cy.request('POST', `${baseURL}/users`, newUser).then((response) => {
      // TASK: Validate response
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('id');
      createdUserId = response.body.id;
      
      // Validate all fields returned
      expect(response.body.name).to.eq(newUser.name);
      expect(response.body.email).to.eq(newUser.email);
    });
  });

  it('should READ user (GET)', () => {
    cy.request('GET', `${baseURL}/users/${createdUserId || 1}`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id');
      expect(response.body).to.have.property('name');
      expect(response.body).to.have.property('email');
    });
  });

  it('should UPDATE user (PUT)', () => {
    const updatedData = {
      name: 'Vikram Singh Updated',
      email: 'vikram.updated@example.in'
    };

    // TASK: PUT request
    // Validate updated fields
  });

  it('should PATCH user partially', () => {
    // TASK: PATCH only email field
  });

  it('should DELETE user', () => {
    // TASK: DELETE request
  });

  it('should handle non-existent user (404)', () => {
    cy.request({
      method: 'GET',
      url: `${baseURL}/users/99999`,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });
});
```

**Solution:**
```javascript
describe('Complete CRUD API Testing', () => {
  const baseURL = 'https://jsonplaceholder.typicode.com';
  let createdUserId;

  it('should CREATE new user (POST)', () => {
    const newUser = {
      name: 'Vikram Singh',
      email: 'vikram@example.in',
      username: 'vikram.singh',
      phone: '+91-9876543210',
      address: {
        street: 'MG Road',
        city: 'Bangalore',
        zipcode: '560001'
      }
    };

    cy.request('POST', `${baseURL}/users`, newUser).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('id');
      createdUserId = response.body.id;
      
      expect(response.body.name).to.eq(newUser.name);
      expect(response.body.email).to.eq(newUser.email);
      expect(response.body.address.city).to.eq(newUser.address.city);
    