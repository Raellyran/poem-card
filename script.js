const cards = [
  {
    tag: "INNER POWER",
    text: "She,\nIn the dark,\nFound light\nBrighter than many ever see.\n\nShe,\nWithin herself,\nFound loveliness,\nThrough the soul's own mastery.\n\nAnd now the world receives\nFrom her dower:\nThe message of the strength\nOf inner power.",
    author: "— Helen Keller"
  }
];

let currentIndex = 0;

const tagEl = document.getElementById("card-tag");
const quoteEl = document.getElementById("quote-text");
const authorEl = document.getElementById("quote-author");
const nextBtn = document.getElementById("next-btn");

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % cards.length;
  const item = cards[currentIndex];

  tagEl.textContent = item.tag;
  quoteEl.textContent = item.text;
  authorEl.textContent = item.author;
});