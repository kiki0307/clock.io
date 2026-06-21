//Name:kiki seah
//Date:27/11/2019
//Description: Weather app . Get to know the weather before your flight.


var city1URL =
   "https://api.openweathermap.org/data/2.5/weather?q=London&APPID=dd34e0503b630f479c1758f6fecd5c85&units=metric";

 var city2URL =
   "https://api.openweathermap.org/data/2.5/weather?q=Paris&APPID=dd34e0503b630f479c1758f6fecd5c85&units=metric";

var city3URL =
   "https://api.openweathermap.org/data/2.5/weather?q=Berlin&APPID=dd34e0503b630f479c1758f6fecd5c85&units=metric";

var img;
var img2
var img3
var img4
var img5

var city1Object = {};
var city2Object = {};
var city3Object = {};

var homePage = 1;
var londonPage = 0;
var parisPage = 0;
var berlinPage = 0;

function preload() {
  
  loadJSON(city1URL, city1Data);
   loadJSON(city2URL, city2Data);
  loadJSON(city3URL, city3Data); 
  
  img = loadImage(
    "https://raw.githubusercontent.com/kiki0307/js/master/transport-airplane-takeoff-icon--android-iconset--icons8-2.png"
  );

  img2 = loadImage(
    "https://raw.githubusercontent.com/kiki0307/js/master/Untitled-1-01.png"
  );
  
   img3 = loadImage(
    "https://raw.githubusercontent.com/kiki0307/js/master/weather%20app-01.png"
  );
  
   img4 = loadImage(
    "https://raw.githubusercontent.com/kiki0307/js/master/weather%20app%20berlin-01.png"
  );
  
   img5 = loadImage(
    "https://raw.githubusercontent.com/kiki0307/js/master/59-596060_barcode-clipart-number-transparent-transparent-clip-art-bar.png"
  );

}

function setup() {
    createCanvas(600, 1000);
  background('#05022D');
}

function draw() {
    
 console.log(mouseX,mouseY);
 
  mainMenu();
  
 
}

function home() {
  background('#05022D');
  
 textAlign(LEFT) 
  
  noStroke();
	fill("white");
  rect(50,190,500,180);
  rect(50,410,500,180);
  rect(50,630,500,180);
  
   stroke('#05022D');
  strokeWeight(22);
  point(50,280);
  point(50,500);
  point(50,720);
  point(550,280);
  point(550,500);
  point(550,720);
  
  stroke("black");
  strokeWeight(5);
  line(170, 240, 250, 240);
  line(350, 240, 430, 240);
  line(170, 460, 250, 460);
  line(350, 460, 430, 460);
  line(170, 680, 250, 680);
  line(350, 680, 430, 680);
  noStroke();
  
 image(img, 275, 220, 50, 40);  
  image(img, 275, 440, 50, 40);   
  image(img, 275, 660, 50, 40);   
  
  fill("black")
   textSize(40);
  textFont("Rubik");
  text("KUL", 80, 250);
   text("LHR", 440, 250);
   text("KUL", 80, 470);
   text("CDG", 440, 470);
     text("KUL", 80, 690);
   text("BER", 440, 690);
  
   noStroke();
  fill('white');
  textSize(25);
  textFont("Roboto Condensed");
  text('Click on the flight ticket to check the weather', 90, 920);
  text('Pressed V back to homepage', 150, 950); 
  
  
}

function mainMenu(){
  //   ticket
  if(homePage == 1)
    home();
  
    if
     ( mouseIsPressed &&
       ( mouseX > 53 && 
     mouseX < 543 &&
     mouseY > 192 &&
     mouseY < 364)   ) {
       
       londonPage = 1;
       parisPage = 0;
       berlinPage = 0;
       
     }
  
  if
     ( mouseIsPressed &&
       ( mouseX > 55 && 
     mouseX < 543 &&
     mouseY > 416 &&
     mouseY < 582)   ) {
       
       londonPage = 0;
       parisPage = 1;
       berlinPage = 0;
       
     }
  
  if
     ( mouseIsPressed &&
       ( mouseX > 57 && 
     mouseX < 541 &&
     mouseY > 632 &&
     mouseY < 802)   ) {
       
       londonPage = 0;
       parisPage = 0;
       berlinPage = 1;
       
     }

  if ( londonPage == 1){
      london();
      } else if ( parisPage == 1){
      paris();
      } else  if ( berlinPage == 1){
       berlin();
      } 
}

function london(){
   background('#05022D');
  
   image(img2, 50, 160, 500, 685);  
   image(img5, 130, 740, 350, 98);  
  
  //   london weather information
   fill('black');
  textSize(35);
  textFont("Alata");
  textAlign(CENTER);
  text(city1Object.name, 290, 615);
  textSize(55);
  text( city1Object.temp.toFixed(0) + "°C", 470, 610);
  textSize(30);
   textFont("Rubik");
  text(city1Object.forecast, 290, 640);
  text("Min: " + city1Object.temp_min.toFixed(0) + "°C", 290, 670);
  text("Max: " + city1Object.temp_max.toFixed(0) + "°C", 290,700);
  
   stroke('#05022D'); 
  strokeWeight(22);
  point(50,720);
  point(550,720);
//  SMALL 
  strokeWeight(5);
  point(80,720);
  point(100,720);
 point(120,720); 
  point(140,720);
  point(160,720);
  point(180,720);
  point(200,720);
  point(220,720);
  point(240,720);
  point(260,720);
  point(280,720);
  point(300,720);
  point(320,720);
  point(340,720);
  point(360,720);
  point(380,720);
  point(400,720);
   point(420,720);
  point(440,720);
  point(460,720);
  point(480,720);
   point(500,720);
   point(520,720);
  
} 

function paris(){
   background('#05022D');
image(img3, 50, 160, 500, 685);  
  image(img5, 130, 740, 350, 98); 

 fill('black');
  textSize(35);
  textFont("Alata");
  textAlign(CENTER);
  text(city2Object.name, 290, 615);
  textSize(55);
  text( city2Object.temp.toFixed(0) + "°C", 470, 610);
  textSize(30);
   textFont("Rubik");
  text(city2Object.forecast, 290, 640);
  text("Min: " + city2Object.temp_min.toFixed(0) + "°C", 290, 670);
  text("Max: " + city2Object.temp_max.toFixed(0) + "°C", 290,700);
  
    stroke('#05022D'); 
  strokeWeight(22);
  point(50,720);
  point(550,720);
  
  //  SMALL 
  strokeWeight(5);
  point(80,720);
  point(100,720);
 point(120,720); 
  point(140,720);
  point(160,720);
  point(180,720);
  point(200,720);
  point(220,720);
  point(240,720);
  point(260,720);
  point(280,720);
  point(300,720);
  point(320,720);
  point(340,720);
  point(360,720);
  point(380,720);
  point(400,720);
   point(420,720);
  point(440,720);
  point(460,720);
  point(480,720);
   point(500,720);
   point(520,720);
  
} 

function berlin(){
   background('#05022D');
  
  image(img4, 50, 160, 500, 685);
    image(img5, 130, 740, 350, 98); 
  
  fill('black');
  textSize(35);
  textFont("Alata");
  textAlign(CENTER);
  text(city3Object.name, 290, 615);
  textSize(55);
  text( city3Object.temp.toFixed(0) + "°C", 470, 610);
  textSize(30);
   textFont("Rubik");
  text(city3Object.forecast, 290, 640);
  text("Min: " + city3Object.temp_min.toFixed(0) + "°C", 290, 670);
  text("Max: " + city3Object.temp_max.toFixed(0) + "°C", 290,700);
 
    stroke('#05022D'); 
  strokeWeight(22);
  point(50,720);
  point(550,720);
  
  //  SMALL 
  strokeWeight(5);
  point(80,720);
  point(100,720);
 point(120,720); 
  point(140,720);
  point(160,720);
  point(180,720);
  point(200,720);
  point(220,720);
  point(240,720);
  point(260,720);
  point(280,720);
  point(300,720);
  point(320,720);
  point(340,720);
  point(360,720);
  point(380,720);
  point(400,720);
   point(420,720);
  point(440,720);
  point(460,720);
  point(480,720);
   point(500,720);
   point(520,720);
  
}

function city1Data(data) {
  //console.log(data)
  city1Object = {
    name: data.name,
    forecast: data.weather[0].description,
    icon: data.weather[0].icon,
    id: data.weather[0].id,
    temp: data.main.temp,
    temp_min: data.main.temp_min,
    temp_max: data.main.temp_max
  };
}

function city2Data(data) {
  city2Object = {
    name: data.name,
    forecast:     data.weather[0].description,
    icon: data.weather[0].icon,
    id: data.weather[0].id,
    temp: data.main.temp,
    temp_min: data.main.temp_min,
    temp_max: data.main.temp_max
  };
}

function city3Data(data) {
    city3Object = {
    name: data.name,
    forecast: data.weather[0].description,
    icon: data.weather[0].icon,
    id: data.weather[0].id,
    temp: data.main.temp,
    temp_min: data.main.temp_min,
    temp_max: data.main.temp_max
  };
  
}

  function keyTyped() {
  if (key == "V") {
     londonPage = 0;
     firstPage = 1;
     berlinPage = 0;
     parisPage = 0;
    }
   
  }