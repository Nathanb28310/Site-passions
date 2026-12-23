const mangas_grid = document.querySelector("#mangas");
const boite_dialog = document.querySelector("#dialog");
const btn_fermer_dialog = document.querySelector("#close-dialog");

async function main(){
    const contenu = await getdata_mangas();
    const contenuDiv = document.querySelector("#mangas");

    for (const c of contenu) {
        contenuDiv.innerHTML += `
    <article class="carte">
      <h2 class="nom-manga">${c.nom}</h3>
      <img src="${c.img}" alt="photo du mangas : ${c.nom}" width = "200px">
      <ul>
        <li>Nombre de tomes possédés : ${c["nb-tomes-possedes"]}</li>
        <li>Nombre de tomes totaux : ${c["nb-tomes-totaux"]}</li>
      </ul>
    </article>
`;
    }
}

async function getdata_mangas() {
    const res = await fetch("./json/mangas.json");
    const data = await res.json();

    return data;
};

mangas_grid.addEventListener("click", (event) => {
  const carte = event.target.closest(".carte");
  if (!carte) return; 

  const nom_manga = carte.querySelector("h2").textContent;
  boite_dialog.show();
  boite_dialog.querySelector("p").textContent = nom_manga
});

btn_fermer_dialog.addEventListener("click", () => {
    boite_dialog.close();
});

main();