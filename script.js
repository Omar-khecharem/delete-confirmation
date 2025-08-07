let inp = document.getElementById("inp");
let all = document.getElementById("all");
let bttn = document.getElementById("bttn");
let audio = document.getElementById("sound");
bttn.addEventListener("click", () => {
  if (inp.value.toUpperCase() == "DELETE") {


    all.innerHTML = " ";
    let division = document.createElement("div");
    let poub = document.createElement("img");
    let text = document.createElement("h3");
    text.innerText = "Your account has been deleted";

    text.classList.add("txt");
    poub.src = "./poubelle.png";
    poub.classList.add("poubelle");
    division.classList.add("apres");
    division.appendChild(text);
    division.appendChild(poub);
    all.appendChild(division);
  }
});
inp.addEventListener("input", () => {
 
  if (inp.value.toUpperCase() == "DELETE") {
    bttn.classList.add("ok");

    audio.play();
    




  } else {
    bttn.classList.remove("ok");
  }
});
