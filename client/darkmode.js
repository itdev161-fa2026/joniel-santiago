let darkmode = localStorage.getItem('darkmode')
const themeSwitch = document.getElementById('theme-switch')

// Enable now the darkmode method
const enabledDarkmode = () => {
    document.body.classList.add('darkmode')
    localStorage.setItem('darkmode', 'active')
}

// Disable dark mode
const disableDarkmode = () => {
    document.body.classList.remove('darkmode')
    localStorage.setItem('darkmode', 'null')
}

// Enable dark mode toward if local variable is set to dark mode
if (darkmode === "active") enabledDarkmode()


// Now place the event listener for the dark mode button
themeSwitch.addEventListener("click", () => {
    darkmode = localStorage.getItem('darkmode')
    darkmode !== "active" ? enabledDarkmode() : disableDarkmode()
});