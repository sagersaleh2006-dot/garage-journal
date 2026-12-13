/* BILDSPEL
   Splide används för att skapa ett bildspel
   där besökaren kan växla mellan bilprojekten */


document.addEventListener('DOMContentLoaded', function () {

    new Splide('.splide', {

        
        type: 'loop',

       
        perPage: 1,

        
        autoplay: false,

        
        pagination: true,

       
        arrows: true

    }).mount();

});


