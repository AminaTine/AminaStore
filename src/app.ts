function startCarousel(): void {
  const slides = Array.from(document.getElementsByClassName("arrièreplan") as HTMLCollectionOf<HTMLElement>);
  if (slides.length === 0) {
    return;
  }

  let currentIndex = 0;
  const showSlide = (): void => {
    slides.forEach((slide, index) => {
      slide.style.display = index === currentIndex ? "block" : "none";
    });
    currentIndex = (currentIndex + 1) % slides.length;
  };

  showSlide();
  window.setInterval(showSlide, 2000);
}

function setupLoginForm(): void {
  const form = document.querySelector<HTMLFormElement>("#box2");
  if (!form) {
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const username = form.querySelector<HTMLInputElement>("#username")?.value.trim() ?? "";
    const password = form.querySelector<HTMLInputElement>("#password")?.value ?? "";

    const result = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await result.json() as { message: string };
    window.alert(data.message);
  });
}

startCarousel();
setupLoginForm();
