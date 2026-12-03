const cards = document.querySelector("#cards");
const gridBtn = document.querySelector("#grid-view");
const listBtn = document.querySelector("#list-view");
const cardContainer = document.querySelector(".cards");


async function displayBusinessnes() {
    const response = await fetch("./data/courts.json");
    const data = await response.json();
    buildDirectory(data);
}


displayBusinessnes();

const buildDirectory = (data) => {

    data.forEach((chunk) => {
        let card = document.createElement('div');
        let cardInfo = document.createElement('div');
        let courtName = document.createElement('h3');
        let courtLogo = document.createElement('img');
        let address = document.createElement('p');
        let contactInfo = document.createElement('p');
        let courtUrl = document.createElement('p');
        let contactField = document.createElement('span');
        let addressField = document.createElement('span');
        let phoneField = document.createElement('span');
        let urlField = document.createElement('span');


        //Fill-out info from data chunk
        courtName.textContent = chunk.name;
        contactInfo.textContent = chunk.contact_info;
        address.textContent = chunk.address;
        courtUrl.textContent = chunk.website;

        //creating fields
        contactField.innerHTML = `<strong>Contact:</strong>`;
        addressField.innerHTML = `<strong>Address:</strong>`;
        addressField.appendChild(address);
        contactField.appendChild(contactInfo);
        urlField.innerHTML = `<strong>URL:</strong>`;
        urlField.appendChild(courtUrl);

        //Fill-out logo
        courtLogo.setAttribute('src', chunk.image);
        courtLogo.setAttribute('loading', 'lazy');
        courtLogo.setAttribute('alt', `${chunk.businessname} logo`);
        contactInfo.setAttribute('width', '200');
        contactInfo.setAttribute('height', '200');

        //Adding IDs
        card.setAttribute('class', 'card');
        cardInfo.setAttribute('class', 'cardInfo');

        //Adding Classes
        card.classList.add('grid');
        cardInfo.classList.add('grid');

        //Append Elements
        card.appendChild(courtName);
        card.appendChild(cardInfo);

        cardInfo.appendChild(courtLogo);
        cardInfo.appendChild(contactField);
        cardInfo.appendChild(addressField);
        cardInfo.appendChild(urlField);

        cards.appendChild(card);

    })
};

gridBtn.addEventListener('click', function () {
    const allCards = document.querySelectorAll(".card");
    const allCardInfo = document.querySelectorAll(".cardInfo");

    allCards.forEach(function (card) {
        if (card.classList.toggle('list')) {
            card.classList.remove('list');
            card.classList.add('grid');
        } else {
            card.classList.add('grid');
        }

    });

    allCardInfo.forEach(function (card) {
        if (card.classList.toggle('list')) {
            card.classList.remove('list');
            card.classList.add('grid');
        } else {
            card.classList.add('grid');
        }

    });

    if (cardContainer.classList.toggle('list')) {
        cardContainer.classList.remove('list');
        cardContainer.classList.add('grid');
    } else {
        cardContainer.classList.add('grid');
    }

})

listBtn.addEventListener('click', function () {
    const allCards = document.querySelectorAll(".card");
    const allCardInfo = document.querySelectorAll(".cardInfo");
    allCards.forEach(function (card) {
        if (card.classList.toggle('grid')) {
            card.classList.remove('grid');
            card.classList.add('list');
        } else {
            card.classList.add('list');
        }
    });

    allCardInfo.forEach(function (card) {
        if (card.classList.toggle('grid')) {
            card.classList.remove('grid');
            card.classList.add('list');
        } else {
            card.classList.add('list');
        }
    });

    if (cardContainer.classList.toggle('grid')) {
        cardContainer.classList.remove('grid');
        cardContainer.classList.add('list');
    } else {
        cardContainer.classList.add('list');
    }


})


