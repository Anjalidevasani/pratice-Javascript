const heading = document.createElement('h1');
heading.textContent = "DOM-Document Object Model";
console.log(heading);
const container = document.getElementById('container');
container.prepend(heading);
const list = document.getElementById('list');
const python = document.createElement('li');
python.textContent = "python";
list.append(python);
const java = document.createElement('li');
java.textContent = "java";
list.appendChild(java);
const C = document.createElement('li');
C.textContent = "C++"
list.insertBefore(C, java);
const react = document.createElement('li');
react.innerText = "React";
list.prepend(react);

function changeText() {
    let para = document.getElementById('msg');
    para.textContent = "I am interested in learning new programming languages";
}
function updateImage() {
    let img = document.getElementById('image');
    img.setAttribute("src", "https://images.pexels.com/photos/33572442/pexels-photo-33572442.jpeg");
}

function togglePwd() {
  let pwd = document.getElementById("pwd");
  if (pwd.type === "password") {
    pwd.type = "text";
  } else {
    pwd.type = "password";
  }
}

function addItem() {
  let li = document.createElement("li");
  li.textContent = "Mango";
  document.getElementById("myList").appendChild(li);
}

function removeItem() {
  let list = document.getElementById("myList");
  list.removeChild(list.lastElementChild);
}

function changeAll() {
  let paras = document.getElementsByTagName("p");
  for (let p of paras) {
    p.style.color = "green";
  }
}
let count = 0;

function increase() {
  count++;
  document.getElementById("count").textContent = count;
}

function decrease() {
  count--;
  document.getElementById("count").textContent = count;
}
