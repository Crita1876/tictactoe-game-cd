let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#resetbtn");
let newbtn=document.querySelector("#newbtn");
let wincontent=document.querySelector(".wincontent");
let winmsg=document.querySelector("#winmsg");
let turnO=true;
let winnerpatterns=[
    [0,1,2],[0,3,6],[0,4,8],
    [1,4,7],
    [2,4,6],[2,5,8],
    [3,4,5],
    [6,7,8]
]
let count=0;
boxes.forEach((box) =>{
    box.addEventListener("click",()=>{
        if(turnO)
        {
            box.innerText="O";
            setblue(box);
            turnO=false;
            // box.style.backgroundColor="lightpink";
        }else{
            box.innerText="X";
            // box.style.backgroundColor="lightred";
            setred(box);
            turnO=true;
        }
        count=count+1;
        box.disabled=true;
        checkWinner();
    });
    
});
const disableboxes =()=>{
    for( let box of boxes)
    {
        box.disabled=true;
    }
}
const enableboxes =()=>{
    for( let box of boxes)
    {
        box.disabled=false;
        box.innerText="";
    }
}
let showWinner= (winner)=>{
    winmsg.innerText=`Congratulations! \n🎊🎊🎊\n Winner is ${winner}!!!`;
    wincontent.classList.remove("hide");
    disableboxes();
}
let isWinner=false;
const checkWinner=()=>{
    isWinner=false;
    for(let pattern of winnerpatterns)
    {
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;
        if(pos1!="" && pos2!="" && pos3!="" )
        {
            // if(count==10 && pos1!=pos2 && pos2!=pos3 && pos1!=pos3)
            // {
            //     winmsg.innerText=`Uh-oh!😕 \nIt's a Draw!`;
            //     wincontent.classList.remove("hide");
            //     disableboxes();
            // }
            if(pos1===pos2 && pos2===pos3)
            {
                showWinner(pos1);
                isWinner = true;
                return;
            }
        }
    }
    if(!isWinner)
    {
        if(count===9)
        {
            winmsg.innerText=`Uh-oh!😕 \nIt's a Draw!`;
            wincontent.classList.remove("hide");
            disableboxes();
        }

    }
}
const resetcolor=()=>{
    for( let box of boxes)
    {
        box.style.backgroundColor="rgb(174, 237, 216)";
        box.style.boxShadow= "3px 3px rgb(57, 143, 114)";
        box.style.color="rgb(29, 107, 49)";
    }
}
const setblue=(box)=>{
        box.style.backgroundColor="rgba(94, 134, 235, 1)";
        box.style.boxShadow= "3px 3px blue";
        box.style.color="rgba(31, 44, 220, 1)";
}
const setred=(box)=>{
        box.style.backgroundColor="rgba(233, 147, 141, 1)";
        box.style.boxShadow= "3px 3px red";
        box.style.color="rgba(245, 72, 72, 1)";
}
resetbtn.addEventListener("click", () =>  {
    enableboxes();
    turnO=true;
    wincontent.classList.add("hide");
    winmsg.innerText="";
    isWinner=false;
    count =0;
    resetcolor();
})
newbtn.addEventListener("click",()=>{
    enableboxes();
    turnO=true;
    wincontent.classList.add("hide");
    winmsg.innerText="";
    isWinner=false;
    count=0;
    resetcolor();
    // newbtn.style.display = "none";
})
