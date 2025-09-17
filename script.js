const button = document.getElementById('btn');
    const boxes = [document.getElementById('box1'), document.getElementById('box2'), document.getElementById('box3'), document.getElementById('box4')];
let colors =['red','orange','pink','blue'];
button.addEventListener('click', () => {colors.unshift(colors.pop());
    for(let i=0;i<boxes.length;i++){
        boxes[i].style.backgroundColor=colors[i];
        boxes[i].innerHTML=capitalize(colors[i]);
    }
});
function capitalize(str){
    return str.charAt(0).toUpperCase() + str.slice(1);
}