const yearText = document.getElementById("yearText");
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

if (yearText) {
	const currentYear = new Date().getFullYear();
	yearText.textContent = "Copyright " + currentYear + " Bharath Kumar. All rights reserved.";
}

if (menuToggle && siteNav) {
	menuToggle.addEventListener("click", () => {
		const isOpen = siteNav.classList.toggle("open");
		menuToggle.setAttribute("aria-expanded", String(isOpen));
	});

	siteNav.querySelectorAll("a").forEach((link) => {
		link.addEventListener("click", () => {
			siteNav.classList.remove("open");
			menuToggle.setAttribute("aria-expanded", "false");
		});
	});

	window.addEventListener("resize", () => {
		if (window.innerWidth > 760) {
			siteNav.classList.remove("open");
			menuToggle.setAttribute("aria-expanded", "false");
		}
	});
}
