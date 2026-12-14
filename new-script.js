const faqClickBoxes = document.querySelectorAll(".faq-click-box");

faqClickBoxes.forEach((faqClickBox) => {
  faqClickBox.addEventListener("click", () => {
    const faqBox = faqClickBox.closest(".faq-box");
    const faqIcon = faqBox.querySelector(".faq-icon");

    // Expand or collapse the FAQ box
    faqBox.classList.toggle("faq-box-clicked");

    // Rotate the icon and change its color
    faqIcon.classList.toggle("faq-icon-change");
  });
});
