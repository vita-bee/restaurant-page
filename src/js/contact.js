export function renderContact(){

    const content = document.getElementById("content");
    const contactContainer = document.createElement("div");
    contactContainer.id = "aboutContainer";
    contactContainer.textContent = "contact info and form goes here";
    content.appendChild(contactContainer);

    return;
}