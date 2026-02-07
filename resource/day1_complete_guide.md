# DAY 1: JavaScript Foundations for Automation
**Time Allocation: 8 hours | Goal: Master async patterns & DOM for test automation**

---

## HOUR 1-2: Async JavaScript Deep Dive (2 hours)

### Resources
- **MDN Async/Await Guide**: https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Promises
- **JavaScript.info Promises**: https://javascript.info/promise-basics

### Hands-On Exercises

#### Exercise 1: Promise Chains (15 min)
```javascript
// Create: day1-async-basics.js

// Simulate API calls with delays
function fetchUser(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: userId, name: 'Rahul Kumar', email: 'rahul@test.in' });
    }, 1000);
  });
}

function fetchOrders(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { orderId: 101, amount: 2500, status: 'delivered' },
        { orderId: 102, amount: 1200, status: 'pending' }
      ]);
    }, 800);
  });
}

function fetchPaymentStatus(orderId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ orderId, paid: true, method: 'UPI' });
    }, 500);
  });
}

// TASK: Chain these promises to get user -> orders -> payment status
// YOUR CODE HERE:
```

**Solution:**
```javascript
fetchUser(1)
  .then(user => {
    console.log('User:', user);
    return fetchOrders(user.id);
  })
  .then(orders => {
    console.log('Orders:', orders);
    return fetchPaymentStatus(orders[0].orderId);
  })
  .then(payment => {
    console.log('Payment:', payment);
  })
  .catch(error => console.error('Error:', error));
```

#### Exercise 2: Async/Await Pattern (20 min)
```javascript
// TASK: Rewrite above using async/await
async function getUserOrderPayment(userId) {
  // YOUR CODE HERE
}

// Test it
getUserOrderPayment(1);
```

**Solution:**
```javascript
async function getUserOrderPayment(userId) {
  try {
    const user = await fetchUser(userId);
    console.log('User:', user);
    
    const orders = await fetchOrders(user.id);
    console.log('Orders:', orders);
    
    const payment = await fetchPaymentStatus(orders[0].orderId);
    console.log('Payment:', payment);
    
    return { user, orders, payment };
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}
```

#### Exercise 3: Parallel Execution (25 min)
```javascript
// TASK: Fetch multiple users in parallel and measure time
async function fetchMultipleUsers(userIds) {
  // YOUR CODE HERE - use Promise.all()
}

// Test with timing
console.time('Sequential');
// Sequential calls
console.timeEnd('Sequential');

console.time('Parallel');
// Parallel calls
console.timeEnd('Parallel');
```

**Solution:**
```javascript
async function fetchMultipleUsers(userIds) {
  const userPromises = userIds.map(id => fetchUser(id));
  return await Promise.all(userPromises);
}

// Sequential (slow)
async function sequentialFetch() {
  console.time('Sequential');
  const user1 = await fetchUser(1);
  const user2 = await fetchUser(2);
  const user3 = await fetchUser(3);
  console.timeEnd('Sequential'); // ~3000ms
}

// Parallel (fast)
async function parallelFetch() {
  console.time('Parallel');
  const users = await fetchMultipleUsers([1, 2, 3]);
  console.timeEnd('Parallel'); // ~1000ms
}
```

#### Exercise 4: Error Handling (20 min)
```javascript
// Create a flaky API simulation
function flakyAPI() {
  return new Promise((resolve, reject) => {
    const random = Math.random();
    setTimeout(() => {
      if (random > 0.5) {
        resolve({ data: 'Success!' });
      } else {
        reject(new Error('Network timeout'));
      }
    }, 500);
  });
}

// TASK: Implement retry logic (max 3 attempts)
async function retryAPI(maxRetries = 3) {
  // YOUR CODE HERE
}
```

**Solution:**
```javascript
async function retryAPI(maxRetries = 3) {
  let lastError;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Attempt ${attempt}/${maxRetries}`);
      const result = await flakyAPI();
      console.log('Success:', result);
      return result;
    } catch (error) {
      lastError = error;
      console.log(`Failed: ${error.message}`);
      if (attempt < maxRetries) {
        const delay = attempt * 1000; // Exponential backoff
        console.log(`Retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
  
  throw new Error(`Failed after ${maxRetries} attempts: ${lastError.message}`);
}
```

#### Exercise 5: Promise.race for Timeouts (20 min)
```javascript
// TASK: Create a function that times out after 2 seconds
function withTimeout(promise, timeoutMs) {
  // YOUR CODE HERE - use Promise.race
}

// Test with slow API
function slowAPI() {
  return new Promise(resolve => {
    setTimeout(() => resolve('Done!'), 5000);
  });
}

withTimeout(slowAPI(), 2000)
  .then(result => console.log(result))
  .catch(error => console.error(error));
```

**Solution:**
```javascript
function withTimeout(promise, timeoutMs) {
  const timeout = new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error(`Operation timed out after ${timeoutMs}ms`));
    }, timeoutMs);
  });
  
  return Promise.race([promise, timeout]);
}
```

---

## HOUR 3-4: DOM Manipulation for Test Automation (2 hours)

### Resources
- **MDN DOM Guide**: https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model
- **JavaScript.info DOM**: https://javascript.info/document

### Setup Test HTML
Create `test-page.html`:
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>E-commerce Test Page</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 20px; }
    .product { border: 1px solid #ccc; padding: 10px; margin: 10px 0; }
    .hidden { display: none; }
    .error { color: red; }
  </style>
</head>
<body>
  <h1>Indian E-commerce Store</h1>
  
  <!-- Login Form -->
  <form id="loginForm">
    <input type="email" id="email" placeholder="Email" required>
    <input type="password" id="password" placeholder="Password" required>
    <button type="submit">Login</button>
    <span id="loginError" class="error hidden"></span>
  </form>
  
  <!-- Product List -->
  <div id="products">
    <div class="product" data-id="1" data-price="2500">
      <h3>Smartphone</h3>
      <p class="price">₹2,500</p>
      <button class="add-to-cart">Add to Cart</button>
    </div>
    <div class="product" data-id="2" data-price="1200">
      <h3>Headphones</h3>
      <p class="price">₹1,200</p>
      <button class="add-to-cart">Add to Cart</button>
    </div>
    <div class="product" data-id="3" data-price="850">
      <h3>Mouse</h3>
      <p class="price">₹850</p>
      <button class="add-to-cart">Add to Cart</button>
    </div>
  </div>
  
  <!-- Cart -->
  <div id="cart">
    <h2>Shopping Cart (<span id="cartCount">0</span>)</h2>
    <ul id="cartItems"></ul>
    <p>Total: ₹<span id="cartTotal">0</span></p>
    <button id="checkout" disabled>Checkout with UPI</button>
  </div>
  
  <script src="dom-scripts.js"></script>
</body>
</html>
```

### DOM Exercises

#### Exercise 6: Query Selectors (15 min)
Create `dom-scripts.js`:
```javascript
// TASK: Select elements using different methods

// 1. Get login form
const loginForm = // YOUR CODE

// 2. Get all products
const products = // YOUR CODE

// 3. Get first product price
const firstPrice = // YOUR CODE

// 4. Get all "Add to Cart" buttons
const addToCartButtons = // YOUR CODE

// 5. Get product with data-id="2"
const product2 = // YOUR CODE

console.log('Login Form:', loginForm);
console.log('Products count:', products.length);
console.log('First price:', firstPrice?.textContent);
console.log('Cart buttons:', addToCartButtons.length);
console.log('Product 2:', product2?.querySelector('h3').textContent);
```

**Solution:**
```javascript
const loginForm = document.getElementById('loginForm');
// OR: document.querySelector('#loginForm');

const products = document.querySelectorAll('.product');

const firstPrice = document.querySelector('.product .price');

const addToCartButtons = document.querySelectorAll('.add-to-cart');

const product2 = document.querySelector('[data-id="2"]');
```

#### Exercise 7: Event Handling (25 min)
```javascript
// TASK: Handle login form submission
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const email = // GET EMAIL VALUE
  const password = // GET PASSWORD VALUE
  const errorSpan = document.getElementById('loginError');
  
  // Validate
  if (!email.includes('@')) {
    // SHOW ERROR
    return;
  }
  
  // Simulate API call
  try {
    // YOUR CODE: Show loading state
    const result = await mockLogin(email, password);
    console.log('Login success:', result);
    // YOUR CODE: Hide login form, show success
  } catch (error) {
    // YOUR CODE: Show error message
  }
});

function mockLogin(email, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password.length >= 6) {
        resolve({ token: 'abc123', user: email });
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 1000);
  });
}
```

**Solution:**
```javascript
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const errorSpan = document.getElementById('loginError');
  const submitBtn = loginForm.querySelector('button[type="submit"]');
  
  // Hide previous errors
  errorSpan.classList.add('hidden');
  
  // Validate
  if (!email.includes('@')) {
    errorSpan.textContent = 'Please enter a valid email';
    errorSpan.classList.remove('hidden');
    return;
  }
  
  try {
    // Show loading
    submitBtn.textContent = 'Logging in...';
    submitBtn.disabled = true;
    
    const result = await mockLogin(email, password);
    console.log('Login success:', result);
    
    // Hide form
    loginForm.style.display = 'none';
    
    // Show success message
    const successMsg = document.createElement('div');
    successMsg.textContent = `Welcome, ${email}!`;
    successMsg.style.color = 'green';
    loginForm.parentNode.insertBefore(successMsg, loginForm);
    
  } catch (error) {
    errorSpan.textContent = error.message;
    errorSpan.classList.remove('hidden');
  } finally {
    submitBtn.textContent = 'Login';
    submitBtn.disabled = false;
  }
});
```

#### Exercise 8: Shopping Cart Logic (40 min)
```javascript
// TASK: Implement full shopping cart functionality

let cart = [];

// Add to cart
document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', (e) => {
    const productDiv = e.target.closest('.product');
    const productId = // GET DATA-ID
    const productName = // GET H3 TEXT
    const productPrice = // GET DATA-PRICE as number
    
    // Add to cart array
    // Update cart display
    // Update total
  });
});

function updateCartDisplay() {
  const cartItemsList = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const cartTotal = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkout');
  
  // YOUR CODE: Clear and rebuild cart list
  // YOUR CODE: Update count and total
  // YOUR CODE: Enable/disable checkout button
}

// Checkout handler
document.getElementById('checkout').addEventListener('click', () => {
  // YOUR CODE: Show UPI payment simulation
});
```

**Solution:**
```javascript
let cart = [];

document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', (e) => {
    const productDiv = e.target.closest('.product');
    const productId = productDiv.getAttribute('data-id');
    const productName = productDiv.querySelector('h3').textContent;
    const productPrice = parseInt(productDiv.getAttribute('data-price'));
    
    // Check if already in cart
    const existing = cart.find(item => item.id === productId);
    if (existing) {
      existing.quantity++;
    } else {
      cart.push({
        id: productId,
        name: productName,
        price: productPrice,
        quantity: 1
      });
    }
    
    // Visual feedback
    button.textContent = 'Added!';
    setTimeout(() => {
      button.textContent = 'Add to Cart';
    }, 1000);
    
    updateCartDisplay();
  });
});

function updateCartDisplay() {
  const cartItemsList = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const cartTotal = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkout');
  
  // Clear list
  cartItemsList.innerHTML = '';
  
  // Rebuild
  let total = 0;
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} x${item.quantity} - ₹${item.price * item.quantity}`;
    cartItemsList.appendChild(li);
    total += item.price * item.quantity;
  });
  
  // Update displays
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartTotal.textContent = total;
  checkoutBtn.disabled = cart.length === 0;
}

document.getElementById('checkout').addEventListener('click', async () => {
  const checkoutBtn = document.getElementById('checkout');
  checkoutBtn.textContent = 'Processing UPI Payment...';
  checkoutBtn.disabled = true;
  
  // Simulate UPI payment
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  alert('Payment Successful via UPI! Order placed.');
  cart = [];
  updateCartDisplay();
  checkoutBtn.textContent = 'Checkout with UPI';
});
```

---

## HOUR 5-6: Array Methods & Data Transformation (2 hours)

### Exercise 9: Test Data Processing (60 min)
```javascript
// test-data-processing.js

// Sample test execution data
const testResults = [
  { testId: 'T001', name: 'Login Test', status: 'passed', duration: 1200, browser: 'chrome' },
  { testId: 'T002', name: 'Checkout Test', status: 'failed', duration: 3500, browser: 'chrome' },
  { testId: 'T003', name: 'Search Test', status: 'passed', duration: 800, browser: 'firefox' },
  { testId: 'T004', name: 'Payment Test', status: 'passed', duration: 2100, browser: 'chrome' },
  { testId: 'T005', name: 'Profile Test', status: 'failed', duration: 1500, browser: 'firefox' },
  { testId: 'T006', name: 'Cart Test', status: 'passed', duration: 1800, browser: 'chrome' },
];

// TASK 1: Filter passed tests
const passedTests = // YOUR CODE

// TASK 2: Get total duration of failed tests
const failedDuration = // YOUR CODE

// TASK 3: Group tests by browser
const testsByBrowser = // YOUR CODE (result: { chrome: [...], firefox: [...] })

// TASK 4: Calculate pass rate percentage
const passRate = // YOUR CODE

// TASK 5: Find slowest test
const slowestTest = // YOUR CODE

// TASK 6: Get summary object
const summary = {
  total: // YOUR CODE,
  passed: // YOUR CODE,
  failed: // YOUR CODE,
  avgDuration: // YOUR CODE,
  browsers: // YOUR CODE (unique browsers)
};

console.log('Passed Tests:', passedTests);
console.log('Failed Duration:', failedDuration);
console.log('Tests by Browser:', testsByBrowser);
console.log('Pass Rate:', passRate + '%');
console.log('Slowest Test:', slowestTest);
console.log('Summary:', summary);
```

**Solution:**
```javascript
// Filter passed tests
const passedTests = testResults.filter(test => test.status === 'passed');

// Total duration of failed tests
const failedDuration = testResults
  .filter(test => test.status === 'failed')
  .reduce((sum, test) => sum + test.duration, 0);

// Group by browser
const testsByBrowser = testResults.reduce((acc, test) => {
  if (!acc[test.browser]) {
    acc[test.browser] = [];
  }
  acc[test.browser].push(test);
  return acc;
}, {});

// Pass rate
const passRate = ((passedTests.length / testResults.length) * 100).toFixed(2);

// Slowest test
const slowestTest = testResults.reduce((slowest, current) => 
  current.duration > slowest.duration ? current : slowest
);

// Summary
const summary = {
  total: testResults.length,
  passed: passedTests.length,
  failed: testResults.filter(t => t.status === 'failed').length,
  avgDuration: Math.round(
    testResults.reduce((sum, t) => sum + t.duration, 0) / testResults.length
  ),
  browsers: [...new Set(testResults.map(t => t.browser))]
};
```

### Exercise 10: Advanced Array Operations (60 min)
```javascript
// API test data transformation

const apiResponses = [
  { endpoint: '/api/users', method: 'GET', status: 200, responseTime: 120 },
  { endpoint: '/api/orders', method: 'POST', status: 201, responseTime: 350 },
  { endpoint: '/api/users', method: 'GET', status: 200, responseTime: 110 },
  { endpoint: '/api/products', method: 'GET', status: 500, responseTime: 5000 },
  { endpoint: '/api/orders', method: 'GET', status: 200, responseTime: 180 },
  { endpoint: '/api/users', method: 'POST', status: 400, responseTime: 150 },
];

// TASK 1: Find all failed API calls (status >= 400)
const failedAPIs = // YOUR CODE

// TASK 2: Calculate avg response time per endpoint
const avgResponseByEndpoint = // YOUR CODE
// Expected: { '/api/users': 126.67, '/api/orders': 265, ... }

// TASK 3: Find endpoints with response time > 1000ms
const slowEndpoints = // YOUR CODE

// TASK 4: Transform to test report format
const testReport = apiResponses.map(response => {
  // YOUR CODE: return object with fields:
  // - testCase: string like "GET /api/users"
  // - passed: boolean
  // - message: string
  // - duration: number
});

console.log('Failed APIs:', failedAPIs);
console.log('Avg Response by Endpoint:', avgResponseByEndpoint);
console.log('Slow Endpoints:', slowEndpoints);
console.log('Test Report:', testReport);
```

**Solution:**
```javascript
// Failed APIs
const failedAPIs = apiResponses.filter(r => r.status >= 400);

// Avg response by endpoint
const avgResponseByEndpoint = apiResponses.reduce((acc, r) => {
  if (!acc[r.endpoint]) {
    acc[r.endpoint] = { total: 0, count: 0 };
  }
  acc[r.endpoint].total += r.responseTime;
  acc[r.endpoint].count++;
  return acc;
}, {});

// Calculate averages
Object.keys(avgResponseByEndpoint).forEach(endpoint => {
  const data = avgResponseByEndpoint[endpoint];
  avgResponseByEndpoint[endpoint] = Math.round(data.total / data.count * 100) / 100;
});

// Slow endpoints
const slowEndpoints = [...new Set(
  apiResponses
    .filter(r => r.responseTime > 1000)
    .map(r => r.endpoint)
)];

// Test report
const testReport = apiResponses.map(response => ({
  testCase: `${response.method} ${response.endpoint}`,
  passed: response.status >= 200 && response.status < 400,
  message: response.status >= 400 
    ? `Failed with status ${response.status}` 
    : 'Success',
  duration: response.responseTime
}));
```

---

## HOUR 7-8: Build Mini-Scripts & Commit (2 hours)

### Create GitHub Repository
```bash
mkdir js-automation-foundations
cd js-automation-foundations
git init
npm init -y
```

Create `.gitignore`:
```
node_modules/
.env
*.log
```

### Organize Your Code
```
js-automation-foundations/
├── async-patterns/
│   ├── promise-chains.js
│   ├── async-await.js
│   ├── parallel-execution.js
│   ├── error-handling.js
│   └── timeout-race.js
├── dom-manipulation/
│   ├── test-page.html
│   ├── dom-scripts.js
│   └── cart-logic.js
├── data-processing/
│   ├── test-results-processor.js
│   ├── api-response-analyzer.js
│   └── test-data-generator.js
├── utils/
│   └── helpers.js
└── README.md
```

### Create Professional README
```markdown
# JavaScript Foundations for Test Automation

> Essential JS patterns for Cypress, Playwright, and modern test automation

## 🎯 What's Inside

### 1. Async Patterns
- Promise chains and error handling
- Async/await with proper error boundaries
- Parallel execution with Promise.all()
- Timeout handling with Promise.race()
- Retry logic for flaky operations

### 2. DOM Manipulation
- Query selectors for test automation
- Event handling (forms, clicks, inputs)
- Dynamic content manipulation
- Shopping cart implementation (Indian e-commerce context)

### 3. Data Processing
- Array methods for test result analysis
- Test data transformation
- API response processing
- Performance metrics calculation

## 🚀 Quick Start

```bash
# Clone and explore
git clone <your-repo>
cd js-automation-foundations

# Run examples
node async-patterns/promise-chains.js
node data-processing/test-results-processor.js

# Open DOM examples in browser
open dom-manipulation/test-page.html
```

## 📊 Sample Outputs

**Test Results Analysis:**
```javascript
Pass Rate: 66.67%
Avg Duration: 1817ms
Failed Tests: 2
Slowest Test: Checkout Test (3500ms)
```

## 💡 Use Cases
- Cypress test data preparation
- Playwright API testing patterns
- Test result reporting
- E-commerce automation (UPI, Razorpay flows)

## 🔗 Related Projects
- Coming: Cypress Advanced Suite
- Coming: Playwright API Framework

---
Built for Indian tech market • 2025 • Job-ready automation skills
```

### Final Utilities Helper
Create `utils/helpers.js`:
```javascript
// Reusable automation utilities

// Wait utility
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Retry with exponential backoff
async function retry(fn, options = {}) {
  const { maxAttempts = 3, delay = 1000, backoff = 2 } = options;
  
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxAttempts) throw error;
      
      const waitTime = delay * Math.pow(backoff, attempt - 1);
      console.log(`Attempt ${attempt} failed. Retrying in ${waitTime}ms...`);
      await wait(waitTime);
    }
  }
}

// Poll until condition is true
async function pollUntil(fn, options = {}) {
  const { timeout = 5000, interval = 500 } = options;
  const startTime = Date.now();
  
  while (Date.now() - startTime < timeout) {
    const result = await fn();
    if (result) return result;
    await wait(interval);
  }
  
  throw new Error(`Polling timed out after ${timeout}ms`);
}

// Generate test data
function generateTestData(template, count) {
  return Array.from({ length: count }, (_, i) => ({
    ...template,
    id: i + 1,
    timestamp: Date.now() + i
  }));
}

module.exports = { wait, retry, pollUntil, generateTestData };
```

### Commit Your Work
```bash
git add .
git commit -m "Day 1: JavaScript foundations for automation - async patterns, DOM manipulation, data processing"
git branch -M main
git remote add origin <your-github-url>
git push -u origin main
```

---

## 📝 Day 1 Checklist

- [ ] Completed all 10 exercises
- [ ] Understood promise chains vs async/await
- [ ] Can handle parallel execution
- [ ] Implemented retry logic
- [ ] Mastered DOM querying and manipulation
- [ ] Built interactive cart system
- [ ] Processed test data with array methods
- [ ] Created GitHub repo with clean structure
- [ ] Wrote professional README
- [ ] Committed all code with meaningful message

---

## 🎓 Key Takeaways

1. **Async/Await > Promises** for readability in test automation
2. **Promise.all()** for parallel API calls (faster tests)
3. **DOM querying** patterns match Cypress/Playwright selectors
4. **Array methods** are essential for test data processing
5. **Error handling** must be explicit in automation

---

## 📅 Tomorrow: Day 2 - Cypress Fundamentals
- Test runner setup
- Fixtures and intercepts
- Command chaining
- API testing with cy.request()

**Prep for tomorrow:** Install Cypress (`npm install cypress --save-dev`)
