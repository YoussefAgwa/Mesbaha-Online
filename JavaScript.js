const body = document.body;
const html = document.documentElement;
let personNameCard = document.querySelector(".person-name");
let person = document.querySelectorAll(".person");
let saveBTN = document.querySelector(".save");
let personName = document.querySelector(".personValue");
let tasbehBtns = document.querySelectorAll(".feat-txt");
let btn = document.querySelector(`button.up`);
const buttons = document.querySelectorAll(".feat-txt");


  window.onload = (() => {
    scrollTo(0,0);
  });

window.onscroll = function () {
  if (window.scrollY >= 600) {
    btn.style.display = `block`;
  } else {
    btn.style.display = `none`;
  }
};

btn.onclick = function () {
  window.scrollTo({ top: 0, behavior: `smooth` });
};
saveBTN.onclick = function () {
    let text = personName.value;
    personNameCard.style.display=`none`;
    person.forEach(element => {
    element.textContent = text;
  });
};


buttons.forEach(button => {
  const span = button.querySelector("span");
  let count = 0;

  button.addEventListener("click", () => {
    if (count < 33) {
      count++;
      span.textContent = count;
    }
  });
});

const fullHeight = Math.max(
  body.scrollHeight, 
  body.offsetHeight,
  html.clientHeight,
  html.scrollHeight,
  html.offsetHeight
);

personNameCard.style.height = `${fullHeight}px`;