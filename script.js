const data = {
  renaissance: {
    title: "Renaissance (14th–17th Century)",
    context: "A cultural rebirth in Europe focused on science, realism, and humanism.",
    artists: "Key Artists: Leonardo da Vinci, Michelangelo, Raphael.",
    characteristics: "Realism, perspective, anatomy accuracy, balance.",
    evolution: "Art shifted from flat medieval style to realistic depth and proportion."
  },

  baroque: {
    title: "Baroque (17th Century)",
    context: "Art used by the Church to inspire emotion and drama.",
    artists: "Key Artists: Caravaggio, Rembrandt, Bernini.",
    characteristics: "Strong contrast, dramatic lighting, movement.",
    evolution: "Light and shadow became powerful storytelling tools."
  },

  impressionism: {
    title: "Impressionism (19th Century)",
    context: "Focused on capturing light and everyday life.",
    artists: "Key Artists: Claude Monet, Edgar Degas, Renoir.",
    characteristics: "Loose brush strokes, bright colors, outdoor scenes.",
    evolution: "Color and light became more important than detail."
  },

  modernism: {
    title: "Modernism (20th Century)",
    context: "Artists broke traditional rules and experimented.",
    artists: "Key Artists: Picasso, Kandinsky, Salvador Dalí.",
    characteristics: "Abstract forms, bold shapes, expressive colors.",
    evolution: "Balance and harmony became more conceptual."
  },

  cubism: {
    title: "Cubism (Early 20th Century)",
    context: "Objects were broken into geometric shapes and shown from multiple angles.",
    artists: "Key Artists: Pablo Picasso, Georges Braque.",
    characteristics: "Geometric forms, fragmented objects, multiple viewpoints.",
    evolution: "Perspective became abstract and analytical."
  }
};

const dots = document.querySelectorAll(".dot");
const card = document.getElementById("card");

dots.forEach(dot => {
  dot.addEventListener("click", () => {
    const movement = dot.getAttribute("data-movement");
    const info = data[movement];

    document.getElementById("movementTitle").textContent = info.title;
    document.getElementById("context").textContent = info.context;
    document.getElementById("artists").textContent = info.artists;
    document.getElementById("characteristics").textContent = info.characteristics;
    document.getElementById("evolution").textContent = info.evolution;

    card.style.display = "block";
  });
});

function closeCard() {
  card.style.display = "none";
}