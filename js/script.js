async function main(){
    const contenu = await getdata();
}

async function getdata() {
    const res = await fetch("./json/mangas-animes.json");
    const data = res.json;
}