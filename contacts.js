const contactRows = document.querySelectorAll(".contact-row");

contactRows.forEach((row) => {
  row.addEventListener("click", () => {
    if (row.dataset.contact === "linda") {
      window.location.href = "message.html";
    }
  });
});
