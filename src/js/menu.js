// const header = document.getElementById("header");

// // By class name (returns an HTMLCollection)
// const items = document.getElementsByClassName("item");

// // By tag name
// const paragraphs = document.getElementsByTagName("p");

// // Using query selectors (most flexible)
// const firstButton = document.querySelector(".btn"); // first match
// const allButtons = document.querySelectorAll(".btn"); // all matches (NodeList)

// const newDiv = document.createElement("div");
// newDiv.textContent = "Hello World!";
// newDiv.className = "intro";
// newDiv.id = "greeting";
// newDiv.style.color = "blue";



export function renderMenu(){

    const menuCards = [
        { 
            days: "Monday / Wednesday",
            breakfast: "2 eggs any style: 9.00 (includes toast, hashbrowns, coffee)",
            lunch: "Salad, lentil soup, veg entree, rice or pasta, fruit, yogurt cup, juice: $12.00",
            dinner: "Pasta or asian noodles, roasted veg, bean salad, soup of day, juice, smoothie: $12.00"

        },
        { 
            days: "Tuesday / Thursday",
            breakfast: "2 eggs any style: 9.00 (includes toast, hashbrowns, coffee)",
            lunch: "Salad, lentil soup, veg entree, rice or pasta, fruit, yogurt cup, juice: $12.00",
            dinner: "Pasta or asian noodles, roasted veg, bean salad, soup of day, juice, smoothie: $12.00"

        },
        { 
            days: "Friday, Saturday, Sunday",
            breakfast: "2 eggs any style: 9.00 (includes toast, hashbrowns, coffee)",
            lunch: "Salad, lentil soup, veg entree, rice or pasta, fruit, yogurt cup, juice: $12.00",
            dinner: "Pasta or asian noodles, roasted veg, bean salad, soup of day, juice, smoothie: $12.00"

        },
    ]
    const content = document.getElementById("content");
    const menuCardContainer = document.createElement("div");
    menuCardContainer.id = "menuCardContainer";
    menuCards.forEach(card => {
        const menuCard = document.createElement("div");
        menuCard.className = "menuCard";    
        
        const dayInfoDiv = document.createElement("div");
        dayInfoDiv.className = "dayInfoDiv"; 
            const cardP1 = document.createElement("p");
            cardP1.textContent = card.days;
        dayInfoDiv.appendChild(cardP1);
        menuCard.appendChild(dayInfoDiv);

        const meal1InfoDiv = document.createElement("div");
        meal1InfoDiv.className = "meal1InfoDiv"; 
            const cardP2 = document.createElement("p");
            cardP2.textContent = "Breakfast: " + card.breakfast;
        meal1InfoDiv.appendChild(cardP2);
        menuCard.appendChild(meal1InfoDiv);

        const meal2InfoDiv = document.createElement("div");
        meal2InfoDiv.className = "meal2InfoDiv"; 
            const cardP3 = document.createElement("p");
            cardP3.textContent = "Lunch: " + card.lunch;
        meal2InfoDiv.appendChild(cardP3);
        menuCard.appendChild(meal2InfoDiv);

        const meal3InfoDiv = document.createElement("div");
        meal3InfoDiv.className = "meal3InfoDiv"; 
            const cardP4 = document.createElement("p");
            cardP4.textContent = "Dinner: " + card.dinner;
        meal3InfoDiv.appendChild(cardP4);
        menuCard.appendChild(meal3InfoDiv);

        menuCardContainer.appendChild(menuCard);
    });  

    content.appendChild(menuCardContainer);
    
}
