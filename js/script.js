async function main(){
    const contenu = await getdata_mangas();
    const contenuUl = document.querySelector("#mangas");

    for (const c of contenu) {
        contenuUl.innerHTML += `<li>${c.nom}</li>`
        contenuUl.innerHTML += `<ul><li>Nombre de tomes possédés : ${c["nb-tomes-possedes"]}</li></ul>`
        contenuUl.innerHTML += `<ul><li>Nombre de tomes totaux  : ${c["nb-tomes-totaux"]}</li></ul>`
    }
}

async function getdata_mangas() {
    const res = await fetch("./json/mangas.json");
    const data = await res.json();

    return data;
}

main();