// Theme toggle. The initial class is set inline in Layout.astro to avoid a flash.
function syncThemeButtons() {
	const isDark = document.documentElement.classList.contains("dark");
	for (const button of document.querySelectorAll("[data-theme-toggle]")) {
		button.setAttribute("aria-pressed", String(isDark));
		button.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
		const label = button.querySelector("[data-theme-label]");
		if (label) label.textContent = isDark ? "Dark" : "Light";
	}
}

document.addEventListener("click", (event) => {
	const button = event.target.closest("[data-theme-toggle]");
	if (!button) return;
	const isDark = document.documentElement.classList.toggle("dark");
	if (isDark) localStorage.setItem("dark_mode", "true");
	else localStorage.removeItem("dark_mode");
	syncThemeButtons();
});

syncThemeButtons();
