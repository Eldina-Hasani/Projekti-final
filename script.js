/*var i=0;
var imazhet=[
"cover4.png",
"finalmain2.png",
"G-class.jpeg"

];

function ndrroImg(){
  document.getElementById('slideshow').src=imazhet[i];
  if(i<imazhet.length-1){
    i++;
  }else {
    i=0;
  }
}

window.addEventListener('load',ndrroImg);*/

var i = 0;
var slides = document.getElementsByClassName("slide");

function shfaqSlide() {
    for (var j = 0; j < slides.length; j++) {
        slides[j].style.display = "none";
    }
    slides[i].style.display = "block";
}

function ndrroImg() {
    if (i < slides.length - 1) {
        i++;
    } else {
        i = 0;
    }
    shfaqSlide();
}

window.addEventListener("load", shfaqSlide);
//var timer = setInterval(ndrroImg, 4000);

function ndrroMeKlik() {
    ndrroImg();
    //clearInterval(timer);
    //timer = setInterval(ndrroImg, 4000);
}
