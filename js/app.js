async function loadComponent(id, path) {

    const element = document.getElementById(id);

    const response = await fetch(path);

    element.innerHTML = await response.text();

}

async function init() {

    await loadComponent("header", "./components/header/header.html");
    await loadComponent("hero", "./components/hero/hero.html");
    await loadComponent("news-section", "./components/news-section/news-section.html");
    await loadComponent("footer", "./components/footer/footer.html");

    document.dispatchEvent(new Event("componentsLoaded"));

}

init();