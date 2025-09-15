
var now =  new  Date();

var  nowMilli =  now.getTime();

var birthday  =  new  Date("21  sep 2025");

var birthdayMilli  =  birthday.getTime()


var remainimgTime =  birthdayMilli - nowMilli;


var days = Math.floor(remainimgTime / (1000 * 60 * 60 * 24))


var hours = Math.floor(remainimgTime % (1000 * 60 * 60 * 24) / (1000 * 60 * 60));

var minutes = Math.floor(((remainimgTime % (1000 * 60 * 60 * 24) ) % (1000 * 60 * 60)) / (1000 * 60))


var seconds = Math.floor((remainimgTime % (1000 * 60 * 60 * 24))  % (1000 * 60 * 60) % (1000 * 60) / 1000)

// console.log(seconds);



document.getElementById("days").innerHTML= "<h1>"+ days + "</h1>";

document.getElementById("hours").innerHTML= "<h1>"+ hours + "</h1>";

document.getElementById("minutes").innerHTML= "<h1>"+ minutes + "</h1>";

document.getElementById("seconds").innerHTML= "<h1>"+ seconds + "</h1>";



