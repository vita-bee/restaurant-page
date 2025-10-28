export function renderAbout(){

    const content = document.getElementById("content");
    const aboutContainer = document.createElement("div");
    aboutContainer.id = "aboutContainer";
    aboutContainer.textContent = "info about us goes here";
    content.appendChild(aboutContainer);

    return;
}