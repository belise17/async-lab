
import "./style.css"

// ===================================
// 1. MAIN DASHBOARD
// ===================================

document.querySelector("#app").innerHTML = `
  <main class="dashboard">

    <header class="topbar">
      <div class="brand">ASYNC<span>LAB.</span></div>
      <div class="tag">WEEK 05 · DAY 04</div>
    </header>

    <section class="hero">
      <span class="tag">JAVASCRIPT LEARNING PROJECT</span>
      <h1>Learn. Fetch. Build.</h1>
      <p>
        Explore asynchronous JavaScript through real API requests,
        Promises, async/await and modern data fetching.
      </p>
    </section>

    <h2 class="section-title">Async Tools</h2>

    <section class="grid">

      <article class="panel">
        <h3>01. Random Quote</h3>
        <p class="muted">Fetch a random quote from DummyJSON.</p>
        <button class="btn" id="quoteBtn">Get Quote</button>
        <div class="output" id="quoteOutput">Your quote appears here.</div>
      </article>

      <article class="panel">
        <h3>02. Kigali Weather</h3>
        <p class="muted">Current weather in Kigali, Rwanda.</p>
        <button class="btn btn-blue" id="weatherBtn">Check Weather</button>
        <div class="output" id="weatherOutput">Weather information appears here.</div>
      </article>

      <article class="panel">
        <h3>03. Countdown</h3>
        <p class="muted">Practice async/await and custom Promises.</p>
        <input id="countInput" type="number" min="1" max="10" value="5" />
        <button class="btn btn-green" id="countBtn">Start Countdown</button>
        <div class="output" id="countOutput">Ready?</div>
      </article>

      <article class="panel">
        <h3>04. Promise Order</h3>
        <p class="muted">See how synchronous code, microtasks and timers run.</p>
        <button class="btn" id="orderBtn">Run Example</button>
        <div class="output" id="orderOutput">Click to see the order.</div>
      </article>

      <article class="panel">
        <h3>05. Promise.all</h3>
        <p class="muted">Load users and posts simultaneously.</p>
        <button class="btn btn-blue" id="allBtn">Load Data</button>
        <div class="output" id="allOutput">Waiting for requests...</div>
      </article>

      <article class="panel">
        <h3>06. Promise.allSettled</h3>
        <p class="muted">Handle successful and failed requests.</p>
        <button class="btn btn-green" id="settledBtn">Test Requests</button>
        <div class="output" id="settledOutput">Waiting for requests...</div>
      </article>

    </section>

    <h2 class="section-title">Product Explorer</h2>
    <p class="muted">Products fetched from DummyJSON API.</p>

    <div id="productStatus" class="output">Loading products...</div>
    <section class="products" id="products">
      <div class="skeleton"></div>
      <div class="skeleton"></div>
      <div class="skeleton"></div>
      <div class="skeleton"></div>
    </section>

    <footer>
      Built with JavaScript · Promises · Async/Await · Fetch API
      <br />
      Week 05 — Day 04 Async Lab
    </footer>

  </main>
`

// ===================================
// 2. REUSABLE GET JSON FUNCTION
// ===================================

async function getJSON(url) {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(
      `Request failed: ${response.status}`
    )
  }

  return await response.json()
}

// ===================================
// 3. WAIT FUNCTION
// ===================================

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

// ===================================
// 4. RANDOM QUOTE
// ===================================

const quoteBtn = document.querySelector("#quoteBtn")
const quoteOutput = document.querySelector("#quoteOutput")

quoteBtn.addEventListener("click", async () => {
  quoteBtn.disabled = true
  quoteOutput.textContent = "Loading quote..."

  try {
    const data = await getJSON(
      "https://dummyjson.com/quotes/random"
    )

    quoteOutput.textContent =
      `"${data.quote}" — ${data.author}`

  } catch (error) {
    quoteOutput.textContent =
      `Error: ${error.message}`
  } finally {
    quoteBtn.disabled = false
  }
})

// ===================================
// 5. KIGALI WEATHER
// ===================================

const weatherBtn = document.querySelector("#weatherBtn")
const weatherOutput = document.querySelector("#weatherOutput")

weatherBtn.addEventListener("click", async () => {
  weatherBtn.disabled = true
  weatherOutput.textContent = "Loading weather..."

  try {
    const data = await getJSON(
      "https://api.open-meteo.com/v1/forecast?latitude=-1.94&longitude=30.06&current=temperature_2m,relative_humidity_2m,wind_speed_10m"
    )

    const current = data.current

    weatherOutput.textContent =
      `Kigali, Rwanda
Temperature: ${current.temperature_2m}°C
Humidity: ${current.relative_humidity_2m}%
Wind: ${current.wind_speed_10m} km/h`

  } catch (error) {
    weatherOutput.textContent =
      `Weather error: ${error.message}`
  } finally {
    weatherBtn.disabled = false
  }
})

// ===================================
// 6. COUNTDOWN WITH ASYNC/AWAIT
// ===================================

async function countdown(number) {
  const countOutput = document.querySelector("#countOutput")

  try {
    for (let i = number; i >= 1; i--) {
      countOutput.textContent = i

      await wait(1000)
    }

    countOutput.textContent = "GO!"

  } catch (error) {
    countOutput.textContent = error.message
  }
}

const countBtn = document.querySelector("#countBtn")

countBtn.addEventListener("click", async () => {
  const number = Number(
    document.querySelector("#countInput").value
  )

  if (!Number.isInteger(number) || number < 1 || number > 10) {
    document.querySelector("#countOutput").textContent =
      "Enter a number between 1 and 10."
    return
  }

  countBtn.disabled = true

  try {
    await countdown(number)
  } finally {
    countBtn.disabled = false
  }
})

// ===================================
// 7. PROMISE ORDER
// ===================================

const orderBtn = document.querySelector("#orderBtn")
const orderOutput = document.querySelector("#orderOutput")

orderBtn.addEventListener("click", () => {
  const results = []

  orderOutput.textContent = "Running..."

  results.push(1)

  setTimeout(() => {
    results.push(2)

    orderOutput.textContent =
      results.join(" → ")
  }, 0)

  Promise.resolve().then(() => {
    results.push(3)
  })

  ;(async () => {
    results.push(4)

    await null

    results.push(5)
  })()

  results.push(6)
})

// ===================================
// 8. PROMISE.ALL
// ===================================

const allBtn = document.querySelector("#allBtn")
const allOutput = document.querySelector("#allOutput")

allBtn.addEventListener("click", async () => {
  allBtn.disabled = true
  allOutput.textContent = "Loading users and posts..."

  try {
    const [users, posts] = await Promise.all([
      getJSON("https://jsonplaceholder.typicode.com/users"),
      getJSON("https://jsonplaceholder.typicode.com/posts")
    ])

    const results = users.map((user) => {
      const userPosts = posts.filter(
        (post) => post.userId === user.id
      )

      return {
        name: user.name,
        totalPosts: userPosts.length
      }
    })

    allOutput.textContent = results
      .map((user) =>
        `${user.name}: ${user.totalPosts} posts`
      )
      .join("\n")

  } catch (error) {
    allOutput.textContent =
      `Error: ${error.message}`
  } finally {
    allBtn.disabled = false
  }
})

// ===================================
// 9. PROMISE.ALLSETTLED
// ===================================

const settledBtn = document.querySelector("#settledBtn")
const settledOutput = document.querySelector("#settledOutput")

settledBtn.addEventListener("click", async () => {
  settledBtn.disabled = true
  settledOutput.textContent = "Testing requests..."

  try {
    const results = await Promise.allSettled([
      getJSON("https://jsonplaceholder.typicode.com/users"),
      getJSON("https://jsonplaceholder.typicode.com/posts"),
      getJSON("https://invalid-url-example.test/data")
    ])

    const messages = results.map((result, index) => {
      if (result.status === "fulfilled") {
        return `Request ${index + 1}: SUCCESS`
      }

      return `Request ${index + 1}: FAILED`
    })

    settledOutput.textContent = messages.join("\n")

  } catch (error) {
    settledOutput.textContent =
      `Error: ${error.message}`
  } finally {
    settledBtn.disabled = false
  }
})

// ===================================
// 10. PRODUCT GRID
// ===================================

const productsContainer = document.querySelector("#products")
const productStatus = document.querySelector("#productStatus")

async function loadProducts() {
  productStatus.textContent = "Loading products..."

  try {
    const data = await getJSON(
      "https://dummyjson.com/products?limit=12"
    )

    const products = data.products

    productsContainer.replaceChildren()

    products.forEach((product) => {
      const card = document.createElement("article")
      card.className = "product"

      const image = document.createElement("img")
      image.src = product.thumbnail
      image.alt = product.title
      image.loading = "lazy"

      const info = document.createElement("div")
      info.className = "product-info"

      const title = document.createElement("h4")
      title.textContent = product.title

      const price = document.createElement("p")
      price.className = "price"
      price.textContent = `$${product.price}`

      const rating = document.createElement("p")
      rating.className = "muted"
      rating.textContent = `Rating: ${product.rating} / 5`

      info.append(title, price, rating)
      card.append(image, info)

      productsContainer.append(card)
    })

    productStatus.textContent =
      `Successfully loaded ${products.length} products.`

    productStatus.className = "output status-success"

  } catch (error) {
    productStatus.textContent =
      `Failed to load products: ${error.message}`

    productStatus.className = "output status-error"
    productsContainer.replaceChildren()
  }
}

// ===================================
// 11. LOAD PRODUCTS ON PAGE START
// ===================================

loadProducts()
