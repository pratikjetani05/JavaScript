let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let msgContainer = document.querySelector(".msg-container");
let newBtn = document.querySelector("#new-btn");
let msg = document.querySelector("#msg");

let turn0 = true;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 4, 6],
  [2, 5, 8],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0) {
      box.innerText = "O";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.style.pointerEvents = "none";

    checkWinner();
  });
});

const disableBoxes = () => {
    for(let box of boxes){
        box.style.pointerEvents = "none";
    }
}

const enableBoxes = () => {
    for(let box of boxes){
        box.style.pointerEvents = "all";
        box.innerHTML = "";
    }
}

const showWinner = (val) => {
    msg.innerText = `Congratulations,  Winner is ${val} 🎉🥳`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const checkWinner = () => {
    for(let pattern of winPatterns){
        let pos1Val= boxes[pattern[0]].innerText;
        let pos2Val= boxes[pattern[1]].innerText;
        let pos3Val= boxes[pattern[2]].innerText;
        if(pos1Val !== "" && pos2Val !== "" && pos3Val !== "" ){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                console.log("winner");
                showWinner(pos1Val);
               
            }
        }
    }
}

resetBtn.addEventListener("click", () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.style.pointerEvents = "all";
  });
});

newBtn.addEventListener("click", () => {
    enableBoxes();
    msgContainer.classList.add("hide");
})