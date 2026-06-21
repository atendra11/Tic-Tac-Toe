const tictac = document.querySelector('.tictac');
const boxes=document.querySelectorAll('.box');
const h1=document.querySelector('.h1');
const restart=document.querySelector(".restart");
let count=0;

let currentplayer = 'x';
let winningcondition=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function startGame(e){
    //  (e) => {
    // // console.log(e.target);
    if (e.target.className !== 'tictac') {
        if (e.target.innerText == "") {
            e.target.innerText = currentplayer;
            count++;
             winning();
            currentplayer = (currentplayer == 'x') ? 'o' : 'x';

        }
        if(count==9){
            h1.innerText="Match Draw";
        }
    }
}

tictac.addEventListener('click',startGame); 


function winning(){
     winningcondition.forEach((item)=>{
        // console.log(item);
        // let index0=item[0];
        // let index1=item[1];
        // let index2=item[2];
        // console.log(index0 , index1 , index2);

        let val0=boxes[item[0]].innerText;
        let val1=boxes[item[1]].innerText;
        let val2=boxes[item[2]].innerText;
        // console.log(val0,val1,val2);

        if(val0!="" && val1!="" && val2!="" && val0===val1 && val1===val2){
            count=0;
            h1.innerText=`${val1} is winner`;
            // boxes[item[0]].style.backgroundColor = "magenta";
            // boxes[item[1]].style.backgroundColor = "magenta";
            // boxes[item[2]].style.backgroundColor = "magenta";  ye color ek baar lgne ka baad remove karne padenge
            boxes[item[0]].classList.add("winnercolor");
             boxes[item[1]].classList.add("winnercolor");
              boxes[item[2]].classList.add("winnercolor");
            tictac.removeEventListener('click',startGame);
        }
        

    });
    
};

restart.addEventListener('click',()=>{
    currentplayer='x';
    h1.innerText="Tic Tac Toe";
    boxes.forEach((i)=>{
        i.classList.remove("winnercolor");
         i.innerText="";
    })
    tictac.addEventListener('click',startGame); 
});