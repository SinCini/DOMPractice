console.log("Hello World");

const container = document.querySelector("#container");
const paragraph = document.createElement(p);
paragraph.textContent = "Hey I'm red!";
paragraph.style.color = "red";
container.appendChild(paragraph);

const h3 = document.createElement(h3);
h3.textContent = "I'm a blue h3!";
h3.style.color = "blue";
container.appendChild(h3);

const divContainer = document.createElement(div);
divContainer.style.backgroundColor = "pink";
divContainer.style.borderColor = "black";
const subcontainerText = document.createElement(h1);
subcontainerText.textContent = "I'm in a div";
const subParaText = document.createElement(p);
subParaText.textContent = "ME TOO!";
divContainer.appendChild(subcontainerText);
divContainer.appendChild(subParaText);
container.appendChild(divContainer);