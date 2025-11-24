// selector

// id : single element

var mainDiv = document.getElementById("main");

// console.log(mainDiv);

// class : htmlCollection
// var paras = document.getElementsByClassName("para");

// console.log(paras);

// tagname : htmlCollection

// var parass = document.getElementsByTagName("p");
// console.log(parass);

// querySelector : singleElement

// tagname , # , .

// console.log(document.querySelector("#main"));
// console.log(document.querySelector(".para"));
// console.log(document.querySelector("p"));

// querySelectorAll : nodeList

// tagname , # , .

// console.log(document.querySelectorAll("#main"));
// console.log(document.querySelectorAll(".para"));
// console.log(document.querySelectorAll("p"));

// get innerText and innerHTML

var head = document.querySelector("h1");
// console.log(head.innerHTML);
// console.log(head.innerText);

// set innerText and innerHTML

// head.innerText = "Bye world";
// head.innerText = "Bye <u>world</u>";

// head.innerHTML = "Bye <u>world</u>";

// attributes

// get all attributes
console.log(head.attributes);

var first_para = document.querySelector(".para");
console.log(first_para.attributes);

var img = document.querySelector(".profile_pic");
console.log(img.attributes);

console.log(img.getAttribute("src"));
console.log(img.getAttribute("width"));

img.setAttribute(
  "src",
  "https://images.pexels.com/photos/1996333/pexels-photo-1996333.jpeg?cs=srgb&dl=pexels-helenalopes-1996333.jpg&fm=jpg"
);
img.setAttribute("width", "300px");
img.setAttribute("alt", "nira ghoda");

// styles

// console.log(mainDiv.style);

// mainDiv.style.color = "green";

// mainDiv.style = "background-color:grey;border-radius:50px;";

// classes
// console.log(mainDiv.classList);

mainDiv.classList.add("wrapper");
mainDiv.classList.remove("wrapper");

img.addEventListener("click", () => {
  img.setAttribute(
    "src",
    "https://defendersofwildlife-360365372.imgix.net/sites/default/files/2019-04/spotted_dolphin_chris_citler-noaa_header.jpg?fit=max&ixlib=php-4.1.0&w=2000"
  );
});
