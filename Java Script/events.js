//This no use every where
// document.getElementById('river').onclick = function(){
//     alert("river image")
// }

// instedof using this eventhandler

// ===========================================================================
// Other events
// ============================================================================

// attachEvent()
// jQuery - On event

//type, timestamp , preventedDefault
//target , toElement , srcElement , currentTraget
// clientX , cliebtY, screenX, screenY
// altkey , ctrlkey , shiftkey , keycode
 

// document.getElementById('river').addEventListener('click' , function(){
//     alert("River clicked")
// })

// 3rd parameter use as defult
// false or true 3rd parameter no differnt in there
// It is called as eventpropogetion

// document.getElementById('image').addEventListener('click' , function(e){
//    console.log("Clicked inside ul");
// },false)

// document.getElementById('mount').addEventListener('click' , function(e){
//     console.log(" mount Clicked");
//     e.stopPropagation()
//  },false)
//  //true --> capcharing ---> mean print value top to bottom -> ex. ul,li
//  // false --> babuling ---> mean print value bottom to top ->ex. li,ul

//  document.getElementById('google').addEventListener('click',function(e){
//     console.log("Google clicked");
//     e.preventDefault()
//  },false)



document.querySelector('#image').addEventListener('click' , function(e){
    console.log(e.target.parentNode);

    if(e.target.tagName === 'IMG'){
        console.log(e.target.id);
        let removeIt = e.target.parentNode;
       removeIt.remove();
    } 
 })
