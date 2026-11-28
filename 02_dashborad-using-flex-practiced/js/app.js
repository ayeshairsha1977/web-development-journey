async function loadComponent(id, file) {

    const response = await fetch(file);

    const html = await response.text();

    document.getElementById(id).innerHTML = html;
}

loadComponent("nav", "./components/navbar.html");
loadComponent("slidebar","./components/slidebar.html")
loadComponent("maincontainder","./components/maincontainer.html")