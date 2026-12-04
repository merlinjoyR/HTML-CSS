// Apply styles using only JavaScript (no CSS)

function favoriteMovieGenre(genre) {
  // "space" → dark space-like background
  if (genre === "space") {
    document.body.style.backgroundColor = "#0b0f1a";
    document.body.style.color = "#e0e6ff";
  }
}

function favoriteFruit(fruit) {
  // "orange" → orange accent colour
  if (fruit === "orange") {
    // Style the heading
    const h1 = document.querySelector("h1");
    if (h1) {
      h1.style.color = "#ff8c00";
    }

    // Style the button
    const button = document.querySelector("button");
    if (button) {
      button.style.backgroundColor = "#ff8c00";
      button.style.color = "white";
      button.style.border = "none";
      button.style.padding = "8px 16px";
      button.style.cursor = "pointer";
    }

    // Style the link
    const link = document.querySelector("a");
    if (link) {
      link.style.color = "#ff8c00";
    }
  }
}

function favoriteMode(mode) {
  // "dark" → ensure dark theme text and input
  if (mode === "dark") {
    document.body.style.backgroundColor = document.body.style.backgroundColor || "#1a1a1a";
    document.body.style.color = "#f0f0f0";

    const input = document.querySelector("input");
    if (input) {
      input.style.backgroundColor = "#333";
      input.style.color = "#fff";
      input.style.border = "1px solid #555";
      input.style.padding = "6px";
    }
  }
}

function favoriteEdgeStyle(style) {
  // "round" → rounded corners on image and button
  if (style === "round") {
    const img = document.querySelector("img");
    if (img) {
      img.style.borderRadius = "50%"; // circular photo
      img.style.border = "3px solid #ff8c00";
    }

    const button = document.querySelector("button");
    if (button) {
      button.style.borderRadius = "20px";
    }

    const input = document.querySelector("input");
    if (input) {
      input.style.borderRadius = "8px";
    }
  }
}

// Call the functions after the page has loaded
document.addEventListener("DOMContentLoaded", function () {
  favoriteMovieGenre("space");
  favoriteFruit("orange");
  favoriteMode("dark");
  favoriteEdgeStyle("round");
});
