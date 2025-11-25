$(document).ready(function(){
    let imgs=['banner1.png','banner2.png','banner3.png'];
    let i=0;
    setInterval(()=>{
        i=(i+1)%imgs.length;
        $('#banner-img').fadeOut(500, function(){
            $(this).attr('src', imgs[i]).fadeIn(500);
        });
    },2000);
});
