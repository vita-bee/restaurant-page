// index.js

import "./styles.css";
import { renderHome } from "./js/home.js";
import { renderMenu } from "./js/menu.js";
import { renderContact } from "./js/contact.js";
import { renderAbout } from "./js/about.js";
import { renderFooter } from "./js/footer.js";

renderHome();
renderFooter();


const content = document.getElementById("content");
const navButtons = document.querySelectorAll('button');

navButtons.forEach(navBtn => {
  navBtn.addEventListener('click', () => {
    console.log(`Button "${navBtn.textContent}" was clicked!`);
    document.querySelectorAll('button').forEach(btn => btn.style.boxShadow = 'none');
    if (navBtn.textContent==="Menu") {
        navBtn.style.boxShadow = "1px -3px 21px 6px orange" ;
        content.replaceChildren();
        renderMenu()
    } else if (navBtn.textContent==="Home") {
        navBtn.style.boxShadow = "1px -3px 21px 6px orange" ;
        content.replaceChildren();
        renderHome()
    } else if (navBtn.textContent==="Contact") {
        navBtn.style.boxShadow = "1px -3px 21px 6px orange" ;
        content.replaceChildren();
        renderContact();
    } else if (navBtn.textContent==="About") {
        navBtn.style.boxShadow = "1px -3px 21px 6px orange" ;
        content.replaceChildren();
        renderAbout();
    }
  });
});





