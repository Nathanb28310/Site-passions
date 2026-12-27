let contenu = [];
const animes_grid = document.querySelector("#animes");
const boite_dialog = document.querySelector("#dialog");
const btn_fermer_dialog = document.querySelector("#close-dialog");

async function main() {
    contenu = await getdata_mangas();
    const contenuDiv = document.querySelector("#animes");

    for (const [nom, valeur] of Object.entries(contenu)) {
        if ("pastille" in valeur) {
        contenuDiv.innerHTML += `
            <article class="carte ${valeur["pastille"][1]}">
            <h2 class="nom-animes">${nom}</h2>
            <img src="${valeur.img}" alt="photo de l'anime : ${nom}" width = "200px">
            <span class="pastille">${valeur["pastille"][0]}</span>
            <div class="avancement" role="progressbar" aria-valuenow=${valeur["nb-episode-regardes"]} aria-valuemin="0" aria-valuemax=${valeur["nb-episode-totaux"]}>
            <div class="avancement-barre" style="--actuel: ${valeur["nb-episode-regardes"]}; --total: ${valeur["nb-episode-totaux"]}"></div>
            <span class="avancement-texte">${valeur["nb-episode-regardes"]}/${valeur["nb-episode-totaux"]} épisode(s)</span></div>
            </article>`;  
        }
        else{
            contenuDiv.innerHTML += `
            <article class="carte">
            <h2 class="nom-animes">${nom}</h2>
            <img src="${valeur.img}" alt="photo du mangas : ${nom}" width = "200px">
            <div class="avancement" role="progressbar" aria-valuenow=${valeur["nb-episode-regardes"]} aria-valuemin="0" aria-valuemax=${valeur["nb-episode-totaux"]}>
            <div class="avancement-barre" style="--actuel: ${valeur["nb-episode-regardes"]}; --total: ${valeur["nb-episode-totaux"]}"></div>
            <span class="avancement-texte">${valeur["nb-episode-regardes"]}/${valeur["nb-episode-totaux"]} épisode(s)</span></div>
            </article>`;  
        }
        
    }
}

async function getdata_mangas() {
    const res = await fetch("./json/animes.json");
    const data = await res.json();

    return data;
};

animes_grid.addEventListener("click", (event) => {
    const carte = event.target.closest(".carte");
    if (!carte) return;

    console.log(contenu)
    const nom_animes = carte.querySelector("h2").textContent;


    boite_dialog.showModal();
    boite_dialog.querySelector("h2").textContent = nom_animes
    boite_dialog.querySelector("img").src = contenu[nom_animes]["img"]
    boite_dialog.querySelector("img").alt = "photo du mangas : " + nom_animes
    boite_dialog.querySelector("img").width = 150;
    boite_dialog.querySelector(".resume").textContent = contenu[nom_animes]["resume"];


});

btn_fermer_dialog.addEventListener("click", () => {
    boite_dialog.close();
});

main();