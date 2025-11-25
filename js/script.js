const magicCursor = document.createElement("div");
const body = document.querySelector("body");
const content = document.querySelector(".content")



// magic cursor

let mouseMoveX = 0;
let mouseMoveY = 0;
body.appendChild(magicCursor);
magicCursor.classList.add("magic_cursor");

// mouse move Effect

const handleMagicCursor = (e)=>{
    mouseMoveX = e.pageX;
    mouseMoveY = e.pageY;
    magicCursor.style.left = `${mouseMoveX}px`;
    magicCursor.style.top = `${mouseMoveY}px`;
    magicCursor.style.opacity = "1";
};

const contentMouseEnter = ()=>{
    magicCursor.style.setProperty("--after-padding", "15px");
};

const contentMouseLeave = ()=>{
    magicCursor.style.setProperty("--after-padding", "10px");
};

const windowMouseLeave = ()=>{
    if(mouseMoveX > 0 || mouseMoveY >0){
        magicCursor.style.opacity = "0";
    }
};

document.addEventListener("mousemove", handleMagicCursor);

content.addEventListener("mouseenter", contentMouseEnter);

content.addEventListener("mouseleave", contentMouseLeave);

document.addEventListener("mouseleave", windowMouseLeave);