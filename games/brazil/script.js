const container = document.getElementById("container");
const fact = document.getElementById("fact");
const factTitle = document.getElementById("factTitle");
const error = document.getElementById("error");

const natureFacts = [
    "The Amazon is the largest tropical rainforest in the world.",
    "The Pantanal is one of the world's largest tropical wetlands.",
    "The Cerrado is a tropical savanna rich in biodiversity.",
    "The Atlantic Forest is home to many unique species."
];
const wildlifeFacts = [
    "Capybaras are the largest rodents in the world.",
    "The jaguar is the largest wild cat in the Americas.",
    "Toucans are famous for their colorful beaks.",
    "Golden lion tamarins are native to Brazil."
];
const landmarkFacts = [
    "Christ the Redeemer is one of the New Seven Wonders of the World.",
    "Sugarloaf Mountain is in Rio de Janeiro.",
    "Brasília is the capital of Brazil.",
    "Lençóis Maranhenses is famous for its dunes and lagoons."
];
const cultureFacts = [
    "Portuguese is the official language of Brazil.",
    "Brigadeiro is a traditional Brazilian chocolate sweet.",
    "Samba is a Brazilian musical style.",
    "Pão de queijo is a traditional Brazilian cheese bread.",
    "Capoeira combines music, dance and martial arts."
];

// Show every fact in a category before repeating one.
const remainingFacts = {};
function showFact(facts, title) {
    if (!remainingFacts[title] || remainingFacts[title].length === 0) {
        remainingFacts[title] = facts.slice();
    }
    const pool = remainingFacts[title];
    const index = Math.floor(Math.random() * pool.length);
    factTitle.innerText = title;
    fact.innerText = pool.splice(index, 1)[0];
}

function updateCounts(fizz, buzz, fizzbuzz, number) {
    document.getElementById("fizzCount").innerText = fizz;
    document.getElementById("buzzCount").innerText = buzz;
    document.getElementById("fizzbuzzCount").innerText = fizzbuzz;
    document.getElementById("numberCount").innerText = number;
}

function clearDivs() {
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
    updateCounts(0, 0, 0, 0);
    factTitle.innerText = "Did you know?";
    fact.innerText = "Click on Generate to explore Brazil again!";
    error.innerText = "";
}

function generateDivs() {
    let start = Number(document.getElementById("start").value);
    let end = Number(document.getElementById("end").value);
    let fizzValue = Number(document.getElementById("fizzValue").value);
    let buzzValue = Number(document.getElementById("buzzValue").value);

    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) ||
        !Number.isSafeInteger(fizzValue) || !Number.isSafeInteger(buzzValue) ||
        start < 1 || end < start || fizzValue < 1 || buzzValue < 1 ||
        end - start + 1 > 1000) {
        error.innerText = "Enter positive whole numbers and a range of up to 1000 cards.";
        return;
    }

    clearDivs();
    let fizzCount = 0;
    let buzzCount = 0;
    let fizzbuzzCount = 0;
    let numberCount = 0;

    for (let i = start; i <= end; i++) {
        let div = document.createElement("div");
        div.id = "myid" + i;
        div.tabIndex = 0;
        div.setAttribute("role", "button");
        let facts;
        let title;

        if (i % fizzValue === 0 && i % buzzValue === 0) {
            div.innerText = "FizzBuzz";
            div.classList.add("fizzbuzz");
            facts = landmarkFacts;
            title = "Brazilian Landmarks";
            fizzbuzzCount++;
        } else if (i % fizzValue === 0) {
            div.innerText = "Fizz";
            div.classList.add("fizz");
            facts = natureFacts;
            title = "Brazilian Nature";
            fizzCount++;
        } else if (i % buzzValue === 0) {
            div.innerText = "Buzz";
            div.classList.add("buzz");
            facts = wildlifeFacts;
            title = "Brazilian Wildlife";
            buzzCount++;
        } else {
            div.innerText = i;
            div.classList.add("number");
            facts = cultureFacts;
            title = "Brazilian Culture";
            numberCount++;
        }

        div.addEventListener("click", function () {
            const previous = container.querySelector(".selected");
            if (previous) previous.classList.remove("selected");
            div.classList.add("selected");
            earnGateStamp("brasil");
            showFact(facts, title);
        });
        div.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                div.click();
            }
        });
        container.appendChild(div);
    }

    updateCounts(fizzCount, buzzCount, fizzbuzzCount, numberCount);
    fact.innerText = "Click on a card to discover something about Brazil!";
}

document.getElementById("generate").addEventListener("click", generateDivs);
document.getElementById("clear").addEventListener("click", clearDivs);
generateDivs();
