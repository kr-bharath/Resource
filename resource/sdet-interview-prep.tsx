import React, { useState } from 'react';
import { BookOpen, Code, FileText, Brain } from 'lucide-react';

const SDETInterviewPrep = () => {
  const [activeTab, setActiveTab] = useState('concepts');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [language, setLanguage] = useState('javascript');

  const jsConcepts = [
    { id: 1, title: "Event Loop, Call Stack, Microtasks vs Macrotasks", difficulty: "Hard", category: "async" },
    { id: 2, title: "this keyword & Arrow vs Normal Functions", difficulty: "Medium", category: "core" },
    { id: 3, title: "Closures & Practical Test Uses", difficulty: "Medium", category: "core" },
    { id: 4, title: "Prototypal Inheritance vs ES6 Classes", difficulty: "Medium", category: "oop" },
    { id: 5, title: "== vs === Comparison", difficulty: "Easy", category: "core" },
    { id: 6, title: "Hoisting: var/let/const & Functions", difficulty: "Medium", category: "core" },
    { id: 7, title: "Promises, .then Chaining, async/await", difficulty: "Medium", category: "async" },
    { id: 8, title: "Promise.all, Promise.race, Promise.allSettled", difficulty: "Medium", category: "async" },
    { id: 11, title: "Mocking Network Requests", difficulty: "Medium", category: "testing" },
    { id: 12, title: "Testing localStorage/sessionStorage", difficulty: "Easy", category: "testing" },
    { id: 13, title: "Sync vs Async Iteration (for..of vs for await..of)", difficulty: "Hard", category: "async" },
    { id: 14, title: "REST Calls (fetch/axios) & Error Handling", difficulty: "Easy", category: "api" },
    { id: 16, title: "Deep Cloning Objects & Pitfalls", difficulty: "Medium", category: "core" },
    { id: 17, title: "CommonJS vs ES Modules", difficulty: "Medium", category: "modules" },
    { id: 18, title: "Generators & Use Cases", difficulty: "Hard", category: "advanced" },
    { id: 19, title: "Regular Expressions for Validation", difficulty: "Medium", category: "core" },
    { id: 21, title: "Memory Leaks Detection", difficulty: "Hard", category: "performance" },
    { id: 22, title: "Maintainable Test Utilities", difficulty: "Medium", category: "testing" },
    { id: 23, title: "Node.js Process & Environment", difficulty: "Easy", category: "node" },
    { id: 25, title: "XSS Basics & DOM Vulnerabilities", difficulty: "Medium", category: "security" }
  ];

  const jsCodingTasks = [
    { id: 9, title: "Debounce & Throttle Functions", difficulty: "Medium", type: "utility" },
    { id: 10, title: "Promise Pool (Limit Concurrent Promises)", difficulty: "Hard", type: "async" },
    { id: 15, title: "Array Methods & Flatten with Reduce", difficulty: "Medium", type: "array" },
    { id: 20, title: "Remove Duplicates (Keep Order)", difficulty: "Easy", type: "array" },
    { id: 'c1', title: "Reverse String Without Built-ins", difficulty: "Easy", type: "string" },
    { id: 'c2', title: "Check Anagrams", difficulty: "Easy", type: "string" },
    { id: 'c3', title: "Longest Substring Without Repeating Chars", difficulty: "Medium", type: "string" },
    { id: 'c4', title: "Implement LRU Cache", difficulty: "Hard", type: "ds" },
    { id: 'c5', title: "Flatten Nested Arrays (Depth N)", difficulty: "Medium", type: "array" },
    { id: 'c6', title: "Implement once/memoize/curry", difficulty: "Medium", type: "utility" },
    { id: 'c7', title: "HTTP Retry with Exponential Backoff", difficulty: "Hard", type: "async" }
  ];

  const pyConcepts = [
    { id: 1, title: "Python 2 vs 3 Gotchas", difficulty: "Easy", category: "core" },
    { id: 2, title: "GIL & Concurrency Impact", difficulty: "Medium", category: "concurrency" },
    { id: 3, title: "list/tuple/set/dict Use Cases", difficulty: "Easy", category: "core" },
    { id: 5, title: "Generators vs Iterators", difficulty: "Medium", category: "core" },
    { id: 6, title: "Context Managers & Custom Implementation", difficulty: "Medium", category: "core" },
    { id: 7, title: "Exception Handling Best Practices", difficulty: "Medium", category: "testing" },
    { id: 8, title: "asyncio & Async HTTP Testing", difficulty: "Hard", category: "async" },
    { id: 9, title: "Parsing JSON & XML", difficulty: "Easy", category: "data" },
    { id: 10, title: "pytest: Fixtures, Parametrization, Markers", difficulty: "Medium", category: "testing" },
    { id: 11, title: "Test Suite Structure (pytest conventions)", difficulty: "Medium", category: "testing" },
    { id: 12, title: "requests Library: Sessions, Auth, Timeouts", difficulty: "Easy", category: "api" },
    { id: 15, title: "File I/O: Efficient CSV Reading", difficulty: "Medium", category: "data" },
    { id: 17, title: "unittest.mock Patching Examples", difficulty: "Medium", category: "testing" },
    { id: 18, title: "Data-Driven Testing (DB/CSV)", difficulty: "Medium", category: "testing" },
    { id: 19, title: "Serialization (pickle/json) & Security", difficulty: "Medium", category: "security" }
  ];

  const pyCodingTasks = [
    { id: 4, title: "Retry Decorator for Network Calls", difficulty: "Medium", type: "decorator" },
    { id: 13, title: "Find Duplicates in List", difficulty: "Easy", type: "array" },
    { id: 14, title: "Binary Search & Merge Sort", difficulty: "Medium", type: "algorithm" },
    { id: 16, title: "Compare Two JSON Responses", difficulty: "Medium", type: "data" },
    { id: 20, title: "REST Client with Retries & Circuit Breaker", difficulty: "Hard", type: "api" },
    { id: 'p1', title: "Two-Sum / Sliding Window", difficulty: "Medium", type: "algorithm" },
    { id: 'p2', title: "CSV Schema Validation", difficulty: "Medium", type: "data" },
    { id: 'p3', title: "CLI API Validator", difficulty: "Medium", type: "cli" },
    { id: 'p4', title: "Thread-Safe Counter", difficulty: "Medium", type: "concurrency" }
  ];

  const concepts = language === 'javascript' ? jsConcepts : pyConcepts;
  const codingTasks = language === 'javascript' ? jsCodingTasks : pyCodingTasks;

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderConceptDetail = (concept) => {
    const jsConceptDetails = {
      1: {
        explanation: `The Event Loop is JavaScript's concurrency model that handles asynchronous operations.

**Call Stack**: Where function execution contexts are stored (LIFO - Last In First Out)

**Task Queues**:
- Microtasks: Promises, queueMicrotask, MutationObserver (higher priority)
- Macrotasks: setTimeout, setInterval, I/O, UI rendering (lower priority)

**Execution Order**:
1. Execute synchronous code (call stack)
2. When stack is empty, process ALL microtasks
3. Process ONE macrotask
4. Repeat from step 2`,
        testExample: `// Common test automation pitfall
test('race condition without understanding event loop', async () => {
  let result = null;
  
  setTimeout(() => result = 'timeout', 0);
  Promise.resolve().then(() => result = 'promise');
  
  // Microtask (promise) runs BEFORE macrotask (setTimeout)
  await new Promise(resolve => setTimeout(resolve, 10));
  expect(result).toBe('timeout'); // promise ran first!
});

// Proper async test handling
test('proper async wait', async () => {
  const data = await fetchTestData();
  expect(data).toBeDefined();
});`,
        interviewTip: "Interviewers love asking about setTimeout(..., 0) vs Promise execution order. Know that microtasks ALWAYS run before the next macrotask."
      },
      3: {
        explanation: `A closure is when a function "remembers" variables from its outer scope, even after the outer function has finished executing.

**How It Works**: Inner functions have access to:
1. Their own scope
2. Outer function's scope  
3. Global scope

This creates a private variable environment.`,
        testExample: `// Test fixture factory using closures
function createTestUser(baseProps = {}) {
  let counter = 0; // private variable
  
  return function(overrides = {}) {
    counter++;
    return {
      id: \`user-\${counter}\`,
      email: \`test\${counter}@example.com\`,
      ...baseProps,
      ...overrides
    };
  };
}

// Usage in tests
const userFactory = createTestUser({ role: 'admin' });
const user1 = userFactory(); // { id: 'user-1', email: 'test1@...', role: 'admin' }
const user2 = userFactory({ role: 'guest' }); // counter persists!

// Mock function with state
function createMockAPI() {
  const callHistory = []; // closure variable
  
  return {
    fetch: async (url) => {
      callHistory.push({ url, timestamp: Date.now() });
      return { data: 'mock' };
    },
    getCallCount: () => callHistory.length,
    getLastCall: () => callHistory[callHistory.length - 1]
  };
}`,
        interviewTip: "Explain how closures help create test data factories, mock functions with state, and setup/teardown patterns. Mention memory implications."
      },
      7: {
        explanation: `Promises represent eventual completion (or failure) of an asynchronous operation.

**States**: pending → fulfilled or rejected

**Chaining**: .then() returns a new promise, enabling chains
- Return value becomes next promise's resolved value
- Thrown error becomes next promise's rejection

**async/await**: Syntactic sugar over promises
- Makes async code look synchronous
- Better error handling with try/catch`,
        testExample: `// Promise chaining in tests
function loginAndFetchData(credentials) {
  return authenticateUser(credentials)
    .then(token => fetchUserProfile(token))
    .then(profile => fetchUserSettings(profile.id))
    .catch(error => {
      console.error('Flow failed:', error);
      throw error; // re-throw for test to catch
    });
}

// Modern async/await approach
async function testUserFlow() {
  try {
    const token = await authenticateUser(creds);
    const profile = await fetchUserProfile(token);
    const settings = await fetchUserSettings(profile.id);
    
    expect(settings.theme).toBe('dark');
  } catch (error) {
    // Centralized error handling
    console.error('Test flow failed:', error);
    throw error;
  }
}

// Common pitfall: forgetting to return/await
test('WRONG - test completes before assertion', () => {
  fetchData().then(data => {
    expect(data).toBeDefined(); // Never runs!
  });
  // Test finishes immediately
});

test('CORRECT - properly await async', async () => {
  const data = await fetchData();
  expect(data).toBeDefined();
});`,
        interviewTip: "Emphasize understanding of error propagation in chains and the importance of returning promises or using async/await in tests."
      },
      8: {
        explanation: `Methods to handle multiple promises concurrently:

**Promise.all([p1, p2, p3])**
- Waits for ALL to fulfill
- Rejects if ANY rejects (fail-fast)
- Use for: parallel operations that all must succeed

**Promise.race([p1, p2, p3])**  
- Resolves/rejects with first settled promise
- Use for: timeouts, fastest response wins

**Promise.allSettled([p1, p2, p3])**
- Waits for ALL to settle (fulfill or reject)
- Never rejects, returns array of results
- Use for: want all results regardless of failures

**Promise.any([p1, p2, p3])**
- Resolves with first fulfilled promise
- Rejects only if ALL reject
- Use for: first successful response from multiple sources`,
        testExample: `// Parallel test execution
async function runParallelTests() {
  const tests = [
    validateHomePage(),
    validateLoginPage(), 
    validateDashboard()
  ];
  
  // All must pass
  try {
    const results = await Promise.all(tests);
    console.log('All tests passed:', results);
  } catch (error) {
    console.error('At least one test failed:', error);
  }
}

// Timeout implementation
async function fetchWithTimeout(url, timeout = 5000) {
  return Promise.race([
    fetch(url),
    new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Timeout')), timeout)
    )
  ]);
}

// Test all APIs, collect all results (pass or fail)
async function healthCheckAllAPIs(endpoints) {
  const checks = endpoints.map(url => 
    fetch(url).then(
      res => ({ status: 'fulfilled', url, ok: res.ok }),
      err => ({ status: 'rejected', url, error: err.message })
    )
  );
  
  const results = await Promise.allSettled(checks);
  return results.map(r => r.value);
}

// Retry with multiple backup endpoints
async function fetchFromBackups(urls) {
  try {
    return await Promise.any(urls.map(url => fetch(url)));
  } catch {
    throw new Error('All endpoints failed');
  }
}`,
        interviewTip: "Know when to use each method. Common interview question: 'How would you run 100 API tests in parallel but want to see all results even if some fail?' Answer: Promise.allSettled"
      },
      11: {
        explanation: `Mocking network requests is essential for fast, reliable, isolated tests.

**Browser Testing**:
- Intercept fetch/XMLHttpRequest
- Libraries: MSW (Mock Service Worker), fetch-mock, nock (Node)

**Node.js Testing**:  
- Mock http/https modules
- Libraries: nock, msw/node

**Benefits**:
- Fast execution (no real network)
- Deterministic results
- Test error scenarios
- No external dependencies`,
        testExample: `// Method 1: Simple fetch mock (most common in tests)
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    status: 200,
    json: () => Promise.resolve({ data: 'mocked' }),
    text: () => Promise.resolve('mocked text')
  })
);

test('basic fetch mock', async () => {
  const result = await myApiCall();
  expect(fetch).toHaveBeenCalledWith('/api/endpoint');
  expect(result.data).toBe('mocked');
});

// Method 2: Mock different responses per call
test('mock multiple API calls', async () => {
  fetch
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({ users: [] })
    })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({ products: [] })
    });
  
  const users = await fetchUsers();
  const products = await fetchProducts();
  
  expect(fetch).toHaveBeenCalledTimes(2);
});

// Method 3: Mock error responses
test('handles API errors', async () => {
  fetch.mockRejectedValueOnce(new Error('Network error'));
  
  await expect(fetchData()).rejects.toThrow('Network error');
});

test('handles HTTP error status', async () => {
  fetch.mockResolvedValueOnce({
    ok: false,
    status: 500,
    json: async () => ({ error: 'Server error' })
  });
  
  await expect(fetchData()).rejects.toThrow('Server error');
});

// Method 4: Create reusable mock factory
function createMockFetch(responses) {
  const mockFetch = jest.fn();
  
  responses.forEach(response => {
    mockFetch.mockResolvedValueOnce({
      ok: response.ok !== false,
      status: response.status || 200,
      json: async () => response.data,
      text: async () => JSON.stringify(response.data)
    });
  });
  
  return mockFetch;
}

test('use mock factory', async () => {
  global.fetch = createMockFetch([
    { data: { id: 1, name: 'User 1' } },
    { data: { id: 2, name: 'User 2' } },
    { ok: false, status: 404, data: { error: 'Not found' } }
  ]);
  
  const user1 = await fetchUser(1);
  const user2 = await fetchUser(2);
  await expect(fetchUser(999)).rejects.toThrow();
});

// Method 5: Mock custom HTTP client class
class APIClient {
  async get(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
    return response.json();
  }
}

// Mock the class
jest.mock('./apiClient');
const mockGet = jest.fn();
APIClient.mockImplementation(() => ({
  get: mockGet
}));

test('mock custom client', async () => {
  mockGet.mockResolvedValue({ data: 'test' });
  
  const client = new APIClient();
  const result = await client.get('/api/data');
  
  expect(result.data).toBe('test');
});`,
        interviewTip: "Know how to mock fetch with jest.fn() for different scenarios. Explain the importance of mocking both success and error cases. Understand how to create reusable mock factories. Mention that modern tools like Playwright/Cypress handle network mocking differently with built-in route interception."
      },
      12: {
        explanation: `localStorage/sessionStorage are NOT available in standard test environments (Jest/Node). Must mock or use alternative approaches.

**Problem**: Tests run in Node.js (no browser APIs)

**Solutions**:
1. Mock the storage API
2. Use jsdom environment
3. Test in real browser (Playwright/Cypress)
4. Use in-memory storage for tests`,
        testExample: `// Mock localStorage in Jest
beforeEach(() => {
  const localStorageMock = {
    getItem: jest.fn(),
    setItem: jest.fn(),
    removeItem: jest.fn(),
    clear: jest.fn(),
  };
  global.localStorage = localStorageMock;
});

test('saves user preferences', () => {
  const prefs = { theme: 'dark' };
  savePreferences(prefs);
  
  expect(localStorage.setItem).toHaveBeenCalledWith(
    'preferences',
    JSON.stringify(prefs)
  );
});

// Better: use jest-localstorage-mock package
require('jest-localstorage-mock');

test('retrieves saved data', () => {
  localStorage.setItem('token', 'abc123');
  const token = getAuthToken();
  expect(token).toBe('abc123');
});

// For component tests: inject storage dependency
class UserPreferences {
  constructor(storage = localStorage) {
    this.storage = storage; // Now testable!
  }
  
  save(key, value) {
    this.storage.setItem(key, JSON.stringify(value));
  }
  
  load(key) {
    const item = this.storage.getItem(key);
    return item ? JSON.parse(item) : null;
  }
}

// Test with mock storage
test('UserPreferences with mock storage', () => {
  const mockStorage = new Map();
  const storage = {
    setItem: (k, v) => mockStorage.set(k, v),
    getItem: (k) => mockStorage.get(k) || null
  };
  
  const prefs = new UserPreferences(storage);
  prefs.save('theme', 'dark');
  expect(prefs.load('theme')).toBe('dark');
});`,
        interviewTip: "Emphasize dependency injection pattern for testability. Mention that artifacts in Claude.ai don't support localStorage - state must be kept in memory."
      }
    };

    const pyConceptDetails = {
      2: {
        explanation: `The Global Interpreter Lock (GIL) is a mutex that protects access to Python objects, preventing multiple threads from executing Python bytecode simultaneously.

**Impact**:
- Only ONE thread executes Python code at a time
- CPU-bound tasks don't benefit from multithreading
- I/O-bound tasks CAN benefit (GIL released during I/O)

**Solutions**:
- multiprocessing: Separate processes (no GIL)
- asyncio: Single-threaded concurrency for I/O
- C extensions: Can release GIL`,
        testExample: `import threading
import time
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor

# CPU-bound task - GIL prevents parallelism
def cpu_intensive_test():
    return sum(i * i for i in range(10_000_000))

# I/O-bound task - GIL released during I/O
def io_test(url):
    response = requests.get(url)
    return response.status_code

# WRONG: ThreadPool for CPU-bound (no speedup due to GIL)
def test_parallel_cpu_bound_wrong():
    with ThreadPoolExecutor(max_workers=4) as executor:
        results = list(executor.map(cpu_intensive_test, range(4)))
    # Barely faster than sequential

# CORRECT: ProcessPool for CPU-bound
def test_parallel_cpu_bound_correct():
    with ProcessPoolExecutor(max_workers=4) as executor:
        results = list(executor.map(cpu_intensive_test, range(4)))
    # 4x faster on 4 cores

# CORRECT: ThreadPool for I/O-bound API tests
def test_parallel_api_calls():
    urls = ['https://api1.com', 'https://api2.com', 'https://api3.com']
    with ThreadPoolExecutor(max_workers=3) as executor:
        results = list(executor.map(io_test, urls))
    # Much faster than sequential`,
        interviewTip: "Key point: Use threads for I/O-bound test operations (API calls, file I/O), use processes for CPU-bound operations (data processing, calculations)."
      },
      4: {
        explanation: `Decorators are functions that modify or enhance other functions. Perfect for cross-cutting concerns in test automation.

**Syntax**: @decorator_name above function definition

**Common Test Uses**:
- Retry logic for flaky tests
- Timing/performance measurement  
- Logging test execution
- Authentication setup
- Test data cleanup`,
        testExample: `import time
import functools
from typing import Callable

# Simple retry decorator
def retry(max_attempts=3, delay=1):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    if attempt == max_attempts - 1:
                        raise
                    print(f"Attempt {attempt + 1} failed: {e}")
                    time.sleep(delay)
        return wrapper
    return decorator

# Usage in tests
@retry(max_attempts=3, delay=2)
def test_flaky_api():
    response = requests.get('https://flaky-api.com')
    assert response.status_code == 200

# Exponential backoff retry
def retry_with_backoff(max_attempts=3, base_delay=1, exponential=True):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    if attempt == max_attempts - 1:
                        raise
                    delay = base_delay * (2 ** attempt) if exponential else base_delay
                    print(f"Retry {attempt + 1}/{max_attempts} after {delay}s")
                    time.sleep(delay)
        return wrapper
    return decorator

@retry_with_backoff(max_attempts=5, base_delay=1)
def fetch_critical_data():
    return requests.get('https://api.example.com/data').json()

# Timing decorator for performance tests
def measure_time(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        duration = time.time() - start
        print(f"{func.__name__} took {duration:.2f}s")
        return result
    return wrapper

@measure_time
def test_page_load_performance():
    # Test implementation
    pass

# Authentication decorator
def requires_auth(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        token = get_auth_token()
        kwargs['auth_token'] = token
        return func(*args, **kwargs)
    return wrapper

@requires_auth
def test_protected_endpoint(auth_token=None):
    response = requests.get('/api/protected', 
                           headers={'Authorization': f'Bearer {auth_token}'})
    assert response.status_code == 200`,
        interviewTip: "Explain @functools.wraps importance (preserves function metadata). Describe parameterized decorators (decorator factory pattern). Mention pytest's built-in @pytest.mark.flaky."
      },
      10: {
        explanation: `pytest is the de facto standard testing framework for Python. Key features for test automation:

**Fixtures**: Setup/teardown, dependency injection
**Parametrization**: Run same test with multiple inputs
**Markers**: Tag tests for selective execution
**Plugins**: Extend functionality`,
        testExample: `import pytest
import requests

# Fixtures - setup/teardown with dependency injection
@pytest.fixture
def api_client():
    """Fixture providing configured API client"""
    client = requests.Session()
    client.headers.update({'Authorization': 'Bearer test-token'})
    yield client
    client.close()  # Teardown

@pytest.fixture(scope="session")
def test_data():
    """Session-scoped fixture - created once per test session"""
    return {
        'users': [{'id': 1, 'name': 'Alice'}, {'id': 2, 'name': 'Bob'}],
        'products': [{'id': 101, 'price': 29.99}]
    }

# Using fixtures
def test_fetch_user(api_client, test_data):
    user_id = test_data['users'][0]['id']
    response = api_client.get(f'/api/users/{user_id}')
    assert response.status_code == 200

# Parametrization - data-driven tests
@pytest.mark.parametrize("username,password,expected_status", [
    ("admin", "admin123", 200),
    ("user", "wrongpass", 401),
    ("", "", 400),
    ("locked_user", "pass", 403)
])
def test_login_scenarios(username, password, expected_status):
    response = login(username, password)
    assert response.status_code == expected_status

# Parametrize with IDs for better test output
@pytest.mark.parametrize("endpoint,method", [
    ("/api/users", "GET"),
    ("/api/products", "GET"),
    ("/api/orders", "POST")
], ids=["users-get", "products-get", "orders-post"])
def test_endpoints(endpoint, method):
    # Test implementation
    pass

# Markers - tag tests for selective execution
@pytest.mark.smoke
def test_critical_path():
    assert homepage_loads()

@pytest.mark.regression
@pytest.mark.slow
def test_full_user_flow():
    # Long-running test
    pass

@pytest.mark.skip(reason="API endpoint not ready")
def test_new_feature():
    pass

@pytest.mark.skipif(not has_database(), reason="No DB connection")
def test_database_operation():
    pass

# Run specific markers:
# pytest -m smoke
# pytest -m "not slow"
# pytest -m "smoke and not slow"

# Fixture with parametrization
@pytest.fixture(params=["chrome", "firefox", "safari"])
def browser(request):
    """Run tests across multiple browsers"""
    driver = setup_browser(request.param)
    yield driver
    driver.quit()

def test_cross_browser(browser):
    browser.get("https://example.com")
    assert browser.title == "Example"`,
        interviewTip: "Explain fixture scopes (function, class, module, session) and when to use each. Mention conftest.py for sharing fixtures. Discuss pytest-xdist for parallel execution."
      }
    };

    const details = language === 'javascript' ? jsConceptDetails[concept.id] : pyConceptDetails[concept.id];
    
    if (!details) {
      return (
        <div className="p-6">
          <p className="text-gray-600">Detailed explanation coming soon for: {concept.title}</p>
          <button 
            onClick={() => setSelectedTopic(null)}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Back to List
          </button>
        </div>
      );
    }

    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">{concept.title}</h2>
          <button 
            onClick={() => setSelectedTopic(null)}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
          >
            ← Back
          </button>
        </div>
        
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
          <h3 className="font-semibold text-blue-900 mb-2">Concept Explanation</h3>
          <div className="text-gray-700 whitespace-pre-line">{details.explanation}</div>
        </div>

        <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
          <h3 className="font-semibold text-green-900 mb-2">Test Automation Example</h3>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto text-sm">
            <code>{details.testExample}</code>
          </pre>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
          <h3 className="font-semibold text-yellow-900 mb-2">💡 Interview Tip</h3>
          <p className="text-gray-700">{details.interviewTip}</p>
        </div>
      </div>
    );
  };

  const renderCodingDetail = (task) => {
    const jsCodingSolutions = {
      9: {
        problem: "Implement debounce and throttle functions for handling frequent events in test automation.",
        solution: `// DEBOUNCE - Execute after calls stop for specified time
// Use case: Search input, window resize, auto-save
function debounce(func, delay) {
  let timeoutId;
  
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

// Usage in tests
const debouncedSearch = debounce((query) => {
  console.log('Searching for:', query);
  // API call happens only after user stops typing
}, 300);

// Test debounce behavior
test('debounce delays execution', async () => {
  let callCount = 0;
  const debounced = debounce(() => callCount++, 100);
  
  debounced();
  debounced();
  debounced();
  
  expect(callCount).toBe(0); // Not called yet
  
  await new Promise(resolve => setTimeout(resolve, 150));
  expect(callCount).toBe(1); // Called once after delay
});

// THROTTLE - Execute at most once per time period
// Use case: Scroll events, mouse move, rate limiting API calls
function throttle(func, limit) {
  let inThrottle;
  
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Better throttle with leading & trailing options
function throttleAdvanced(func, limit, options = {}) {
  let timeout;
  let previous = 0;
  const { leading = true, trailing = true } = options;
  
  return function(...args) {
    const now = Date.now();
    
    if (!previous && !leading) previous = now;
    
    const remaining = limit - (now - previous);
    
    if (remaining <= 0 || remaining > limit) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      previous = now;
      func.apply(this, args);
    } else if (!timeout && trailing) {
      timeout = setTimeout(() => {
        previous = leading ? Date.now() : 0;
        timeout = null;
        func.apply(this, args);
      }, remaining);
    }
  };
}

// Test automation example: Rate limit API calls
const throttledHealthCheck = throttle(async (endpoint) => {
  const response = await fetch(endpoint);
  return response.status;
}, 1000); // Max once per second

// Performance monitoring with throttle
const throttledLogger = throttle((event) => {
  console.log('Performance event:', event);
}, 500);

window.addEventListener('scroll', throttledLogger);`,
        explanation: "Debounce waits for a pause in events, throttle limits execution frequency. Critical for handling high-frequency events in UI testing.",
        complexity: "Time: O(1), Space: O(1)"
      },
      10: {
        problem: "Implement a promise pool that limits concurrent promise execution. Essential for controlling parallel test execution.",
        solution: `// Promise Pool - Limit concurrent async operations
class PromisePool {
  constructor(concurrency) {
    this.concurrency = concurrency;
    this.running = 0;
    this.queue = [];
  }
  
  async add(promiseFactory) {
    // Wait if at capacity
    while (this.running >= this.concurrency) {
      await new Promise(resolve => this.queue.push(resolve));
    }
    
    this.running++;
    
    try {
      return await promiseFactory();
    } finally {
      this.running--;
      const resolve = this.queue.shift();
      if (resolve) resolve();
    }
  }
}

// Usage in test automation
async function runTestsWithLimit(testFunctions, maxConcurrent = 3) {
  const pool = new PromisePool(maxConcurrent);
  const results = [];
  
  for (const testFn of testFunctions) {
    results.push(pool.add(testFn));
  }
  
  return Promise.all(results);
}

// Example: Run 100 API tests, max 5 concurrent
const apiTests = Array.from({ length: 100 }, (_, i) => 
  () => fetch(\`/api/test/\${i}\`).then(r => r.json())
);

await runTestsWithLimit(apiTests, 5);

// Alternative implementation with better control
async function promisePool(tasks, concurrency) {
  const results = [];
  const executing = [];
  
  for (const task of tasks) {
    const promise = Promise.resolve().then(() => task());
    results.push(promise);
    
    if (concurrency <= tasks.length) {
      const e = promise.then(() => 
        executing.splice(executing.indexOf(e), 1)
      );
      executing.push(e);
      
      if (executing.length >= concurrency) {
        await Promise.race(executing);
      }
    }
  }
  
  return Promise.all(results);
}

// Real-world test scenario
async function testMultipleEndpoints() {
  const endpoints = [
    '/api/users',
    '/api/products', 
    '/api/orders',
    // ... 50 more endpoints
  ];
  
  const testTasks = endpoints.map(endpoint => 
    async () => {
      console.log(\`Testing \${endpoint}\`);
      const response = await fetch(endpoint);
      return {
        endpoint,
        status: response.status,
        time: Date.now()
      };
    }
  );
  
  // Run max 5 tests concurrently to avoid overwhelming server
  const results = await promisePool(testTasks, 5);
  
  const failures = results.filter(r => r.status !== 200);
  console.log(\`Passed: \${results.length - failures.length}/\${results.length}\`);
  
  return failures;
}`,
        explanation: "Controls parallelism to prevent overwhelming servers/resources. Essential for running large test suites efficiently.",
        complexity: "Time: O(n) where n is tasks, Space: O(concurrency)"
      },
      20: {
        problem: "Remove duplicates from an array while maintaining the original order.",
        solution: `// Method 1: Using Set (most concise, ES6+)
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

// Method 2: Using filter + indexOf (more explicit)
function removeDuplicatesFilter(arr) {
  return arr.filter((item, index) => arr.indexOf(item) === index);
}

// Method 3: Using reduce (functional approach)
function removeDuplicatesReduce(arr) {
  return arr.reduce((unique, item) => {
    return unique.includes(item) ? unique : [...unique, item];
  }, []);
}

// Method 4: For objects (by property)
function removeDuplicatesByKey(arr, key) {
  const seen = new Set();
  return arr.filter(item => {
    const keyValue = item[key];
    if (seen.has(keyValue)) {
      return false;
    }
    seen.add(keyValue);
    return true;
  });
}

// Test automation examples
test('removes duplicate test IDs', () => {
  const testIds = ['TC001', 'TC002', 'TC001', 'TC003', 'TC002'];
  const unique = removeDuplicates(testIds);
  expect(unique).toEqual(['TC001', 'TC002', 'TC003']);
});

test('deduplicates test results by test case ID', () => {
  const results = [
    { testId: 'TC001', status: 'pass' },
    { testId: 'TC002', status: 'fail' },
    { testId: 'TC001', status: 'pass' }, // duplicate
    { testId: 'TC003', status: 'pass' }
  ];
  
  const unique = removeDuplicatesByKey(results, 'testId');
  expect(unique).toHaveLength(3);
});

// Performance comparison
console.time('Set method');
removeDuplicates(Array(10000).fill(0).map((_, i) => i % 100));
console.timeEnd('Set method'); // Fastest

console.time('Filter method');
removeDuplicatesFilter(Array(10000).fill(0).map((_, i) => i % 100));
console.timeEnd('Filter method'); // Slower for large arrays`,
        explanation: "Set method is fastest and most readable. Filter+indexOf is O(n²) but works in older environments. Understanding trade-offs is key.",
        complexity: "Set: O(n) time, O(n) space | Filter: O(n²) time, O(n) space"
      },
      'c7': {
        problem: "Implement HTTP retry with exponential backoff for handling flaky API endpoints in tests.",
        solution: `// Exponential backoff with jitter
async function fetchWithRetry(url, options = {}, config = {}) {
  const {
    maxRetries = 3,
    baseDelay = 1000,
    maxDelay = 10000,
    retryableStatuses = [408, 429, 500, 502, 503, 504],
    onRetry = null
  } = config;
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(url, options);
      
      // Success
      if (response.ok) {
        return response;
      }
      
      // Don't retry on client errors (4xx except retryable ones)
      if (!retryableStatuses.includes(response.status)) {
        throw new Error(\`HTTP \${response.status}: \${response.statusText}\`);
      }
      
      // Last attempt, throw error
      if (attempt === maxRetries) {
        throw new Error(\`Failed after \${maxRetries} retries: \${response.status}\`);
      }
      
      // Calculate backoff with jitter
      const exponentialDelay = Math.min(baseDelay * Math.pow(2, attempt), maxDelay);
      const jitter = Math.random() * 0.3 * exponentialDelay; // ±30% jitter
      const delay = exponentialDelay + jitter;
      
      if (onRetry) {
        onRetry(attempt + 1, delay, response.status);
      }
      
      console.log(\`Retry \${attempt + 1}/\${maxRetries} after \${Math.round(delay)}ms\`);
      await new Promise(resolve => setTimeout(resolve, delay));
      
    } catch (error) {
      // Network error
      if (attempt === maxRetries) {
        throw new Error(\`Network error after \${maxRetries} retries: \${error.message}\`);
      }
      
      const delay = Math.min(baseDelay * Math.pow(2, attempt), maxDelay);
      console.log(\`Network error, retry \${attempt + 1}/\${maxRetries} after \${delay}ms\`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

// Advanced version with circuit breaker pattern
class APIClient {
  constructor(baseURL, config = {}) {
    this.baseURL = baseURL;
    this.config = {
      maxRetries: 3,
      timeout: 5000,
      circuitBreakerThreshold: 5,
      circuitBreakerTimeout: 30000,
      ...config
    };
    this.failures = 0;
    this.circuitOpen = false;
    this.circuitOpenTime = null;
  }
  
  async request(endpoint, options = {}) {
    // Check circuit breaker
    if (this.circuitOpen) {
      const timeSinceOpen = Date.now() - this.circuitOpenTime;
      if (timeSinceOpen < this.config.circuitBreakerTimeout) {
        throw new Error('Circuit breaker is OPEN - too many failures');
      }
      // Try to close circuit
      this.circuitOpen = false;
      this.failures = 0;
    }
    
    try {
      const response = await fetchWithRetry(
        \`\${this.baseURL}\${endpoint}\`,
        {
          ...options,
          signal: AbortSignal.timeout(this.config.timeout)
        },
        {
          maxRetries: this.config.maxRetries,
          onRetry: (attempt, delay, status) => {
            console.log(\`[\${endpoint}] Retry \${attempt}, status: \${status}\`);
          }
        }
      );
      
      // Success - reset failure count
      this.failures = 0;
      return response;
      
    } catch (error) {
      this.failures++;
      
      if (this.failures >= this.config.circuitBreakerThreshold) {
        this.circuitOpen = true;
        this.circuitOpenTime = Date.now();
        console.error('Circuit breaker OPENED');
      }
      
      throw error;
    }
  }
}

// Test usage
const apiClient = new APIClient('https://api.example.com', {
  maxRetries: 3,
  circuitBreakerThreshold: 5,
  circuitBreakerTimeout: 30000
});

test('retries flaky endpoint', async () => {
  const response = await apiClient.request('/flaky-endpoint');
  expect(response.ok).toBe(true);
});

test('opens circuit after repeated failures', async () => {
  // Force 5 failures
  for (let i = 0; i < 5; i++) {
    try {
      await apiClient.request('/always-fails');
    } catch (e) {
      // Expected
    }
  }
  
  // Circuit should be open now
  await expect(apiClient.request('/test'))
    .rejects.toThrow('Circuit breaker is OPEN');
});`,
        explanation: "Exponential backoff prevents overwhelming failing services. Jitter prevents thundering herd. Circuit breaker stops retry storms.",
        complexity: "Time: O(retries), Space: O(1). Total time: baseDelay * (2^retries - 1)"
      }
    };

    const pyCodingSolutions = {
      4: {
        problem: "Create a retry decorator for handling flaky network calls in test automation.",
        solution: `import time
import functools
from typing import Callable, Type, Tuple

def retry(
    max_attempts: int = 3,
    delay: float = 1.0,
    backoff: float = 2.0,
    exceptions: Tuple[Type[Exception], ...] = (Exception,),
    on_retry: Callable = None
):
    """
    Retry decorator with exponential backoff.
    
    Args:
        max_attempts: Maximum number of retry attempts
        delay: Initial delay between retries (seconds)
        backoff: Multiplier for delay (exponential backoff)
        exceptions: Tuple of exceptions to catch and retry
        on_retry: Callback function called on each retry
    """
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            current_delay = delay
            last_exception = None
            
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except exceptions as e:
                    last_exception = e
                    
                    if attempt == max_attempts - 1:
                        # Last attempt, raise the exception
                        raise
                    
                    if on_retry:
                        on_retry(func.__name__, attempt + 1, max_attempts, e)
                    
                    print(f"Attempt {attempt + 1}/{max_attempts} failed: {e}")
                    print(f"Retrying in {current_delay:.2f} seconds...")
                    
                    time.sleep(current_delay)
                    current_delay *= backoff  # Exponential backoff
            
            # Should never reach here, but just in case
            raise last_exception
        
        return wrapper
    return decorator

# Usage examples in test automation
import requests

@retry(max_attempts=3, delay=1, backoff=2)
def fetch_api_data(url: str):
    """Fetch data from potentially flaky API"""
    response = requests.get(url, timeout=5)
    response.raise_for_status()
    return response.json()

@retry(
    max_attempts=5,
    delay=0.5,
    exceptions=(requests.exceptions.RequestException,),
    on_retry=lambda name, attempt, max_att, err: 
        print(f"🔄 {name}: retry {attempt}/{max_att} - {type(err).__name__}")
)
def test_critical_endpoint():
    response = requests.get('https://api.example.com/critical')
    assert response.status_code == 200
    return response.json()

# Advanced: Retry with different strategies
class RetryStrategy:
    @staticmethod
    def exponential(attempt, base_delay=1, factor=2):
        return base_delay * (factor ** attempt)
    
    @staticmethod
    def linear(attempt, base_delay=1):
        return base_delay * (attempt + 1)
    
    @staticmethod
    def fibonacci(attempt, base_delay=1):
        fib = [1, 1]
        for i in range(2, attempt + 1):
            fib.append(fib[-1] + fib[-2])
        return base_delay * fib[attempt]

def retry_with_strategy(
    max_attempts: int = 3,
    strategy: Callable[[int], float] = RetryStrategy.exponential,
    exceptions: Tuple[Type[Exception], ...] = (Exception,)
):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except exceptions as e:
                    if attempt == max_attempts - 1:
                        raise
                    
                    delay = strategy(attempt)
                    print(f"Retry {attempt + 1} after {delay:.2f}s: {e}")
                    time.sleep(delay)
        return wrapper
    return decorator

@retry_with_strategy(
    max_attempts=4,
    strategy=lambda attempt: RetryStrategy.exponential(attempt, base_delay=0.5, factor=2)
)
def flaky_database_query():
    # Simulate flaky DB connection
    import random
    if random.random() < 0.7:
        raise ConnectionError("Database connection failed")
    return {"data": "success"}

# Async version for modern test frameworks
import asyncio
from typing import TypeVar, Awaitable

T = TypeVar('T')

def async_retry(
    max_attempts: int = 3,
    delay: float = 1.0,
    backoff: float = 2.0
):
    def decorator(func: Callable[..., Awaitable[T]]):
        @functools.wraps(func)
        async def wrapper(*args, **kwargs) -> T:
            current_delay = delay
            
            for attempt in range(max_attempts):
                try:
                    return await func(*args, **kwargs)
                except Exception as e:
                    if attempt == max_attempts - 1:
                        raise
                    
                    print(f"Async retry {attempt + 1}/{max_attempts}: {e}")
                    await asyncio.sleep(current_delay)
                    current_delay *= backoff
        
        return wrapper
    return decorator

@async_retry(max_attempts=3, delay=1, backoff=2)
async def async_api_call(url: str):
    import aiohttp
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as response:
            response.raise_for_status()
            return await response.json()`,
        explanation: "Retry decorators are essential for handling flaky tests. Key features: exponential backoff, exception filtering, callbacks, async support.",
        complexity: "Time: O(attempts * function_time), Space: O(1)"
      },
      13: {
        problem: "Find duplicates in a list with various approaches suitable for test validation.",
        solution: `# Method 1: Using set - most efficient
def find_duplicates_set(lst):
    """Find duplicates using set difference"""
    seen = set()
    duplicates = set()
    
    for item in lst:
        if item in seen:
            duplicates.add(item)
        else:
            seen.add(item)
    
    return list(duplicates)

# Method 2: Using Counter - get counts
from collections import Counter

def find_duplicates_counter(lst):
    """Find duplicates with counts"""
    counts = Counter(lst)
    return [item for item, count in counts.items() if count > 1]

def get_duplicate_counts(lst):
    """Get duplicates with their occurrence counts"""
    counts = Counter(lst)
    return {item: count for item, count in counts.items() if count > 1}

# Method 3: One-liner with list comprehension
def find_duplicates_oneliner(lst):
    """Find duplicates in one line"""
    return list(set([x for x in lst if lst.count(x) > 1]))

# Method 4: Preserve order of first occurrence
def find_duplicates_ordered(lst):
    """Find duplicates maintaining order of first occurrence"""
    seen = set()
    duplicates = []
    
    for item in lst:
        if item in seen and item not in duplicates:
            duplicates.append(item)
        seen.add(item)
    
    return duplicates

# Method 5: Find all duplicate indices
def find_duplicate_indices(lst):
    """Return dict mapping duplicate values to their indices"""
    from collections import defaultdict
    indices = defaultdict(list)
    
    for i, item in enumerate(lst):
        indices[item].append(i)
    
    # Return only items that appear more than once
    return {k: v for k, v in indices.items() if len(v) > 1}

# Test automation use cases
def test_no_duplicate_test_ids():
    """Validate test IDs are unique"""
    test_ids = ['TC001', 'TC002', 'TC003', 'TC001']
    duplicates = find_duplicates_set(test_ids)
    
    assert len(duplicates) == 0, f"Duplicate test IDs found: {duplicates}"

def validate_test_data_uniqueness(data, key):
    """Validate uniqueness of a key in test data"""
    values = [item[key] for item in data]
    duplicates = get_duplicate_counts(values)
    
    if duplicates:
        print(f"Duplicate {key} values found:")
        for value, count in duplicates.items():
            print(f"  {value}: appears {count} times")
        return False
    return True

# Example: Validate no duplicate user emails in test data
test_users = [
    {'id': 1, 'email': 'user1@test.com'},
    {'id': 2, 'email': 'user2@test.com'},
    {'id': 3, 'email': 'user1@test.com'},  # Duplicate!
]

emails = [user['email'] for user in test_users]
duplicate_emails = find_duplicates_set(emails)
print(f"Duplicate emails: {duplicate_emails}")

# Find which test users have duplicate emails
duplicate_email_indices = find_duplicate_indices(emails)
print(f"Duplicate email indices: {duplicate_email_indices}")

# Performance comparison
import timeit

test_list = list(range(10000)) * 2  # 20k items, all duplicates

print("Performance comparison:")
print(f"Set method: {timeit.timeit(lambda: find_duplicates_set(test_list), number=100):.4f}s")
print(f"Counter method: {timeit.timeit(lambda: find_duplicates_counter(test_list), number=100):.4f}s")
print(f"One-liner (slow): {timeit.timeit(lambda: find_duplicates_oneliner(test_list), number=10):.4f}s")`,
        explanation: "Set-based approach is O(n) and most efficient. Counter is great when you need counts. Avoid list.count() in loops (O(n²)).",
        complexity: "Set method: O(n) time, O(n) space | Counter: O(n) time, O(n) space | count(): O(n²) time"
      },
      16: {
        problem: "Compare two JSON responses and show differences - critical for API testing.",
        solution: `import json
from typing import Any, Dict, List, Set
from deepdiff import DeepDiff  # pip install deepdiff

def compare_json_simple(json1: dict, json2: dict) -> dict:
    """Simple JSON comparison - shows what's different"""
    differences = {
        'added': {},
        'removed': {},
        'changed': {},
        'unchanged': {}
    }
    
    all_keys = set(json1.keys()) | set(json2.keys())
    
    for key in all_keys:
        if key not in json1:
            differences['added'][key] = json2[key]
        elif key not in json2:
            differences['removed'][key] = json1[key]
        elif json1[key] != json2[key]:
            differences['changed'][key] = {
                'old': json1[key],
                'new': json2[key]
            }
        else:
            differences['unchanged'][key] = json1[key]
    
    return differences

def compare_json_deep(json1: dict, json2: dict) -> Dict[str, Any]:
    """Deep comparison with nested object support"""
    diff = DeepDiff(json1, json2, ignore_order=True)
    
    return {
        'values_changed': diff.get('values_changed', {}),
        'dictionary_item_added': diff.get('dictionary_item_added', set()),
        'dictionary_item_removed': diff.get('dictionary_item_removed', set()),
        'iterable_item_added': diff.get('iterable_item_added', {}),
        'iterable_item_removed': diff.get('iterable_item_removed', {}),
        'type_changes': diff.get('type_changes', {})
    }

def format_diff_report(diff: dict) -> str:
    """Format differences into human-readable report"""
    report = []
    
    if diff.get('values_changed'):
        report.append("📝 Values Changed:")
        for path, change in diff['values_changed'].items():
            report.append(f"  {path}")
            report.append(f"    Old: {change.get('old_value')}")
            report.append(f"    New: {change.get('new_value')}")
    
    if diff.get('dictionary_item_added'):
        report.append("\\n➕ Items Added:")
        for item in diff['dictionary_item_added']:
            report.append(f"  {item}")
    
    if diff.get('dictionary_item_removed'):
        report.append("\\n➖ Items Removed:")
        for item in diff['dictionary_item_removed']:
            report.append(f"  {item}")
    
    return "\\n".join(report) if report else "✅ No differences found"

# Test automation usage
def assert_json_matches(actual: dict, expected: dict, ignore_keys: Set[str] = None):
    """Assert two JSON objects match, ignoring specified keys"""
    ignore_keys = ignore_keys or set()
    
    # Remove ignored keys
    actual_filtered = {k: v for k, v in actual.items() if k not in ignore_keys}
    expected_filtered = {k: v for k, v in expected.items() if k not in ignore_keys}
    
    diff = DeepDiff(expected_filtered, actual_filtered, ignore_order=True)
    
    if diff:
        report = format_diff_report(diff)
        raise AssertionError(f"JSON mismatch:\\n{report}")

# Example: Compare API responses
response1 = {
    "user": {
        "id": 123,
        "name": "John Doe",
        "email": "john@example.com",
        "roles": ["admin", "user"],
        "created_at": "2024-01-01T00:00:00Z"
    },
    "meta": {
        "version": "1.0"
    }
}

response2 = {
    "user": {
        "id": 123,
        "name": "John Smith",  # Changed
        "email": "john@example.com",
        "roles": ["admin", "user", "moderator"],  # Added role
        "created_at": "2024-01-01T00:00:00Z",
        "updated_at": "2024-12-01T00:00:00Z"  # New field
    },
    "meta": {
        "version": "1.1"  # Changed
    }
}

# Compare and show differences
diff = DeepDiff(response1, response2, ignore_order=True, verbose_level=2)
print(format_diff_report(diff))

# Test case example
def test_api_response_structure():
    """Validate API response matches expected structure"""
    expected = {
        "status": "success",
        "data": {
            "id": int,
            "name": str,
            "active": bool
        }
    }
    
    actual = api_client.get("/users/123").json()
    
    # Ignore timestamp fields that change
    assert_json_matches(
        actual,
        expected,
        ignore_keys={'timestamp', 'request_id'}
    )

# Advanced: Schema validation
def validate_json_schema(data: dict, schema: dict) -> List[str]:
    """Validate JSON matches expected schema"""
    errors = []
    
    def check_type(path: str, value: Any, expected_type: type):
        if not isinstance(value, expected_type):
            errors.append(
                f"{path}: expected {expected_type.__name__}, "
                f"got {type(value).__name__}"
            )
    
    def validate_recursive(path: str, data: Any, schema: Any):
        if isinstance(schema, type):
            check_type(path, data, schema)
        elif isinstance(schema, dict) and isinstance(data, dict):
            for key, expected in schema.items():
                if key not in data:
                    errors.append(f"{path}.{key}: missing required field")
                else:
                    validate_recursive(f"{path}.{key}", data[key], expected)
        elif isinstance(schema, list) and isinstance(data, list):
            if schema and data:
                validate_recursive(f"{path}[0]", data[0], schema[0])
    
    validate_recursive("root", data, schema)
    return errors

# Usage
schema = {
    "id": int,
    "name": str,
    "tags": [str],
    "metadata": {
        "created": str,
        "count": int
    }
}

response = api_client.get("/resource/1").json()
errors = validate_json_schema(response, schema)

if errors:
    print("Schema validation failed:")
    for error in errors:
        print(f"  - {error}")`,
        explanation: "JSON comparison is crucial for API testing. Use DeepDiff for complex comparisons. Always ignore dynamic fields (timestamps, IDs).",
        complexity: "Simple compare: O(n) where n is keys | Deep compare: O(n*m) where m is nesting depth"
      }
    };

    const details = language === 'javascript' ? jsCodingSolutions[task.id] : pyCodingSolutions[task.id];
    
    if (!details) {
      return (
        <div className="p-6">
          <p className="text-gray-600">Solution coming soon for: {task.title}</p>
          <button 
            onClick={() => setSelectedTopic(null)}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Back to List
          </button>
        </div>
      );
    }

    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">{task.title}</h2>
          <button 
            onClick={() => setSelectedTopic(null)}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
          >
            ← Back
          </button>
        </div>
        
        <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
          <h3 className="font-semibold text-purple-900 mb-2">Problem</h3>
          <p className="text-gray-700">{details.problem}</p>
        </div>

        <div className="bg-gray-50 border-l-4 border-gray-500 p-4 rounded">
          <h3 className="font-semibold text-gray-900 mb-2">Solution</h3>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto text-sm">
            <code>{details.solution}</code>
          </pre>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
          <h3 className="font-semibold text-blue-900 mb-2">Explanation</h3>
          <p className="text-gray-700">{details.explanation}</p>
        </div>

        <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
          <h3 className="font-semibold text-green-900 mb-2">⚡ Complexity</h3>
          <p className="text-gray-700">{details.complexity}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-lg">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-lg">
            <h1 className="text-3xl font-bold mb-2">SDET Interview Prep Hub</h1>
            <p className="text-blue-100">Master JavaScript & Python for QA Automation Interviews</p>
          </div>

          {/* Language Selector */}
          <div className="flex gap-2 p-4 border-b">
            <button
              onClick={() => {
                setLanguage('javascript');
                setSelectedTopic(null);
              }}
              className={`px-6 py-2 rounded font-medium transition ${
                language === 'javascript'
                  ? 'bg-yellow-400 text-gray-900'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              JavaScript
            </button>
            <button
              onClick={() => {
                setLanguage('python');
                setSelectedTopic(null);
              }}
              className={`px-6 py-2 rounded font-medium transition ${
                language === 'python'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              Python
            </button>
          </div>

          {/* Main Content */}
          {selectedTopic ? (
            activeTab === 'concepts' ? renderConceptDetail(selectedTopic) : renderCodingDetail(selectedTopic)
          ) : (
            <>
              {/* Tab Navigation */}
              <div className="flex gap-4 p-4 border-b">
                <button
                  onClick={() => setActiveTab('concepts')}
                  className={`flex items-center gap-2 px-4 py-2 rounded font-medium transition ${
                    activeTab === 'concepts'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Brain size={20} />
                  Concepts ({concepts.length})
                </button>
                <button
                  onClick={() => setActiveTab('coding')}
                  className={`flex items-center gap-2 px-4 py-2 rounded font-medium transition ${
                    activeTab === 'coding'
                      ? 'bg-green-100 text-green-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Code size={20} />
                  Coding Tasks ({codingTasks.length})
                </button>
              </div>

              {/* Content Grid */}
              <div className="p-6">
                {activeTab === 'concepts' ? (
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Conceptual Topics</h2>
                    {concepts.map(concept => (
                      <div
                        key={concept.id}
                        onClick={() => setSelectedTopic(concept)}
                        className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-md cursor-pointer transition"
                      >
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800">{concept.title}</h3>
                          <div className="flex gap-2 mt-2">
                            <span className={`px-2 py-1 text-xs font-medium rounded ${getDifficultyColor(concept.difficulty)}`}>
                              {concept.difficulty}
                            </span>
                            <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded">
                              {concept.category}
                            </span>
                          </div>
                        </div>
                        <BookOpen className="text-blue-500" size={20} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Coding Challenges</h2>
                    {codingTasks.map(task => (
                      <div
                        key={task.id}
                        onClick={() => setSelectedTopic(task)}
                        className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:border-green-400 hover:shadow-md cursor-pointer transition"
                      >
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800">{task.title}</h3>
                          <div className="flex gap-2 mt-2">
                            <span className={`px-2 py-1 text-xs font-medium rounded ${getDifficultyColor(task.difficulty)}`}>
                              {task.difficulty}
                            </span>
                            <span className="px-2 py-1 text-xs font-medium bg-purple-100 text-purple-700 rounded">
                              {task.type}
                            </span>
                          </div>
                        </div>
                        <Code className="text-green-500" size={20} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Quick Tips */}
        {!selectedTopic && (
          <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">💡 Interview Preparation Tips</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Before the Interview</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Review async patterns thoroughly (Promises, async/await)</li>
                  <li>• Practice live coding in a code editor</li>
                  <li>• Prepare test automation examples from your experience</li>
                  <li>• Know your testing frameworks deeply</li>
                </ul>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-2">During the Interview</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Think out loud - explain your reasoning</li>
                  <li>• Ask clarifying questions about requirements</li>
                  <li>• Discuss trade-offs and alternative approaches</li>
                  <li>• Mention error handling and edge cases</li>
                </ul>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg">
                <h3 className="font-semibold text-yellow-900 mb-2">Common Pitfalls</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Forgetting to await async functions</li>
                  <li>• Not handling errors in promises</li>
                  <li>• Using == instead of === in JS</li>
                  <li>• Not considering time/space complexity</li>
                </ul>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h3 className="font-semibold text-purple-900 mb-2">Stand Out</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Discuss CI/CD integration of tests</li>
                  <li>• Mention test parallelization strategies</li>
                  <li>• Talk about test data management</li>
                  <li>• Show knowledge of modern tools (Playwright, Cypress)</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SDETInterviewPrep;