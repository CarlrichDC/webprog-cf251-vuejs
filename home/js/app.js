const { createApp } = Vue;

createApp({
  data() {
    return {
      message: "Personal profile HTML and CSS copied to Vue.js repository"
    };
  }
}).mount("#app");

const cards = document.querySelectorAll(".bento-card");
cards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("border-light");
  });
});
