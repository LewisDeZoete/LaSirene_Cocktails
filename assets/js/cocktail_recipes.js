const panels = document.querySelectorAll('.panel');

document.addEventListener('click', event => {
    // Buttons for cocktails
    const recipeButton = event.target.closest('.recipe-list button');
    if (recipeButton) {
        // Close all other panels (recipes)
        document.querySelectorAll('.panel')
            .forEach(panel => panel.classList.remove('show'));
        // Open clicked recipe
        document.getElementById(recipeButton.dataset.id)
            ?.classList.add('show');
        return;
    }

    const sidebarItem = event.target.closest('.sidebar-item');
    if (sidebarItem) {
        console.log('Sidebar item clicked');
        return;
    }

    const closeButton = event.target.closest('.window-button');
    if (closeButton) {
        // Close all panels (recipes)
        document.querySelectorAll('.panel')
            .forEach(panel => panel.classList.remove('show'));
        return;
    }
});

// fill footer...
const footer = document.querySelector('.footer');
footer.textContent = "Ready | " + panels.length.toString() + " cocktails loaded";
