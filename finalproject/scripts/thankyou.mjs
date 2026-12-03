const infos = document.querySelector("#infos");
const params = new URLSearchParams(window.location.search);
const fname = params.get("fname");
const lname = params.get("lname");
const email = params.get("email");
const phone = params.get("phone");
const level = params.get("level");
const timestamp = params.get("timestamp");


let firstname = document.createElement("p");
let lastname = document.createElement("p");
let emailinfo = document.createElement("p");
let phoneinfo = document.createElement("p");
let tier = document.createElement("p");
let timestmp = document.createElement("p");

firstname.textContent = `First Name: ${fname}`;
lastname.textContent = `Last Name: ${lname}`;

emailinfo.textContent = `Email: ${email}`;
phoneinfo.textContent = `Phone: ${phone}`;

tier.textContent = `Membership Tier: ${level}`;
timestmp.textContent = `Submitted: ${timestamp}`;

infos.appendChild(firstname);
infos.appendChild(lastname);
infos.appendChild(emailinfo);
infos.appendChild(phoneinfo);
infos.appendChild(tier);
infos.appendChild(timestmp);
