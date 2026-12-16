
document.addEventListener("DOMContentLoaded", async () => {
    const footerContainer = document.createElement("div");
    footerContainer.id = "footer-container";
  
    document.body.appendChild(footerContainer);
  
    try {
      const response = await fetch("components/footer.html");
  
      if (!response.ok) {
        throw new Error("Footer could not be loaded");
      }
  
      footerContainer.innerHTML = await response.text();
  
      const year = document.getElementById("copyright-year");
  
      if (year) {
        year.textContent = new Date().getFullYear();
      }
  
    } catch (error) {
      console.error("Footer error:", error);
    }
  });
  