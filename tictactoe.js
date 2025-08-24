let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelectorAll(".resetbutton");
let newbtn=document.querySelectorAll(".newbutton");
let msgcon=document.querySelectorAll(".msg_contaner");
let msg=document.querySelectorAll("#msg");
let turnO= true ;//playerX ,player)
let winpatterns=[
    [0,1,2],
    [0,3,6] ,
    [0,4,8],
     [1,4,7],
     [2,5,8],
     [2,4,6],
    [3,4,5],
    [6,7,8],
    
];
const disablebox =()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
const enabledboxes = ()=>{
    for(let box of boxes){
        box.disabled=true;
        box.innerText=" ";
    }

};
const resetgame = ()=>{
    turnO=true;
    enabledboxes();
    msgcon.classList.add("hide");


};
boxes.forEach((box=>{
    box.addEventListener("click",()=>{
        console.log("box was clickeds");
       
        if(turnO){
             box.innerText="O";
             turnO=false;

        }else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        cheackwinner();
        
    });
}));
const showinner=(winner)=>{
    msg.innerText=`congratulations winnwer is $(winner)`;
    msgcon.classList.remove("hide");
    disablebox();

};
const cheackwinner=()=>{
            for(let pattern of winpatterns)
            {
                /*console.log(pattern[0],pattern[1],pattern[2]);
                console.log(boxes[pattern[0]].innerText,
                    boxes[pattern[1]].inneText,
                    boxes[pattern[2]].innerText);*/

                    let pos1val=boxes[pattern[0]].innerText;
                    let post2val=boxes[pattern[1]].innerText;
                    let post3val=boxes[pattern[2]].innerText;
                    if(pos1val!=""&&post2val!=""&&post3val!="")
                    {
                        if(pos1val === post2val&&post2val === post3val)
                        {
                            console.log("winner",pos1val);
                            
                            showinner(pos1val);
                        }
                    }
                    
            }
        };


newbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);
