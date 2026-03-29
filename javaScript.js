let boxes = document.querySelectorAll(".boxs");
let restartBtn = document.querySelector("#restart-btn");
let inputX = true;
const winingParten = [[0,1,2] , [0,3,6] , [6,7,8] , [2,5,8] , [3,4,5] , [1,4,7] , [0,4,8] , [2,4,6]];
let msg = document.getElementById("msg");
msg.innerHTML="";
let container = document.querySelector(".container");

boxes.forEach((box) => { //to get input of the game
    box.addEventListener(("click") ,() => {
        if(inputX){
            box.innerHTML = "x";
            inputX = false;
        }else{
            box.innerHTML = "0";
            inputX = true;
        }
        box.disabled = true;
        winerChack();
    })
})

let winerChack = () => { //to chack the winer
    for(let valu of winingParten){
        let box1 = boxes[valu[0]].innerHTML ;
        let box2 = boxes[valu[1]].innerHTML ;
        let box3 = boxes[valu[2]].innerHTML ;
        if(box1 != "" && box2 != "" && box3 != ""){
            if(box1 == box2 && box2 == box3){
                ShowingWiner(box1);
            }
        }
    }
}

let ShowingWiner = (valu) => { //for showing winer
    msg.innerHTML = `the winer ${valu}`;
    DisiblBox();
   // container.style.display = "none";
}

let DisiblBox = () => { //for disable box agter winning
    boxes.forEach((box) => {
        box.disabled = true;
    })
}

let restarFunction = () => { //resat function for restart the game 
    boxes.forEach((box) => {
        box.innerHTML="";
        box.disabled = false;
    })
    msg.innerHTML=""; 
    //container.style.display = "grid";
}

restartBtn.addEventListener("click" , restarFunction);