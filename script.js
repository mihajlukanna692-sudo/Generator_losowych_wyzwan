const wylosuj = document.getElementById("wylosuj");
const p = document.getElementById("wyzwanie");
const przyciski = document.querySelector(".przyciski"); 
const przyciskUkonczone = document.getElementById("ukonczone");
const pokazHistorie = document.getElementById("historia");
const listaHistorii = document.getElementById("listaHistorii");
const all = document.getElementById("all");
const wylosowaneCount = document.getElementById("wylosowaneCount");
const ukonczoneCount = document.getElementById("ukonczoneCount");

const wyzwania = [
  "Zrób 10 pompek",
  "Dzień bez telefonu",
  "Przeczytaj 100 stron książki",
  "Zrób śmieszną minę i zrób zdjęcie",
  "Pójdź na spacer",
  "Obejrzyj ulubiony film",
  "Narysuj coś",
  "Zrób 20 przysiadów",
  "Wypij 2 litry wody",
  "Zrób 5 minut rozciągania",
  "Posprzątaj biurko",
  "Napisz coś kreatywnego",
  "Zrób 30 sekund planku",
  "Naucz się 5 nowych słów",
  "Posłuchaj nowej muzyki",
  "Zrób coś dla kogoś",
  "Zrób 10 skoków",
  "Nie używaj social mediów przez 1h",
  "Zadzwoń do znajomego",
  "Zrób 5 przysiadów powoli"
];

// zapis do localStorage
localStorage.setItem("wyzwania", JSON.stringify(wyzwania));

wylosuj.addEventListener('click',()=>{

   
    const dane = JSON.parse(localStorage.getItem("wyzwania")) ;
    const index= Math.floor(Math.random() * dane.length);
    const  wylosowane = dane[index];
    p.textContent = wylosowane;

    

let historiaLosowania = JSON.parse(localStorage.getItem("historia")) || [];

historiaLosowania.push({
    tekst: wylosowane,
    status: "wylosowane"
});

localStorage.setItem("historia", JSON.stringify(historiaLosowania));

    


    p.style.textDecoration = "none";
    localStorage.setItem("wylosowane",wylosowane)
   
    przyciski.style.display = "block"
    aktualizujStatystyki();
});

przyciskUkonczone.addEventListener("click",()=>{

    const wylosowaneWyzwanie = p.textContent;

    let historiaLosowania = JSON.parse(localStorage.getItem("historia")) || [];

    historiaLosowania.push({
         tekst: wylosowaneWyzwanie,
         status: "ukończone"
        });

   localStorage.setItem("historia",JSON.stringify(historiaLosowania))

    p.style.textDecoration = "underline";
    p.style.textDecorationColor = "green";
    alert("Gratulacje! Wyzwanie wykonane")
    aktualizujStatystyki();
});

const wyczyscHistorie = document.getElementById("wyczyscHistorie");
// historia z biezacego dnia
pokazHistorie.addEventListener("click",()=>{
    if(listaHistorii.style.display === "none"){
      const historia = JSON.parse(localStorage.getItem("historia")) || [];

      listaHistorii.innerHTML = "";
      historia.forEach(element => {
         const li = document.createElement("li");
         const dataHistorii = new Date().toISOString().split("T")[0];
         li.textContent = `${element.tekst} - ${element.status} ✅ ${dataHistorii}`;
         listaHistorii.appendChild(li);
      });
       listaHistorii.style.display = "block";
       wyczyscHistorie.style.display = "block";

    } else{
        listaHistorii.style.display = "none";
        wyczyscHistorie.style.display = "none"
    }
});



wyczyscHistorie.addEventListener("click",()=>{
    localStorage.removeItem("historia");
    listaHistorii.innerHTML = ""; // czysci widok
    alert("Historia została wyczyszczona!");
})


// blokada losowania tego samego dnia
const today = new Date().toISOString().split("T")[0]; // wybiera tylko date
const lastDate = localStorage.getItem("data") // pobieranie zapisanej daty

// resetowanie danych
if(lastDate !== today){
    localStorage.clear();
    localStorage.setItem("data",today)
}

function aktualizujStatystyki() {
    const historia = JSON.parse(localStorage.getItem("historia")) || [];

    const wylosowane = historia.length;
    const ukonczone = historia.filter(el => el.status === "ukończone").length;

    all.textContent = wyzwania.length;
    wylosowaneCount.textContent = wylosowane;
    ukonczoneCount.textContent = ukonczone;
}
aktualizujStatystyki();