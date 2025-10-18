document.body.addEventListener('click',(event)=>{
    const circle = document.createElement('div');
    circle.className="circle";
   //circle.textContent="Hi";
    document.body.appendChild(circle);
    //content
    const greetings = [
        "Hello",
        "Namaste",
        "Hi",
  "Hola",
  "Salut",
  "Hallo",
  "Ciao",
  "Olá",
  "Oi",
  "Privet",
  "Yassou",
  "Hoi",
  "Cześć",
  "Hej",
  "Aloha",
  "Kia ora",
  "Ahoj",
  "Annyeong",
  "Salam",
  "Shalom",
  "Jambo",
  "Kumusta",
  "Halo",
  "Salom",
  "Chào"
];
    circle.innerHTML = greetings[Math.floor(Math.random()*greetings.length)];
    //positioning
    const x= event.clientX;
    const y = event.clientY;
    circle.style.left = (x-25)+"px";
    circle.style.top = (y-25)+"px";

    //colors
    /*
    const color=["red", "blue" , "green" , "yellow" , "pink" , "orange" ,"purple","violet","sky","wheat"];
    circle.style.backgroundColor = color[Math.floor(Math.random()*color.length)];*/
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    circle.style.backgroundColor = `rgb(${r},${g},${b})`;

    //removing 
    setTimeout(() => {
        circle.remove();
    }, 5000);
})