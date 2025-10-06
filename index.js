document.addEventListener("DOMContentLoaded", () => {

  let cartCount = parseInt(localStorage.getItem("cartCount")) || 0;
  let wishlistCount = parseInt(localStorage.getItem("wishlistCount")) || 0;

 
  document.getElementById("cart-count").innerText = cartCount;
  document.getElementById("wishlist").innerText = wishlistCount;

  function addToCart() {
    cartCount++;
    localStorage.setItem("cartCount", cartCount);
    document.getElementById("cart-count").innerText = cartCount;
  }

  function addToWishlist() {
    wishlistCount++;
    localStorage.setItem("wishlistCount", wishlistCount);
    document.getElementById("wishlist").innerText = wishlistCount;
  }

  document.querySelectorAll(".product-card .add-cart").forEach((btn) => {
    btn.addEventListener("click", addToCart);
  });

  document.querySelectorAll(".product-card .add-wishlist").forEach((btn) => {
    btn.addEventListener("click", addToWishlist);
  });

  let currentIndex = 0;
  const track = document.querySelector(".carousel-track");
  const cards = document.querySelectorAll(".product-card");

  if (cards.length > 0 && track) {
    const cardWidth = cards[0].getBoundingClientRect().width + 20;
    const visibleCards = 3;

    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    if (nextBtn && prevBtn) {
      nextBtn.addEventListener("click", () => {
        if (currentIndex < cards.length - visibleCards) {
          currentIndex++;
          track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        }
      });

      prevBtn.addEventListener("click", () => {
        if (currentIndex > 0) {
          currentIndex--;
          track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        }
      });
    }
  }
});
