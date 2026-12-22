async function main(){
    const contenu = await getdata_mangas();
    const contenuUl = document.querySelector("#mangas");

    for (const c of contenu) {
        contenuUl.innerHTML += `
    <article class="carte">
      <h2 class="nom-manga">${c.nom}</h3>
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
}

main();