export function renderHome(){
    const content = document.getElementById("content");

    const introSection = document.createElement("div");
        introSection.id = "introSection";
        const introTextContainer = document.createElement("div");
            introTextContainer.id = "introTextContainer";
        introSection.appendChild(introTextContainer);
        const introTextContainerP = document.createElement("p");
            introTextContainerP.className = "logo";
            introTextContainerP.textContent = "Old Skool Canteen";
            introTextContainer.appendChild(introTextContainerP);
        const introTextContainerP2 = document.createElement("p");
            introTextContainerP2.textContent = "Build your own healthy vegetarian meal!";
            introTextContainer.appendChild(introTextContainerP2);
    content.appendChild(introSection);

    const introText2Container = document.createElement("div");
    introText2Container.id = "introText2Container";
        const introText2ContainerP = document.createElement("p");
            introText2ContainerP.textContent = "Daily offerings include:";
            introText2Container.appendChild(introText2ContainerP);
        const introText2ContainerP2 = document.createElement("p");
            introText2ContainerP2.textContent = "Large salad bar, legume dishes, steamed veg dishes, rice and pasta dishes, soups, and dairy free dishes.";
            introText2Container.appendChild(introText2ContainerP2);
        const introText2ContainerP3 = document.createElement("p");
            introText2ContainerP3.textContent = "We offer daily and monthly passes for Regulars who need a reliable place to meet dietary needs on the go!";
            introText2Container.appendChild(introText2ContainerP3);
    content.appendChild(introText2Container);

    const mealsSection = document.createElement("div");
        mealsSection.id = "mealsSection";
    
        const mealContainer1 = document.createElement("div");
            mealContainer1.id = "mealContainer";
                const meal1 = document.createElement("div");
                meal1.classList = "meal meal1";
                const meal1p = document.createElement("p");
                meal1p.textContent = "Steamed Veg";
            mealContainer1.appendChild(meal1);
            mealContainer1.appendChild(meal1p);
        mealsSection.appendChild(mealContainer1);

        const mealContainer2 = document.createElement("div");
            mealContainer2.id = "mealContainer";
                const meal2 = document.createElement("div");
                meal2.classList = "meal meal2";
                const meal2p = document.createElement("p");
                meal2p.textContent = "Roasted Veg";
            mealContainer2.appendChild(meal2);
            mealContainer2.appendChild(meal2p);
        mealsSection.appendChild(mealContainer2);

        const mealContainer3 = document.createElement("div");
            mealContainer3.id = "mealContainer";
                const meal3 = document.createElement("div");
                meal3.classList = "meal meal3";
                const meal3p = document.createElement("p");
                meal3p.textContent = "Savory Veg Entrees";
            mealContainer3.appendChild(meal3);
            mealContainer3.appendChild(meal3p);
        mealsSection.appendChild(mealContainer3);

        const mealContainer4 = document.createElement("div");
            mealContainer4.id = "mealContainer";
                const meal4 = document.createElement("div");
                meal4.classList = "meal meal4";
                const meal4p = document.createElement("p");
                meal4p.textContent = "Legumes";
            mealContainer4.appendChild(meal4);
            mealContainer4.appendChild(meal4p);
        mealsSection.appendChild(mealContainer4);

        const mealContainer5 = document.createElement("div");
            mealContainer5.id = "mealContainer";
                const meal5 = document.createElement("div");
                meal5.classList = "meal meal5";
                const meal5p = document.createElement("p");
                meal5p.textContent = "Fresh Fruit";
            mealContainer5.appendChild(meal5);
            mealContainer5.appendChild(meal5p);
        mealsSection.appendChild(mealContainer5);

        const mealContainer6 = document.createElement("div");
            mealContainer6.id = "mealContainer";
                const meal6 = document.createElement("div");
                meal6.classList = "meal meal6";
                const meal6p = document.createElement("p");
                meal6p.textContent = "Rice and Lentils";
            mealContainer6.appendChild(meal6);
            mealContainer6.appendChild(meal6p);
        mealsSection.appendChild(mealContainer6);

        const mealContainer7 = document.createElement("div");
            mealContainer7.id = "mealContainer";
                const meal7 = document.createElement("div");
                meal7.classList = "meal meal7";
                const meal7p = document.createElement("p");
                meal7p.textContent = "Pasta";
            mealContainer7.appendChild(meal7);
            mealContainer7.appendChild(meal7p);
        mealsSection.appendChild(mealContainer7);

        const mealContainer8 = document.createElement("div");
            mealContainer8.id = "mealContainer";
                const meal8 = document.createElement("div");
                meal8.classList = "meal meal8";
                const meal8p = document.createElement("p");
                meal8p.textContent = "Smoothies";
            mealContainer8.appendChild(meal8);
            mealContainer8.appendChild(meal8p);
        mealsSection.appendChild(mealContainer8);

    content.appendChild(mealsSection);
    
    return;
}





