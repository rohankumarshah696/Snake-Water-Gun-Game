// Snake,water and gun game
const compare=((g,r)=>{
    if(g===a[r]){
        alert('tie!!! and your score is\ ' + (scper) + '\ and computer\'s score is\ ' + (sccom));
    }
    else if(g==='gun' && a[r]==='snake'){
         alert('The computer\'s guess is:\ ' + a[r]+ '\ and your guess is\ '+ g + '\ hence you won and your score is\ ' + (++scper) + '\ and computer\'s score is\ ' + (sccom));
    }


     else if(g==='water' && a[r]==='gun'){
         alert('The computer\'s guess is:\ ' + a[r]+ '\ and your guess is\ '+ g + '\ hence you won and your score is\ ' + (++scper) + '\ and computer\'s score is\ ' + (sccom));
    }


     else if(g==='snake' && a[r]==='water'){
         alert('The computer\'s guess is:\ ' + a[r]+ '\ and your guess is\ '+ g + '\ hence you won and your score is\ ' + (++scper) + '\ and computer\'s score is\ ' + (sccom));
    }


        else if(g==='gun' && a[r]==='water'){
         alert('The computer\'s guess is:\ ' + a[r]+ '\ and your guess is\ '+ g + '\ hence computer won and your score is\ ' + (scper) + '\ and computer\'s score is\ ' + (++sccom));
    }

    else if(g==='snake' && a[r]==='gun'){
         alert('The computer\'s guess is:\ ' + a[r]+ '\ and your guess is\ '+ g + '\ hence computer won and your score is\ ' + (scper) + '\ and computer\'s score is\ ' + (++sccom));
    }

    
    else if(g==='water' && a[r]==='snake'){
         alert('The computer\'s guess is:\ ' + a[r]+ '\ and your guess is\ '+ g + '\ hence computer won and your score is\ ' + (scper) + '\ and computer\'s score is\ ' + (++sccom));
    }
}
)

function getRandomInt(k){
    let guess;
for(let i=0;i<10;i++){
   guess=prompt('Choose any one from Snake,water or gun');
   t.push(guess);
let p=(Math.floor(Math.random()*k));
compare(guess,p);
}
}

var sccom=0,scper=0;
var a=['snake','water','gun'];
var t=[];
getRandomInt(a.length);
if(sccom>scper){
    alert('Computer won')
}
else if(sccom<scper){
    alert('You won')
}
else{
    alert('Both won')
}
alert("Your choices were:\ " + t );





