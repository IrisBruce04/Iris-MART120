var x = 168;
var y = 178;

var x1 = 30;
var y1 = 165;
var moves1 = 1;

var x2 = 176;
var y2 = 256;
var moves2 = 1;


var movex = 500;
var movey = 500;

var colors = ["red","green","blue","yellow"]

var myXs = [];
var myYs = [];
var speedx = [];
var speedy = [];
var red = [];
var green = [];
var blue = [];
var diameter = [];



var x3 = 25;
var y3 = 25;


function setup (){
createCanvas (400,400);
moves1 = floor(random() * 10)+1
moves2 = floor(random() * 10)+1
    for(var i = 0; i < 5; i++){
        myXs[i] = x3;
        myYs[i] = y3;
        speedx[i] = random(-5);
        speedy[i] = random(-5);
        red[i] = random(255);
        green[i] = random(255);
        blue[i] = random(255);
        diameter[i] = random(10,100);
        x3 += 30;
        y3 += 30;
    }
}
function draw(){
    background ('pink');
    for(var i = 0; i < 5; i++){
        fill(red[i],blue[i],green[i]);
        square(myXs[i], myYs[i], diameter[i]);
        myXs[i]+= speedx[i];
       myYs[i]+= speedy[i];
    
        if (myXs[i] > 400){

            myXs[i]=400
        }

       if( myXs[i] < 0){

            myXs[i]=400
        }
       if (myYs[i] > 400){
           myYs[i]=400
        }
        if(myYs[i] < 0){
           myYs[i]=400
        }
    }

    noStroke ();
    textSize (12);
    fill(0)
    text("x" + mouseX +", y:" + mouseY, 25, 20)

   clickshape();
    player();
    exit();
    border();

}
    function border(){
    fill('purple')
    rect (1,-1,400,15)
    rect (1,-1,15,388)
    rect (388,-1,15,388)
   }
    //mouseshape
   function mouseClicked(){
    movex = mouseX
    movey = mouseY
   }
    function clickshape(){
   fill (150, 13, 3)
    rect(movex,movey,50)
    }

    //player
    function player(){
        fill('purple');
        stroke('blue');
        circle(x,y,30);
        
if (keyIsDown(68)){
    x += 10;
}
else if (keyIsDown (65)){
 x -= 10;
}
else if (keyIsDown (87)){
 y -= 10;
}
else if (keyIsDown (83)){
 y += 10;
}
    }

    //Exit
    function exit(){
    fill('green')
      stroke('yellow')
    rect (0,387,400,15)

    if(x>0 && x<400 && y>385 && y<500){
    background(134, 191, 117)
    textSize(50)
    text ("You Win!", 77, 55)
    }
    }

