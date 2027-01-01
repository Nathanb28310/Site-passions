let contenu = [];
let nb_tomes = 0;
let nb_tomes_totaux = 0;
let nb_tomes_manquant = 0;
let nb_series = 0;
const mangas_grid = document.querySelector("#mangas");
const boite_dialog = document.querySelector("#dialog");
const btn_fermer_dialog = document.querySelector("#close-dialog");

async function main() {
    contenu = await getdata_mangas();
    const contenuDiv = document.querySelector("#mangas");

    for (const [nom, valeur] of Object.entries(contenu)) {
        if ("pastille" in valeur) {
            contenuDiv.innerHTML += `
            <article class="carte ${valeur["pastille"][1]}">
            <h2 class="nom-manga">${nom}</h2>
            <h3>${valeur.lecture} • ${valeur.status}</h3>
            <img src="${valeur.img}" alt="photo du mangas : ${nom}" width = "200px">
            <span class="pastille">${valeur["pastille"][0]}</span>
            <div class="avancement" role="progressbar" aria-valuenow=${valeur["nb-tomes-possedes"]} aria-valuemin="0" aria-valuemax=${valeur["nb-tomes-totaux"]}>
            <div class="avancement-barre" style="--actuel: ${valeur["nb-tomes-possedes"]}; --total: ${valeur["nb-tomes-totaux"]}"></div>
            <span class="avancement-texte">${valeur["nb-tomes-possedes"]}/${valeur["nb-tomes-totaux"]} tome(s)</span></div>
            </article>`;
        }
        else {
            contenuDiv.innerHTML += `
            <article class="carte">
            <h2 class="nom-manga">${nom}</h2>
            <h3>${valeur.lecture} • ${valeur.status}</h3>
            <img src="${valeur.img}" alt="photo du mangas : ${nom}" width = "200px">
            <div class="avancement" role="progressbar" aria-valuenow=${valeur["nb-tomes-possedes"]} aria-valuemin="0" aria-valuemax=${valeur["nb-tomes-totaux"]}>
            <div class="avancement-barre" style="--actuel: ${valeur["nb-tomes-possedes"]}; --total: ${valeur["nb-tomes-totaux"]}"></div>
            <span class="avancement-texte">${valeur["nb-tomes-possedes"]}/${valeur["nb-tomes-totaux"]} tome(s)</span></div>
            </article>`;
        }
        nb_series += 1;
        nb_tomes += valeur["nb-tomes-possedes"];
        nb_tomes_totaux += valeur["nb-tomes-totaux"];
    }
    nb_tomes_manquant = nb_tomes_totaux - nb_tomes;
    const chiffres = document.querySelector("#chiffres-collection");
    chiffres.textContent = `${nb_series} séries • ${nb_tomes} tomes • ${nb_tomes_manquant} tomes manquants`;
    statistiques();
}

async function getdata_mangas() {
    const res = await fetch("./json/mangas.json");
    const data = await res.json();

    return data;
};

mangas_grid.addEventListener("click", (event) => {
    const carte = event.target.closest(".carte");
    if (!carte) return;

    console.log(contenu)
    const nom_manga = carte.querySelector("h2").textContent;


    boite_dialog.showModal();
    boite_dialog.querySelector("h2").textContent = nom_manga
    boite_dialog.querySelector("img").src = contenu[nom_manga]["img"]
    boite_dialog.querySelector("img").alt = "photo du mangas : " + nom_manga
    boite_dialog.querySelector("img").width = 150;
    boite_dialog.querySelector(".resume").textContent = contenu[nom_manga]["resume"];


});

btn_fermer_dialog.addEventListener("click", () => {
    boite_dialog.close();
});

function statistiques() {
    let dico_edition_serie = {}
    let dico_edition_tome = {}
    for (const [nom, valeur] of Object.entries(contenu)) {
        dico_edition_serie[valeur.maison_edition] = (dico_edition_serie[valeur.maison_edition] || 0) + 1;
        dico_edition_tome[valeur.maison_edition] = (dico_edition_tome[valeur.maison_edition] || 0) + valeur["nb-tomes-possedes"];
    }

    new Chart(
        document.getElementById("DiagrammeEdition"),
        {
            type: 'bar',
            data: {
                labels: Object.keys(dico_edition_serie),
                datasets: [{
                    label: "Nombre de série",
                    data: Object.values(dico_edition_serie),
                    backgroundColor: [
                        "#007BFF"
                    ],
                    borderRadius: 6,
                    yAxisID: 'ySerie'
                },
                {
                    label: "Nombre de mangas",
                    data: Object.values(dico_edition_tome),
                    backgroundColor: [
                        "#E60012"
                    ],
                    borderRadius: 6,
                    yAxisID: 'yTome'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels:{color:"#ffffff"},
                        position: 'top',
                    },
                    title: {
                        color: '#ffffff',
                        display: true,
                        text: 'Diagramme des différentes maisons d\'éditions'
                    }
                },
                scales: {
                    x:{ticks: {color : '#FFFFFF'}},
                    ySerie: {
                        type: 'linear',
                        position: 'left',
                        min: 0,
                        suggestedMax: 10,
                        ticks: {
                            stepSize: 1, // Un trait par série (0, 1, 2... 10)
                            color: '#007BFF'
                        },
                        title: {
                            display: true,
                            text: 'Nombre de séries',
                            color: '#007BFF'
                        }
                    },
                    // Axe de droite : pour les tomes (1 à 200)
                    yTome: {
                        type: 'linear',
                        position: 'right',
                        min: 0,
                        max: 200,
                        ticks: {
                            stepSize: 20, // Un trait tous les 20 tomes
                            color: '#E60012'
                        },
                        title: {
                            display: true,
                            text: 'Nombre de tomes',
                            color: '#E60012'
                        }
                    }
                },
            },
        }
    );


}
main();