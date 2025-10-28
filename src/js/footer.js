export function renderFooter() {
    const mainContainer = document.querySelector('.mainContainer');
    const footer = document.createElement('footer');
    footer.id = 'footer';
    footer.textContent = 'Odin Project: Restaurant Page';
    mainContainer.appendChild(footer);  
}