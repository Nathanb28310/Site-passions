async function main(){
    const contenu = await getdata();
    const contenuUl = document.querySelector("#mangas-animes");

    for (const c of contenu) {
        contenuUl.innerHTML += `<li>${c.nom}</li>`
    }
}

async function getdata() {
    const res = await fetch("./json/mangas.json");
    const data = await res.json();

    return data;
}

main();