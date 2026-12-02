let currentPage = 1;

var questions = 0;
var Lights = 0;
var Sound = 0;
var Costumes = 0;
var Props = 0;
var roompeople;
var concert;
var hiking;
var crafts; 
var thrifting;
var nap;
var reading;
var carwindow;
var playlist;
var holidaydecor;
var food;
var holidaydress;
var christmasmusic;
var summer;
var fall;
var spring;
var winter;
var historytour;
var mountains;
var beach;
var city;
var movies;
var books;
var podcast;
var tv;
var sounddesign;
var lightdesign;
var costumedesign;
var propsdesign;


function preload(){
roompeople = loadImage('roomofpeople.jpg');
concert = loadImage('concert.webp');
hiking = loadImage('hiking.avif');
crafts = loadImage('crafts.jpg');
thrifting = loadImage('thrifting.jpeg');
nap = loadImage('nap.jpg');
reading = loadImage('reading.webp');
carwindow = loadImage('window.jpg');
playlist = loadImage('playlist.jpg');
holidaydecor = loadImage('holidaydecor.jpg');
food = loadImage('food.jpeg');
holidaydress = loadImage('christmasoutfits.webp');
christmasmusic = loadImage('christmasmusic.png')
summer = loadImage('summer.jpg');
fall = loadImage('fall.jpg');
spring = loadImage('spring.webp');
winter = loadImage('winter.webp');
historytour = loadImage('history.jpg');
mountains = loadImage('mountains.jpeg');
beach = loadImage('beach.jpeg');
city = loadImage('city.avif');
movies = loadImage('movies.jpg');
books = loadImage('books.webp');
podcast = loadImage('podcast.jpg');
tv = loadImage('tv.jpg');
sounddesign = loadImage('sounddesign.webp');
lightdesign = loadImage('lightingdesign.webp');
costumedesign = loadImage('costumedesign.jpeg');
propsdesign = loadImage('propsdesign.jpg');
}
function setup (){
createCanvas (500,650);
}

function draw(){
    background (142, 194, 132);

switch (currentPage){
    case 1:
    textSize (20);
    text ("Are you most like a Costume Designer,", 70,100);
    text ("Lighting Designer, Sound Designer,", 90, 130);
    text ("or Props Designer?", 150,160);
    text ("Take this quiz to find out!", 120, 190);

    fill(169, 232, 149);
    rect (128,334,200,70);
    fill(0);
    textSize(15);
    text("Click Here to Find Out!", 153,372);
    break;
    case 2:
    background (69, 128, 73)

    textSize (20);
    text ("What do you first notice when you", 80,100);
    text ("walk into a room full of people?", 90, 130);

    fill(157, 207, 160);
    rect (33,272,195,60);
    fill(0);
    textSize(15);
    text("How bright the lights are", 51,306);

    fill(157, 207, 160);
    rect (273,272,195,60);
    fill(0);
    textSize(15);
    text("What music is playing", 301,306);

    fill(157, 207, 160);
    rect (33,370,195,60);
    fill(0);
    textSize(15);
    text("What people are wearing", 49,406);

    fill(157, 207, 160);
    rect (273,370,195,60);
    fill(0);
    textSize(15);
    text("How the room is decorated", 282,406);
    image(roompeople, 126, 463, 200,150);
    break;
    case 3:
    background (42, 122, 73)
    textSize (20);
    text ("What do you do for fun?", 127,100);

    fill(153, 204, 173);
    rect (33,272,195,60);
    fill(0);
    textSize(15);
    text("Go to concerts", 83,306);
    image(concert, 33, 150, 195, 100);

    fill(153, 204, 173);
    rect (273,272,195,60);
    fill(0);
    textSize(15);
    text("Get outside", 335,306);
    image(hiking, 273, 150, 195, 100);

    fill(153, 204, 173);
    rect (33,370,195,60);
    fill(0);
    textSize(15);
    text("Various arts and crafts", 51,406);
    image(crafts, 33,450,195,100);

    fill(153, 204, 173);
    rect (273,370,195,60);
    fill(0);
    textSize(15);
    text("Go thrifting", 338,406);
    image(thrifting, 273,450,195,100);
    break;
    case 4:
    background (115, 153, 117)
    textSize (20);
    text ("What is your favorite roadtrip activity?", 80,100);

    fill(209, 240, 211);
    rect (33,272,195,60);
    fill(0);
    textSize(15);
    text("Napping", 102,306);
    image(nap, 33,150,195,100);

    fill(209, 240, 211);
    rect (273,272,195,60);
    fill(0);
    textSize(15);
    text("Reading", 349,306);
    image(reading, 273,150,195,100);

    fill(209, 240, 211);
    rect (33,370,195,60);
    fill(0);
    textSize(15);
    text("Watching the landscape", 53,395);
    text("go by", 114,415);
    image(carwindow, 33,450,195,100);

    fill(209, 240, 211);
    rect (273,370,195,60);
    fill(0);
    textSize(15);
    text("Curating the perfect", 307,395);
    text("trip playlist", 338,415);
    image(playlist, 273,450,195,100);
    break;
    case 5:
    background (100, 133, 78)
    textSize (20);
    text ("What is your favorite part", 133,80);
    text ("of the Holdidays?", 166, 110);

    fill(171, 207, 147);
    rect (33,272,195,60);
    fill(0);
    textSize(15);
    text("Going crazy with", 75,300);
    text("themed decorations", 65,315);
    image(holidaydecor, 33,150,195,100);

    fill(171, 207, 147);
    rect (273,272,195,60);
    fill(0);
    textSize(15);
    text("The food", 340,306);
    image(food, 273,150,195,100);

    fill(171, 207, 147);
    rect (33,370,195,60);
    fill(0);
    textSize(15);
    text("Picking out the perfect", 58,397);
    text("Holiday appropriate outfit", 47, 413)
    image(holidaydress, 33,450,195,100);

    fill(171, 207, 147);
    rect (273,370,195,60);
    fill(0);
    textSize(15);
    text("Listening to seasonal music", 279,406);
    image(christmasmusic, 273,450,195,100)
    break;
    case 6:
    background (29, 138, 81)

    textSize (20);
    text ("What is your favorite season?", 107,100);

    fill(122, 207, 163);
    rect (33,272,195,60);
    fill(0);
    textSize(15);
    text("Summer", 102,306);
    image(summer, 33,150,195,100);

    fill(122, 207, 163);
    rect (273,272,195,60);
    fill(0);
    textSize(15);
    text("Fall", 360,306);
    image(fall, 273,150,195,100);

    fill(122, 207, 163);
    rect (33,370,195,60);
    fill(0);
    textSize(15);
    text("Spring", 106,406);
    image(spring, 33,450,195,100);

    fill(122, 207, 163);
    rect (273,370,195,60);
    fill(0);
    textSize(15);
    text("Winter", 350,406);
    image(winter, 273,450,195,100);
    break;
    case 7:
    background (99, 153, 58)

    textSize (20);
    text ("What is your ideal vacation?", 115,100);

    fill(179, 227, 143);
    rect (33,272,195,60);
    fill(0);
    textSize(15);
    text("Cultural/Historical tour", 58,306);
    image(historytour, 33,150,195,100);

    fill(179, 227, 143);
    rect (273,272,195,60);
    fill(0);
    textSize(15);
    text("Mountain retreat", 317,306);
    image(mountains, 273,150,195,100);

    fill(179, 227, 143);
    rect (33,370,195,60);
    fill(0);
    textSize(15);
    text("Beach getaway", 78,406);
    image(beach, 33,450,195,100);

    fill(179, 227, 143);
    rect (273,370,195,60);
    fill(0);
    textSize(15);
    text("City exploration", 322,406);
    image(city, 273,450,195,100);
    break;
    case 8:
    background (77, 125, 65)

    textSize (20);
    text ("Which do you prefer?", 133,100);

    fill(158, 235, 138);
    rect (33,272,195,60);
    fill(0);
    textSize(15);
    text("Movies", 106,306);
    image(movies, 33,150,195,100);

    fill(158, 235, 138);
    rect (273,272,195,60);
    fill(0);
    textSize(15);
    text("Books", 346,306);
    image(books, 273,150,195,100);

    fill(158, 235, 138);
    rect (33,370,195,60);
    fill(0);
    textSize(15);
    text("Podcasts", 99,406);
    image(podcast, 33,450,195,100);

    fill(158, 235, 138);
    rect (273,370,195,60);
    fill(0);
    textSize(15);
    text("TV shows", 337,406);
    image(tv, 273,450,195,100);
    break;
    case 9:
    background (20, 128, 90);
    textSize (50);
    text ("You did it!", 130,100);
    textSize (20);
    text ("So which design category suits you most?", 72, 193);

    fill(156, 230, 204);
    rect (128,334,200,70);
    fill(0);
    textSize(15);
    text("Click Here to Reveal!", 160,372);
    break;
    case 10:
    background (100, 130, 56);
    textSize (50);
    text ("You are most like", 56,185);
    textSize (30);
    text ("a Sound Designer!", 121, 220);
    image(sounddesign, 65,310,370,270)
    break;
    case 11:
    background (93, 140, 86);
    textSize (50);
    text ("You are most like", 56,185);
    textSize (30);
    text ("a Lighting Designer!", 121, 220);
    image(lightdesign, 65,310,370,270);
    break;
    case 12:
    background (69, 150, 88);
    textSize (50);
    text ("You are most like", 56,185);
    textSize (20);
    text ("a Costume Designer!", 140, 220);
    image(costumedesign, 65,310,370,270);
    break;
    case 13:
    background (35, 173, 104);
    textSize (50);
    text ("You are most like", 56,185);
    textSize (20);
    text ("a Props Designer!", 150, 220);
    image(propsdesign, 65,310,370,270);
   
}
    noStroke ();
    textSize (12);
    fill(0);
    text("x" + mouseX +", y:" + mouseY, 25, 20);
}
function mousePressed (){
 
   if (currentPage == 1){
    if(mouseX > 128 && mouseX < 326 && mouseY > 334 && mouseY < 400){
            currentPage = 2
        } 
    }
 
    else if (currentPage == 2){
        if(mouseX > 33 && mouseX < 228 &&
        mouseY > 271 && mouseY < 332){
            currentPage = 3
            Lights = Lights + 3;
            console.log(Lights);
        } 

        if(mouseX > 273 && mouseX < 468 &&
        mouseY > 269 && mouseY < 332){
            currentPage = 3
            Sound = Sound + 1;
            console.log(Sound);
        }
    
        if(mouseX > 33 && mouseX < 228 &&
        mouseY > 369 && mouseY < 428){
            currentPage = 3
            Costumes = Costumes + 1;
            console.log(Costumes);
        }

        if(mouseX > 273 && mouseX < 468 &&
        mouseY > 369 && mouseY < 428){
            currentPage = 3
            Props = Props + 4;
            console.log(Props);
        }
    }
    else if (currentPage == 3){
        if(mouseX > 33 && mouseX < 228 &&
        mouseY > 271 && mouseY < 332){
            currentPage = 4
            Sound = Sound + 1;
            console.log(Sound);
        } 

        if(mouseX > 273 && mouseX < 468 &&
        mouseY > 269 && mouseY < 332){
            currentPage = 4
            Lights = Lights + 2;
            console.log(Lights);
        }
    
        if(mouseX > 33 && mouseX < 228 &&
        mouseY > 369 && mouseY < 428){
            currentPage = 4
            Props = Props + 3;
            console.log(Props);
        }

        if(mouseX > 273 && mouseX < 468 &&
        mouseY > 369 && mouseY < 428){
            currentPage = 4
            Costumes = Costumes + 4;
            console.log(Costumes);
        }
    }
    else if (currentPage == 4){
        if(mouseX > 33 && mouseX < 228 &&
        mouseY > 271 && mouseY < 332){
            currentPage = 5
            Costumes = Costumes + 1;
            console.log(Costumes);
        } 

        if(mouseX > 273 && mouseX < 468 &&
        mouseY > 269 && mouseY < 332){
            currentPage = 5
            Props = Props + 3;
            console.log(Props);
        }
    
        if(mouseX > 33 && mouseX < 228 &&
        mouseY > 369 && mouseY < 428){
            currentPage = 5
            Lights = Lights + 1;
            console.log(Lights);
        }

        if(mouseX > 273 && mouseX < 468 &&
        mouseY > 369 && mouseY < 428){
            currentPage = 5
            Sound = Sound + 4;
            console.log(Sound);
        }
    }
    else if (currentPage == 5){
        if(mouseX > 33 && mouseX < 228 &&
        mouseY > 271 && mouseY < 332){
            currentPage = 6
            Props = Props + 3;
            console.log(Props);
        } 

        if(mouseX > 273 && mouseX < 468 &&
        mouseY > 269 && mouseY < 332){
            currentPage = 6
            Lights = Lights + 2;
            console.log(Lights);
        }
    
        if(mouseX > 33 && mouseX < 228 &&
        mouseY > 369 && mouseY < 428){
            currentPage = 6
            Costumes = Costumes + 3;
            console.log(Costumes);
        }

        if(mouseX > 273 && mouseX < 468 &&
        mouseY > 369 && mouseY < 428){
            currentPage = 6
            Sound = Sound + 4;
            console.log(Sound);
        }
    }
    else if (currentPage == 6){
        if(mouseX > 33 && mouseX < 228 &&
        mouseY > 271 && mouseY < 332){
            currentPage = 7
            Costumes = Costumes + 1;
            console.log(Costumes);
        } 

        if(mouseX > 273 && mouseX < 468 &&
        mouseY > 269 && mouseY < 332){
            currentPage = 7
            Lights = Lights + 3;
            console.log(Lights);
        }
    
        if(mouseX > 33 && mouseX < 228 &&
        mouseY > 369 && mouseY < 428){
            currentPage = 7
            Props = Props + 2;
            console.log(Props);
        }

        if(mouseX > 273 && mouseX < 468 &&
        mouseY > 369 && mouseY < 428){
            currentPage = 7
            Sound = Sound + 4;
            console.log(Sound);
        }
    }
    else if (currentPage == 7){
        if(mouseX > 33 && mouseX < 228 &&
        mouseY > 271 && mouseY < 332){
            currentPage = 8
            Props = Props + 3;
            console.log(Props);
        } 

        if(mouseX > 273 && mouseX < 468 &&
        mouseY > 269 && mouseY < 332){
            currentPage = 8
            Sound = Sound + 2;
            console.log(Sound);
        }
    
        if(mouseX > 33 && mouseX < 228 &&
        mouseY > 369 && mouseY < 428){
            currentPage = 8
            Lights = Lights + 1;
            console.log(Lights);
        }

        if(mouseX > 273 && mouseX < 468 &&
        mouseY > 369 && mouseY < 428){
            currentPage = 8
            Costumes = Costumes + 4;
            console.log(Costumes);
        }
    }
    else if (currentPage == 8){
        if(mouseX > 33 && mouseX < 228 &&
        mouseY > 271 && mouseY < 332){
            currentPage = 9
            Lights = Lights + 2;
            console.log(Lights);
        } 

        if(mouseX > 273 && mouseX < 468 &&
        mouseY > 269 && mouseY < 332){
            currentPage = 9
            Props = Props + 1;
            console.log(Props);
        }
    
        if(mouseX > 33 && mouseX < 228 &&
        mouseY > 369 && mouseY < 428){
            currentPage = 9
            Sound = Sound + 4;
            console.log(Sound);
        }

        if(mouseX > 273 && mouseX < 468 &&
        mouseY > 369 && mouseY < 428){
            currentPage = 9
            Costumes = Costumes + 3;
            console.log(Costumes);
        }
    }
    else if (currentPage == 9){
        if(mouseX > 128 && mouseX < 326 && mouseY > 334 && mouseY < 400
        && Sound > Lights && Sound > Costumes && Sound > Props){
            currentPage = 10
        } 
        if(mouseX > 128 && mouseX < 326 && mouseY > 334 && mouseY < 400
        && Lights > Sound && Lights > Costumes && Lights > Props){
            currentPage = 11
        } 
         if(mouseX > 128 && mouseX < 326 && mouseY > 334 && mouseY < 400
        && Costumes > Sound && Costumes > Lights && Costumes > Props){
            currentPage = 12
        } 
         if(mouseX > 128 && mouseX < 326 && mouseY > 334 && mouseY < 400
        && Props > Sound && Props > Costumes && Props > Lights){
            currentPage = 13
        } 
    }
}