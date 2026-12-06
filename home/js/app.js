const { createApp } = Vue;

createApp({
  data() {
    return {
      message: "Rendering gallery images with Vue v-for",
      galleryItems: [
        { src: "gym.jpg", alt: "Gym training" },
        { src: "immo_3.png", alt: "Valorant highlight" },
        { src: "setup.jpg", alt: "Desk setup" },
        { src: "stream.jpg", alt: "Livestreaming" }
      ]
    };
  }
}).mount("#app");

const cards = document.querySelectorAll(".bento-card");
cards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("border-light");
  });
});