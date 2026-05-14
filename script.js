const id_c = document.getElementById("id_contact");
const prenom = document.getElementById("prenom");
const nom = document.querySelector("#nom");
const telephone = document.getElementById("telephone");
const btnadd = document.getElementById("btn-ajout");
const btnprecedent = document.getElementById("btn-precedent");
const btnsuivant = document.getElementById("btn-suivant");
const list = document.getElementById("list-contact");
let tabContact = [];

telephone.addEventListener("keyup", () => {
    if (isNaN(telephone.value) == false && telephone.value.length == 9) {
        telephone.style.borderColor = "green";
    } else {
         document.getElementById("btn-precedent").disabled = (isNaN(telephone.value) == false && telephone.value.length == 9);
        telephone.style.borderColor = "red";

    }
})
prenom.onblur = function () {
    if (isNaN(prenom.value) == true) {
        prenom.style.borderColor = "green";
    } else {
        prenom.style.borderColor = "red";

    }
}
nom.onblur = function () {
    if (isNaN(nom.value) == true) {
        nom.style.borderColor = "green";
    } else {
        nom.style.borderColor = "red";

    }
}

function supprimer(position) {
    if (confirm("Voulez-vous supprimer ce contact ?")) {
        tabContact.splice(position, 1);
        console.log(tabContact);
        listerContact();
    }
}
function modifier(position) {
    prenom.value = tabContact[position].prenom;
    nom.value = tabContact[position].nom;
    telephone.value = tabContact[position].tel;
    btnadd.innerText = "Mettre à jour";
    btnadd.classList.remove("btn-success");
    btnadd.classList.add("btn-warning");
    id_c.value = position;
}
function listerContact() {
    list.innerHTML = "";
    tabContact.forEach((element, index) => {
        list.innerHTML += `
                 <tr>
                 <td>${index + 1}</td>
                <td>${element.prenom}</td>
                <td>${element.nom}</td>
                <td>${element.tel}</td>
                <td>
                <button class="btn btn-sm btn-outline-warning" onclick="modifier('${index}')">✏️</button>
                <button class="btn btn-sm btn-outline-danger" onclick="supprimer('${index}')">❌</button>
                </td>
                </tr>
            `;
    });
}
btnadd.onclick = function () {
    if (prenom.value.trim() == "" || nom.value.trim() == "" || telephone.value.trim() == "") {
        alert("Tous les champs sont obligatoires")
    } else {
        let ct = {
            prenom: prenom.value.trim(),
            nom: nom.value.trim(),
            tel: telephone.value.trim()
        };
        if (id_c.value == "") {
            tabContact.push(ct);
        } else {
            tabContact[id_c.value] = ct;
            id_c.value = "";
            btnadd.innerText = "Ajouter";
            btnadd.classList.remove("btn-warning");
            btnadd.classList.add("btn-success");
        }
        listerContact();
        prenom.value = "";
        nom.value = "";
        telephone.value = "";
    }

}

const search = document.getElementById("search");

search.addEventListener("input", function () {
    const valeur = search.value.toLowerCase();
    list.innerHTML = "";

    tabContact.forEach((element, index) => {
        if (
            element.prenom.toLowerCase().includes(valeur) ||
            element.nom.toLowerCase().includes(valeur) ||
            element.tel.includes(valeur)
        ) {
            list.innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${element.prenom}</td>
                    <td>${element.nom}</td>
                    <td>${element.tel}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-warning"
                            onclick="modifier(${index})">✏️</button>
                        <button class="btn btn-sm btn-outline-danger"
                            onclick="supprimer(${index})">❌</button>
                    </td>
                </tr>
            `;
        }
    });
});


let pageActuelle = 1;
const contactsParPage = 5;


function listerContact() {
    list.innerHTML = "";

    const debut = (pageActuelle - 1) * contactsParPage;
    const fin = debut + contactsParPage;
    const contactsPage = tabContact.slice(debut, fin);

    contactsPage.forEach((element, index) => {
        list.innerHTML += `
            <tr>
                <td>${debut + index + 1}</td>
                <td>${element.prenom}</td>
                <td>${element.nom}</td>
                <td>${element.tel}</td>
                <td>
                    <button class="btn btn-sm btn-outline-warning"
                        onclick="modifier(${debut + index})">✏️</button>
                    <button class="btn btn-sm btn-outline-danger"
                        onclick="supprimer(${debut + index})">❌</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("btn-precedent").disabled = (pageActuelle === 1);
    document.getElementById("btn-suivant").disabled =
        (pageActuelle * contactsParPage >= tabContact.length);


    const totalPages = Math.ceil(tabContact.length / contactsParPage) || 1;

    document.getElementById("num-page").innerText =
        `Page ${pageActuelle} / ${totalPages}`;

    document.getElementById("btn-precedent").disabled =
        (pageActuelle === 1);

    document.getElementById("btn-suivant").disabled =
        (pageActuelle === totalPages);
}

btnprecedent.onclick = function precedent() {
    if (pageActuelle > 1) {
        pageActuelle--;
        listerContact();
    }
}

btnsuivant.onclick = function suivant() {
    if (pageActuelle * contactsParPage < tabContact.length) {
        pageActuelle++;
        listerContact();
    }
}