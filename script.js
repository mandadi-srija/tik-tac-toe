let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newgamebtn=document.querySelector("#new-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let h1=document.querySelector("h1");

let turno=true;
 
const winpatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turno){
           box.innerText="O";
           turno=false;
        }
        else{
           box.innerText="X";
           turno=true;
        }
        box.disabled =true;
        checkwinner();
    });
});

const checkwinner=()=>{
    let found=false;
    for(let pattern of winpatterns)
    {
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;

        if(pos1val!="" && pos2val!="" && pos3val!="")
        {
            if(pos1val===pos2val && pos2val===pos3val)
            {
                found=true;
                showwinner(pos2val);
                break;
            }
        }
    }
    let c=0;
    for(let box of boxes)
    {
        if(box.innerText!="")
            c++;
    }
    if(!found&&c===9)
    {
        msg.innerText=`Play the new Game`;
     msgcontainer.classList.remove("hide");
     for (let box of boxes) {
        box.style.display = "none"; 
    }
    resetbtn.style.display="none";
    h1.style.display="none";
    newgamebtn.style.display = "block";
    }
};

const showwinner=(winner)=>{
    msg.innerText=`congratulations, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableBoxes();
    for (let box of boxes) {
        box.style.display = "none"; 
    }
    resetbtn.style.display="none";
    h1.style.display="none";
    newgamebtn.style.display = "block";
};

const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};

const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
        box.style.display = "block";
    };
};

const resetgame=()=>{
    turno=true;
    enableBoxes();
    msgcontainer.classList.add("hide");
};

const newgame=()=>{
    turno = true;
    enableBoxes();
    msgcontainer.classList.add("hide"); 
    resetbtn.style.display = "block"; 
        h1.style.display = "block";
    newgamebtn.style.display = "none";
}

newgamebtn.addEventListener("click",newgame);
resetbtn.addEventListener("click",resetgame);