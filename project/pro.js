const quotes = [
  { text: "Honesty is the Best Policy", author: "Benjamin Franklin", category: "Wisdom" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "Success" },
  { text: "Code is like humor. When you have to explain it, it’s bad.", author: "Cory House", category: "Programming" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", category: "Motivation" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman", category: "Design" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson", category: "Programming" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela", category: "Perseverance" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck", category: "Engineering" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein", category: "Inspiration" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "Courage" }
];

const quoteBoxEl = document.getElementById("quote-box");
const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const categoryBadgeEl = document.getElementById("category-badge");
const newQuoteBtn = document.getElementById("new-quote-btn");
const copyBtn = document.getElementById("copy-btn");
const autoBtn = document.getElementById("auto-btn");
const customQuoteInput = document.getElementById("custom-quote-input");
const customAuthorInput = document.getElementById("custom-author-input");
const addBtn = document.getElementById("add-btn");
const statusTextEl = document.getElementById("status-text");

let currentIndex = 0;
let autoInterval = null;

function showQuote(index) {
  const item = quotes[index];
  quoteBoxEl.classList.add("fade");

  setTimeout(() => {
    quoteEl.textContent = item.text;
    authorEl.textContent = `— ${item.author}`;
    categoryBadgeEl.textContent = item.category;
    quoteBoxEl.classList.remove("fade");
  }, 200);
}

function nextRandomQuote() {
  if (quotes.length <= 1) return;
  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * quotes.length);
  } while (nextIndex === currentIndex);

  currentIndex = nextIndex;
  showQuote(currentIndex);
}

newQuoteBtn.addEventListener("click", nextRandomQuote);

copyBtn.addEventListener("click", async () => {
  const fullQuote = `"${quoteEl.textContent}" ${authorEl.textContent}`;
  try {
    await navigator.clipboard.writeText(fullQuote);
    statusTextEl.textContent = "Copied to clipboard!";
  } catch {
    statusTextEl.textContent = "Unable to copy automatically.";
  }
  setTimeout(() => {
    statusTextEl.textContent = "";
  }, 2000);
});

autoBtn.addEventListener("click", () => {
  if (autoInterval) {
    clearInterval(autoInterval);
    autoInterval = null;
    autoBtn.textContent = "Auto: Off";
    autoBtn.classList.remove("active-toggle");
  } else {
    autoInterval = setInterval(nextRandomQuote, 4000);
    autoBtn.textContent = "Auto: On (4s)";
    autoBtn.classList.add("active-toggle");
  }
});

addBtn.addEventListener("click", () => {
  const text = customQuoteInput.value.trim();
  const author = customAuthorInput.value.trim() || "Anonymous";

  if (!text) {
    statusTextEl.textContent = "Please enter a quote first.";
    return;
  }

  quotes.push({ text, author, category: "Custom" });
  currentIndex = quotes.length - 1;
  showQuote(currentIndex);

  customQuoteInput.value = "";
  customAuthorInput.value = "";
  statusTextEl.textContent = "Custom quote added!";
  setTimeout(() => {
    statusTextEl.textContent = "";
  }, 2000);
});
