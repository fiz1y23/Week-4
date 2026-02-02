/*
For this exercise, I tried using stochastic techiniques to create small animations to a graphic design. I decided to use this technique as I found the grainy quality to be very reminiscent of risograph or screen printing. I wanted to hence achieve a similar effect by playing with overlap, density, and fading. 

I used random distributions for the wavy lines, and a Gaussian distribution for the background for contrast. 

As for the circle, I found that a random distribution through -1 and 1 already had a natural bias towards the more central values around 0, causing an uneven spot in the centre. However, I wanted a more even grain, hence I applied a biased distribution away from the centre (closer to the value of 1) to calibrate it. 

For the square, I applied a random distribution to the base shape, but added a bottom left corner bias shadow over it to create an illusion of the tilt caused by the weight of the shadow. 

Finally, for the blue rectangle. I applied a bottom bias distribution to create a fade effect. 

Moving on, I could improve in making the sketch more dynamic, in which one distribution could transition into another.

Overall, I was very surprised at the effectiveness of stochastic techiniques to create visual texture and interest and I would definitely use this method for graphic design projects and many other things in the future. 
*/

function setup() {
    createCanvas(512, 512);
    frameRate(20);
    noFill();
}

function draw() {
    background(245, 245, 245);

    // background
    stroke(0);
    var standardDeviation = 400;
    for (var i = 0; i < 5000; i++) {
        var backDist = randomGaussian(0, standardDeviation);
        var b = createVector(backDist, random(-height, height));
        point(b.x, b.y);
    }

    // circle
    stroke(1 ,1 , 5);
    translate(width / 5, height / 4);
    for (var i = 0; i < 5; i++) {
        var cirDist = (max(random(0, 1), random(0, 1)) * width) / 10;
        var angle = random(0, PI * 2);
        var c = createVector(cos(angle), sin(angle));
        c.x *= 2.5;
        c.mult(cirDist);
        point(c.x, c.y);
    }

stroke(36, 157, 148); // Your green color
    for (var i = 0; i < 10000; i++) {
        // Define the bounds: random(min, max)
        var x = random(150, 350); 
        var y = random(150, 350);
        point(x, y);
    }

    // square
   stroke(36, 157, 148);
    let boxX = 150;
    let boxY = 150;
    let boxSize = 200;

    for (var i = 0; i < 5000; i++) {
        var x = random(boxX, boxX + boxSize);
        var y = random(boxY, boxY + boxSize);
        point(x, y);
    }
    
    //EYES
    push();
    translate(boxX + 60, boxY + 70); // Positioned relative to the box
    drawEye(30); 
    pop();

    push();
    translate(boxX + 140, boxY + 70); // Positioned relative to the box
    drawEye(30);
    pop();

// A quick helper function to keep your original circle logic clean
function drawEye(radius) {
    for (var i = 0; i < 4000; i++) {
        // Your specific max() distribution logic
        var cirDist = (max(random(0, 1), random(0, 1)) * radius);
        var angle = random(0, TWO_PI);
        var c = createVector(cos(angle), sin(angle));
        c.mult(cirDist);
        point(c.x, c.y);
    }
}
    

    // wave black
    push();
    stroke(0);
    translate(0, height * 1.1 );
    var amp = 40;
    for (var i = 0; i < 3000; i++) {
        var waveX = random(0, width);
        var waveY = cos((waveX / width) * PI * 4) * amp;
        waveY += random(-10, 10);
        point(waveX, waveY);
    }
    pop();

    // wave yellow
    push();
    stroke(5 , 200, 500);
    translate(0, height / 2);
    var amp =1;
    for (var i = 0; i < 8000; i++) {
        var waveX = random(0, width);
        var waveY = cos((waveX / width) * PI * 2) * amp;
        waveY += random(-3, 2);
        point(waveX, waveY);
    }
    pop();
}
3