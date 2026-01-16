
const flavours = [
  { name: "Cookies N Cream", img: "ice1.png" },
  { name: "Strawberry", img: "ice2.png" },
  { name: "Chocolate", img: "ice3.png" }
];

let index = 0;

function update() {
  document.getElementById("flavourTitle").innerText = flavours[index].name;
  document.getElementById("iceImg").src = flavours[index].img;
}

function next() {
  index = (index + 1) % flavours.length;
  update();
}

function prev() {
  index = (index - 1 + flavours.length) % flavours.length;
  update();
}

const circle = document.querySelector('.bg-circle');

window.addEventListener('scroll', () => {
  let scrollY = window.scrollY;

  // rotate
  circle.style.transform = `rotate(${scrollY / 3}deg)`;

  // color change
  if(scrollY > 200){
    circle.style.background = '#ffb4c6'; // pink
  }
  if(scrollY > 500){
    circle.style.background = '#f595a1ff'; // bluish purple
  }
  if(scrollY > 800){
    circle.style.background = '#cdb4db'; // lavender
  }
});

const ice = document.getElementById("footerIce");

let position = 0;
let direction = 1;

function floatIce() {
  position += 0.3 * direction;

  if (position > 15 || position < 0) {
    direction *= -1;
  }

  ice.style.transform = `translateY(-${position}px)`;

  requestAnimationFrame(floatIce);
}

floatIce();


  const heading = document.querySelector(".animated-heading");
  const text = heading.innerText;
  const words = text.split(" ");

  heading.innerHTML = "";

  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.innerText = word + " ";
    span.style.animationDelay = `${index * 0.12}s`;
    heading.appendChild(span);
     heading.appendChild(document.createTextNode(""))
  });

 

document.querySelectorAll('.card').forEach(card=>{
  card.addEventListener('mouseenter',()=>{
    card.style.transform='translateY(-15px)';
    card.querySelector('.arrow').style.transform='translateX(6px)';
  });

  card.addEventListener('mouseleave',()=>{
    card.style.transform='translateY(0)';
    card.querySelector('.arrow').style.transform='translateX(0)';
  });
});
  
