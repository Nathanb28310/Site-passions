let contenu = [];
let nb_jeu = 0;
const games_grid = document.querySelector("#games");
const boite_dialog = document.querySelector("#dialog");
const btn_fermer_dialog = document.querySelector("#close-dialog");

async function main() {
    contenu = await getdata_games();
    const contenuDiv = document.querySelector("#games");

    for (const [nom, valeur] of Object.entries(contenu)) {
        if ("pastille" in valeur) {
        contenuDiv.innerHTML += `
            <article class="carte ${valeur["pastille"][1]}">
            <h2 class="nom-jeu">${nom}</h2>
            <h3>${valeur.Plateforme} • ${valeur.Status}</h3>
            <img src="${valeur.img}" alt="photo du jeu : ${nom}" width = "200px">
            <span class="pastille">${valeur["pastille"][0]}</span>
            <p>${valeur.Note}/5 ⭐</p>
            </article>`;  
        }
        if (valeur["Note"] == null) {
            contenuDiv.innerHTML += `
            <article class="carte">
            <h2 class="nom-jeu">${nom}</h2>
            <h3>${valeur.Plateforme} • ${valeur.Status}</h3>
            <img src="${valeur.img}" alt="photo du jeu : ${nom}" width = "200px">
            <p>Pas de note pour ce jeu</p>
            </article>`;  
        }
        else{
            contenuDiv.innerHTML += `
            <article class="carte">
            <h2 class="nom-jeu">${nom}</h2>
            <h3>${valeur.Plateforme} • ${valeur.Status}</h3>
            <img src="${valeur.img}" alt="photo du mangas : ${nom}" width = "200px">
            <p>${valeur.Note}/5 ⭐</p>
            </article>`;
        }
        nb_jeu += 1;
    }
    const chiffres = document.querySelector("#chiffres-collection");
    chiffres.textContent = `${nb_jeu} jeux`;

    statistiques();
}

async function getdata_games() {
    const res = await fetch("./json/games.json");
    const data = await res.json();

    return data;
};

games_grid.addEventListener("click", (event) => {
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

function statistiques(){
    let dico_plateforme = {}
    let dico_status = {}
    let dico_note = {}
    for (const [nom, valeur] of Object.entries(contenu)) {
            dico_plateforme[valeur.Plateforme] = (dico_plateforme[valeur.Plateforme]||0)+1;
            dico_status[valeur.Status] = (dico_status[valeur.Status]||0)+1;
            dico_note[valeur.Note] = (dico_note[valeur.Note]||0)+1;      
    }

    console.log(dico_plateforme, dico_status, dico_note);
    new Chart(
        document.getElementById("DiagrammePlateforme"),
        {
            type: 'doughnut',
            data: {
                labels: Object.keys(dico_plateforme),
                datasets:[{
                    data: Object.values(dico_plateforme),
                    backgroundColor : [
                    "#E60012", // 3DS
                    "#8B5CF6", // Meta Quest 2
                    "#22C55E", // Mobile
                    "#9CA3AF", // NES
                    "#991B1B", // Nintendo 3DS
                    "#FF4554", // Nintendo Switch
                    "#F97316", // Nintendo Switch 2
                    "#007BFF", // PC
                    "#6D28D9", // PS3
                    "#003791", // PS4
                    "#38BDF8", // PS5
                    "#D1D5DB", // Wii
                    "#00A7E7"  // Wii U
                ]
            }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Diagramme des différentes plateformes'
                }
                }
            },
        },
    );

    new Chart(
        document.getElementById("DiagrammeStatus"),
        {
            type: 'doughnut',
            data: {
                labels: Object.keys(dico_status),
                datasets:[{
                    data: Object.values(dico_status),
                    backgroundColor : [
                    "#22C55E", // Terminé
                    "#007BFF", // En cours
                    "#E60012", // Abandonné
                    "#9CA3AF", // En Pause
                ]
            }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Diagramme des différents status'
                }
                }
            },
        },
    );
}

main();