async function loadComponent(id, file) {

    const response = await fetch(file);

    const html = await response.text();

    document.getElementById(id).innerHTML = html;
}

loadComponent("nav", "/dashborad/components/navbar.html");
loadComponent("slidebar","/dashborad/components/slidebar.html")
loadComponent("maincontainder","/dashborad/components/maincontainer.html")