/**
 * Project: Color Palette Generator Logic
 * Description: Generates random hex colors and copies them to clipboard.
 */

window.addEventListener("DOMContentLoaded", () => {
    const generateBtn = document.querySelector(".generate_palette");
    const paletteContainerEl = document.querySelector(".palette_container");

    // Event Listeners
    generateBtn.addEventListener("click", generatePalette);
    paletteContainerEl.addEventListener("click", copyColor);

    /**
     * Handles copying the hex code to the clipboard when a color or copy icon is clicked.
     * @param {Event} e - The click event
     */
    function copyColor(e) {
        if (e.target.classList.contains("fa-copy")) {
            const hexText = e.target.previousElementSibling.textContent;
            navigator.clipboard.writeText(hexText)
                .then(() => showSuccess(e.target))
                .catch((error) => console.log("Clipboard write failed: ", error));
        } else if (e.target.classList.contains("color")) {
            const hexText = e.target.nextElementSibling.querySelector(".hex").textContent;
            const copyIcon = e.target.nextElementSibling.querySelector(".fa-copy");
            navigator.clipboard.writeText(hexText)
                .then(() => showSuccess(copyIcon))
                .catch((error) => console.log("Clipboard write failed: ", error));
        }
    }

    /**
     * Generates a new palette of 5 colors and updates the display.
     */
    function generatePalette() {
        let colors = [];
        for (let i = 0; i < 5; i++) {
            colors.push(generateRandomColor());
        }

        // Slight delay for UI effect
        setTimeout(() => {
            updatePaletteDisplay(colors);
        }, 150);
    }

    /**
     * Generates a single random hex color string.
     * @returns {string} Hex color (e.g., "#A1B2C3")
     */
    function generateRandomColor() {
        const colorRange = "0123456789ABCDEF";
        let color = "#";
        for (let i = 0; i < 6; i++) {
            color += colorRange[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    /**
     * Updates the DOM elements with the new colors.
     * @param {Array<string>} colors - Array of hex color strings
     */
    function updatePaletteDisplay(colors) {
        const palettes = document.querySelectorAll(".palette");

        palettes.forEach((palette, index) => {
            const colorStr = colors[index];
            const colorDiv = palette.querySelector(".color");
            const hexValue = palette.querySelector(".hex");

            colorDiv.style.backgroundColor = colorStr;
            hexValue.textContent = colorStr;
        });
    }

    /**
     * Briefly shows a success checkmark when a color is copied.
     * @param {HTMLElement} iconElement - The FontAwesome icon element
     */
    function showSuccess(iconElement) {
        // Temporarily swap classes to show checkmark
        iconElement.classList.remove("fa-copy");
        iconElement.classList.add("fa-check");

        setTimeout(() => {
            iconElement.classList.remove("fa-check");
            iconElement.classList.add("fa-copy");
        }, 1500);
    }
});
