function makebubble (){

var clutter = "";

for(i=1; i<=90;i++){
     var rn = Math.floor(Math.random()* 10);
    clutter += `<div class="bubble"> ${rn}</div>`;
                
}
document.querySelector('#pbtm').innerHTML =clutter;
}
var timer =60;
function runtimer(){
   var timerint = setInterval(function (){
      if (timer > 0){
       timer--;
       document.querySelector('#timerval').textContent=timer;
      }
      else {
        clearInterval(timerint);
         alert('Game Over! Your Score is: ' + score);
         document.querySelector('#scorecard').textContent = 0;
         score =0;
         timer =60;
         document.querySelector('#timerval').textContent=timer;
         makebubble();
         hitval();
      }
   }, 1000);
      }
    

function hitval(){
     var hitvalue = Math.floor(Math.random()* 10);
     document.querySelector('#hitval').innerHTML =hitvalue;
}
var score = 0;
document.querySelector('#pbtm').addEventListener('click', function(details){
    if(details.target.classList.contains('bubble')){
        var hitvalue = parseInt(document.querySelector('#hitval').textContent);
        if(hitvalue === parseInt(details.target.textContent)){
            score +=10;
            document.querySelector('#scorecard').textContent = score;
            makebubble();
            hitval();
        }
    }
});
makebubble();
runtimer();
hitval();
