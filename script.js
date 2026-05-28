function uzmi(naziv, fallback) {
    let vrijednost = localStorage.getItem(naziv);

    if (vrijednost === null) {
        return fallback;
    }

    try {
        return JSON.parse(vrijednost);
    } catch{
        return fallback;
    }
}
function spremi(naziv, vrijednost){
    localStorage.setItem(naziv, JSON.stringify(vrijednost));
}

function danasnjiDatum(){
    return new Date().toLocaleDateString("hr-HR");
}

function escapeHTML(tekst) {
    if (!tekst) {
        return "";
    }

    tekst=String(tekst);

    tekst=tekst.replace("&", "&amp;");
    tekst=tekst.replace("<", "&lt;");
    tekst=tekst.replace(">", "&gt;");
    tekst=tekst.replace("'", "&#039;");
    tekst=tekst.replace('"', "&quot;");

    return tekst;
}
var pocetniPodaci={
    putovanja:[
        {naziv:"Ljeto u Italiji",datum:"2026-07-15",lokacija:"Rim",drzava:"Italija",opis:"Razgledavanje Koloseuma, Vatikana i večernja šetnja uz fontane.",slike:[]},
        {naziv:"Vikend u Parizu",datum:"2026-04-10",lokacija:"Pariz",drzava:"Francuska",opis:"Eiffelov toranj, Louvre, Montmartre i francuski doručak.",slike:[]},
        {naziv:"More u Rovinju",datum:"2026-08-20",lokacija:"Rovinj",drzava:"Hrvatska",opis:"Kupanje, zalazak sunca i obilazak starog grada.",slike:[]}
    ],
    destinacije:[
        {naziv:"Koloseum",drzava:"Italija",opis:"Poznata rimska arena i jedna od glavnih znamenitosti Rima."},
        {naziv:"Eiffelov toranj",drzava:"Francuska",opis:"Simbol Pariza s prekrasnim pogledom na grad."},
        {naziv:"Crkva sv. Eufemije",drzava:"Hrvatska",opis:"Prepoznatljiva crkva iznad starog grada Rovinja."}
    ],
    biljeske:[
        {tekst:"Provjeriti vrijedi li putovnica prije polaska.",vrijeme:"01.05.2026."},
        {tekst:"Rezervirati smještaj blizu centra grada.",vrijeme:"02.05.2026."},
        {tekst:"Ponijeti punjač, kremu za sunčanje i malu prvu pomoć.",vrijeme:"03.05.2026."}
    ],
    troskovi:[
        {naziv:"Hotel",iznos:240,kategorija:"Smještaj"},
        {naziv:"Vlak",iznos:65,kategorija:"Prijevoz"},
        {naziv:"Ulaznice za muzej",iznos:32,kategorija:"Kultura"},
        {naziv:"Večera",iznos:45,kategorija:"Hrana"}
    ],
    planAktivnosti:[
        {naziv:"Dolazak i prijava u hotel",dan:"Ponedjeljak",pocetak:"14:00",trajanje:60,kategorija:"Ostalo",prioritet:"Srednje",opis:"Smještaj u hotel i kratki odmor."},
        {naziv:"Razgledavanje centra",dan:"Utorak",pocetak:"10:00",trajanje:180,kategorija:"Šetnja",prioritet:"Visok",opis:"Glavni trgovi, stare ulice i fotografiranje."},
        {naziv:"Muzej i ručak",dan:"Srijeda",pocetak:"11:30",trajanje:150,kategorija:"Kultura",prioritet:"Srednje",opis:"Obilazak muzeja i ručak u blizini."}
    ]
};

function postaviPocetnePodatke(){
    var kljucevi = Object.keys(pocetniPodaci);
    for(var i=0; i<kljucevi.length; i++){
        if(!localStorage.getItem(kljucevi[i])) spremi(kljucevi[i], pocetniPodaci[kljucevi[i]]);
    }
    if(!localStorage.getItem("putovanje")) spremi("putovanje", pocetniPodaci.putovanja[0]);
}

postaviPocetnePodatke();

var putovanjaLista=uzmi("putovanja", []);
var putovanje=uzmi("putovanje", putovanjaLista[0] || {});
var destinacije=uzmi("destinacije", []);
var biljeske=uzmi("biljeske", []);
var troskovi=uzmi("troskovi", []);
var planAktivnosti=uzmi("planAktivnosti", []);

function osvjeziSve(){
    putovanjaLista=uzmi("putovanja", []);
    putovanje=uzmi("putovanje", putovanjaLista[0] || {});
    destinacije=uzmi("destinacije", []);
    biljeske=uzmi("biljeske", []);
    troskovi=uzmi("troskovi", []);
    planAktivnosti=uzmi("planAktivnosti", []);

    osvjeziPregled();
    prikaziDetaljePutovanja();
    prikaziPocetnuKartu();
    prikaziPutovanja();
    prikaziGaleriju();
    prikaziDestinacije();
    prikaziBiljeske();
    prikaziTroskove();
    prikaziPlan();
}

function osvjeziPregled() {

    let elPut=document.getElementById("broj-putovanja");
    if(elPut){
        elPut.textContent=putovanjaLista.length;
    }

    let ukupno=0;

    for(let i=0;i<troskovi.length;i++){
        ukupno=ukupno+Number(troskovi[i].iznos||0);
    }

    let elTros=document.getElementById("broj-troskova");
    if(elTros){
        elTros.textContent=ukupno.toFixed(2)+" €";
    }

    let danas=new Date().toLocaleDateString("hr-HR",{weekday:"long"});
    danas=danas.charAt(0).toUpperCase()+danas.slice(1);

    let broj=0;

    for(let j=0;j<planAktivnosti.length;j++){
        if(planAktivnosti[j].dan===danas){
            broj=broj+1;
        }
    }

    let elAkt=document.getElementById("broj-aktivnosti");
    if(elAkt){
        elAkt.textContent=broj;
    }
}
function prikaziDetaljePutovanja(){
    if(!document.getElementById("prikaz-naziv"))return;

    document.getElementById("prikaz-naziv").textContent=putovanje.naziv||"—";
    document.getElementById("prikaz-datum").textContent=putovanje.datum||"—";
    document.getElementById("prikaz-lokacija").textContent=putovanje.lokacija||"—";
    document.getElementById("prikaz-drzava").textContent=putovanje.drzava||"—";

    var opis=document.getElementById("prikaz-opis");
    if(opis){
        opis.textContent=putovanje.opis||"—";
    }
}

function prikaziPocetnuKartu(){
    let iframe=document.getElementById("pocetna-karta");
    if(!iframe)return;

    let lok=encodeURIComponent(((putovanje.lokacija||"")+" "+(putovanje.drzava||"")).trim()||"Europe");

    iframe.src="https://www.google.com/maps?q="+lok+"&output=embed";
}
function prikaziPutovanja(){
    let lista=document.getElementById("lista-putovanja");
    if(!lista) return;
    lista.innerHTML= "";

    for(var i=0; i<putovanjaLista.length; i++){
        (function(p, idx){
            var div = document.createElement("div");
            div.className = "kartica";
           var naslov=document.createElement("h3");
naslov.textContent=p.naziv;

var lokacija=document.createElement("p");
lokacija.innerHTML="<strong>"+escapeHTML(p.lokacija)+", "+escapeHTML(p.drzava)+"</strong>";

var datum=document.createElement("p");
datum.textContent=p.datum||"Datum nije upisan";

var opis=document.createElement("p");
opis.textContent=p.opis||"";

var btnOdaberi=document.createElement("button");
btnOdaberi.textContent="Odaberi";
btnOdaberi.className="odaberi";

var btnObrisi=document.createElement("button");
btnObrisi.textContent="Obriši";
btnObrisi.className="obrisi";

div.appendChild(naslov);
div.appendChild(lokacija);
div.appendChild(datum);
div.appendChild(opis);
div.appendChild(btnOdaberi);
div.appendChild(btnObrisi);

            div.querySelector(".odaberi").addEventListener("click", function(){
                spremi("putovanje", p);
                napuniFormuPutovanja(p);
                osvjeziSve();
            });

            div.querySelector(".obrisi").addEventListener("click", function(){
                if(!confirm("Obrisati ovo putovanje?")) return;
                putovanjaLista.splice(idx, 1);
                spremi("putovanja", putovanjaLista);
                spremi("putovanje", putovanjaLista[0] || {});
                osvjeziSve();
            });

            lista.appendChild(div);
        })(putovanjaLista[i], i);
    }
}

function napuniFormuPutovanja(p){
    let polja = {
        "put-naziv":p.naziv    || "",
        "put-datum":p.datum    || "",
        "put-lokacija":p.lokacija || "",
        "put-drzava":p.drzava   || "",
        "put-opis":p.opis     || ""
    };
    let ids = Object.keys(polja);
    for(let i=0; i<ids.length; i++){
        let el = document.getElementById(ids[i]);
        if(el) el.value = polja[ids[i]];
    }
}

function initPutovanja(){
    napuniFormuPutovanja(putovanje);

    let brzo=document.getElementById("gumb-dodaj-putovanje");
    if(brzo){
        brzo.addEventListener("click", function(){
            let naziv = document.getElementById("unos-putovanja").value.trim();
            if(!naziv) return alert("Upiši naziv putovanja.");
            let novo = {naziv:naziv, datum:"", lokacija:"", drzava:"", opis:"", slike:[]};
            putovanjaLista.push(novo);
            spremi("putovanja", putovanjaLista);
            spremi("putovanje", novo);
            document.getElementById("unos-putovanja").value = "";
            napuniFormuPutovanja(novo);
            osvjeziSve();
        });
    }

    let spremiGumb = document.getElementById("gumb-spremi-putovanje");
    if(spremiGumb){
        spremiGumb.addEventListener("click", function(){
            let novo = {
                naziv:    document.getElementById("put-naziv").value.trim(),
                datum:    document.getElementById("put-datum").value,
                lokacija: document.getElementById("put-lokacija").value.trim(),
                drzava:   document.getElementById("put-drzava").value.trim(),
                opis:     document.getElementById("put-opis").value.trim(),
                slike:    putovanje.slike || []
            };
            if(!novo.naziv) return alert("Naziv putovanja je obavezan.");
            let indeks = -1;
            for(let i=0; i<putovanjaLista.length; i++){
                if(putovanjaLista[i].naziv === putovanje.naziv && putovanjaLista[i].datum === putovanje.datum){
                    indeks = i; break;
                }
            }
            if(indeks >= 0) putovanjaLista[indeks] = novo;
            else putovanjaLista.push(novo);
            spremi("putovanja", putovanjaLista);
            spremi("putovanje", novo);
            osvjeziSve();
            alert("Putovanje je spremljeno.");
        });
    }

    let upload = document.getElementById("put-upload-slika");
    if(upload){
        upload.addEventListener("change", function(){
            var file = upload.files[0];
            if(!file) return;
            var reader = new FileReader();
            reader.onload = function(e){
                putovanje.slike = putovanje.slike || [];
                putovanje.slike.push(e.target.result);
                spremi("putovanje", putovanje);
                for(let i=0; i<putovanjaLista.length; i++){
                    if(putovanjaLista[i].naziv === putovanje.naziv && putovanjaLista[i].datum === putovanje.datum){
                        putovanjaLista[i] = putovanje;
                        spremi("putovanja", putovanjaLista);
                        break;
                    }
                }
                prikaziGaleriju();
            };
            reader.readAsDataURL(file);
        });
    }
}

function prikaziGaleriju(){
    let galerija=document.getElementById("put-galerija");
    if(!galerija) return;
    galerija.innerHTML = "";
    let slike=putovanje.slike || [];
    for(let i=0; i<slike.length; i++){
        (function(slika, idx){
            let okvir = document.createElement("div");
            okvir.className = "okvir-slika";
            okvir.innerHTML = "<img src='" + slika + "' alt='Slika putovanja'><button>×</button>";
            okvir.querySelector("button").addEventListener("click", function(){
                putovanje.slike.splice(idx, 1);
                spremi("putovanje", putovanje);
                for(var j=0; j<putovanjaLista.length; j++){
                    if(putovanjaLista[j].naziv === putovanje.naziv && putovanjaLista[j].datum === putovanje.datum){
                        putovanjaLista[j] = putovanje;
                        spremi("putovanja", putovanjaLista);
                        break;
                    }
                }
                prikaziGaleriju();
            });
            galerija.appendChild(okvir);
        })(slike[i], i);
    }
}

function prikaziDestinacije(){
    let lista = document.getElementById("lista-destinacija");
    if(!lista) return;
    lista.innerHTML = "";

    for(let i=0; i<destinacije.length; i++){
        (function(d, idx){
            let div=document.createElement("div");
            div.className = "kartica";
            div.innerHTML =
                "<h3>" + escapeHTML(d.naziv) + "</h3>" +
                "<p><strong>" + escapeHTML(d.drzava) + "</strong></p>" +
                "<p>" + escapeHTML(d.opis) + "</p>" +
                "<button>Obriši</button>";
            div.querySelector("button").addEventListener("click", function(){
                destinacije.splice(idx, 1);
                spremi("destinacije", destinacije);
                prikaziDestinacije();
            });
            lista.appendChild(div);
        })(destinacije[i], i);
    }
}

function initDestinacije(){
    var gumb = document.getElementById("gumb-dodaj-destinaciju");
    if(!gumb) return;
    gumb.addEventListener("click", function(){
        let n= document.getElementById("dest-naziv").value.trim();
        let d= document.getElementById("dest-drzava").value.trim();
        let o= document.getElementById("dest-opis").value.trim();
        if(!n || !d) return alert("Upiši naziv i državu.");
        destinacije.push({naziv:n, drzava:d, opis:o});
        spremi("destinacije", destinacije);
        document.getElementById("dest-naziv").value  = "";
        document.getElementById("dest-drzava").value = "";
        document.getElementById("dest-opis").value   = "";
        prikaziDestinacije();
    });
}

function prikaziBiljeske(){
    let lista=document.getElementById("lista-biljeski");
    if(!lista) return;
    lista.innerHTML = "";

    for(let i=0; i<biljeske.length; i++){
        (function(b, idx){
            let li=document.createElement("li");
            li.className= "kartica";
            li.innerHTML =
                "<p>" + escapeHTML(b.tekst) + "</p>" +
                "<small>" + escapeHTML(b.vrijeme) + "</small><br>" +
                "<button>Obriši</button>";
            li.querySelector("button").addEventListener("click", function(){
                biljeske.splice(idx, 1);
                spremi("biljeske", biljeske);
                prikaziBiljeske();
            });
            lista.appendChild(li);
        })(biljeske[i], i);
    }
}

function initBiljeske(){
    let gumb=document.getElementById("gumb-dodaj-biljesku");
    if(!gumb) return;
    gumb.addEventListener("click", function(){
        var tekst = document.getElementById("biljeska-unos").value.trim();
        if(!tekst) return alert("Upiši bilješku.");
        biljeske.unshift({tekst:tekst, vrijeme:danasnjiDatum()});
        spremi("biljeske", biljeske);
        document.getElementById("biljeska-unos").value = "";
        prikaziBiljeske();
    });
}

function prikaziTroskove(){
    let lista=document.getElementById("lista-troskova");
    let ukupnoEl=document.getElementById("troskovi-ukupno");
    if(!lista && !ukupnoEl) return;

    let ukupno = 0;
    for(let i=0; i<troskovi.length; i++) ukupno += Number(troskovi[i].iznos || 0);
    if(ukupnoEl) ukupnoEl.textContent = ukupno.toFixed(2);
    if(!lista) return;

    lista.innerHTML = "";
    for(let j=0; j<troskovi.length; j++){
        (function(t, idx){
            let div=document.createElement("div");
            div.className = "kartica";
            div.innerHTML =
                "<h3>" + escapeHTML(t.naziv || t.opis) + "</h3>" +
                "<p><strong>" + Number(t.iznos || 0).toFixed(2) + " €</strong></p>" +
                "<p>" + escapeHTML(t.kategorija || "Ostalo") + "</p>" +
                "<button>Obriši</button>";
            div.querySelector("button").addEventListener("click", function(){
                troskovi.splice(idx, 1);
                spremi("troskovi", troskovi);
                prikaziTroskove();
                osvjeziPregled();
            });
            lista.appendChild(div);
        })(troskovi[j], j);
    }
}

function initTroskovi(){
    let gumb=document.getElementById("gumb-dodaj-trosak");
    if(!gumb) return;
    gumb.addEventListener("click", function(){
        let naziv=document.getElementById("trosak-naziv").value.trim();
        let iznos=Number(document.getElementById("trosak-iznos").value);
        let kategorija= document.getElementById("trosak-kategorija").value;
        if(!naziv || !iznos) return alert("Upiši naziv i iznos troška.");
        troskovi.push({naziv:naziv, iznos:iznos, kategorija:kategorija});
        spremi("troskovi", troskovi);
        document.getElementById("trosak-naziv").value = "";
        document.getElementById("trosak-iznos").value = "";
        prikaziTroskove();
        osvjeziPregled();
    });
}

function prikaziPlan(){
    let lista = document.getElementById("plan-lista");
    if(!lista) return;
    lista.innerHTML = "";

    for(let i=0; i<planAktivnosti.length; i++){
        (function(a, idx){
            let div = document.createElement("div");
            div.className = "kartica";
            div.innerHTML =
                "<h3>" + escapeHTML(a.naziv || a.aktivnost) + "</h3>" +
                "<p><strong>" + escapeHTML(a.dan || "") + "</strong> " + escapeHTML(a.pocetak || "") + "</p>" +
                "<p>" + escapeHTML(a.kategorija || "Ostalo") + " • " + escapeHTML(a.prioritet || "Srednje") + "</p>" +
                "<p>Trajanje: " + escapeHTML(a.trajanje || "-") + " min</p>" +
                "<p>" + escapeHTML(a.opis || "") + "</p>" +
                "<button>Obriši</button>";
            div.querySelector("button").addEventListener("click", function(){
                planAktivnosti.splice(idx, 1);
                spremi("planAktivnosti", planAktivnosti);
                prikaziPlan();
                osvjeziPregled();
            });
            lista.appendChild(div);
        })(planAktivnosti[i], i);
    }
}

function initPlan(){
    let gumb=document.getElementById("plan-gumb-dodaj");
    if(!gumb) return;
    gumb.addEventListener("click", function(){
        let naziv=document.getElementById("plan-naziv").value.trim();
        let dan=document.getElementById("plan-dan").value;
        let pocetak=document.getElementById("plan-pocetak").value;
        let trajanje=Number(document.getElementById("plan-trajanje").value);
        let kategorija=document.getElementById("plan-kategorija").value;
        let prioritet=document.getElementById("plan-prioritet").value;
        let opis=document.getElementById("plan-opis").value.trim();
        if(!naziv) return alert("Upiši naziv aktivnosti.");
        planAktivnosti.push({naziv:naziv, dan:dan, pocetak:pocetak, trajanje:trajanje, kategorija:kategorija, prioritet:prioritet, opis:opis});
        spremi("planAktivnosti", planAktivnosti);
        document.getElementById("plan-naziv").value="";
        document.getElementById("plan-pocetak").value="";
        document.getElementById("plan-trajanje").value="";
        document.getElementById("plan-opis").value="";
        prikaziPlan();
        osvjeziPregled();
    });
}

function initPostavke(){
    var reset=document.getElementById("gumb-reset");
    if(!reset) return;
    reset.addEventListener("click", function(){
        if(!confirm("Jesi li sigurna da želiš resetirati sve podatke?")) return;
        var kljucevi = ["putovanja","putovanje","destinacije","biljeske","troskovi","planAktivnosti"];
        for(var i=0; i<kljucevi.length; i++) localStorage.removeItem(kljucevi[i]);
        postaviPocetnePodatke();
        alert("Podaci su resetirani na početne primjere.");
        location.reload();
    });
}

document.addEventListener("DOMContentLoaded", function(){
    osvjeziSve();
    initPutovanja();
    initDestinacije();
    initBiljeske();
    initTroskovi();
    initPlan();
    initPostavke();
});