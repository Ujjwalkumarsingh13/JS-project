const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function firstPage(){
    var tl = gsap.timeline();

    tl.from("#nav",{
        y: '-10',
        opacity:0,
        duration :1.5,
        ease: Expo.easeInOut
    })
    .to(".boundingelem",{
        y: 0,
        ease: Expo.easeInOut,
        duration : 2,
        delay :-1,
        stagger:.2
    })
    .from("#herofooter",{
        y:-10,
        opacity:0,
        duration : 1.5,
        delay :-1,
        ease:Expo.easeInOut,
    })
}

//jab mouse move ho to humlog skew kar paaye or max skew or min skew define kar paye
var timeout;

function circleChaptaKaro(){
    //define default scale value
    var xscale = 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;

    window.addEventListener("mousemove",function(dets){
        clearTimeout(timeout);
        // var xdiff = dets.clientX - xprev;
        // var ydiff = dets.clientY - yprev;

        xscale = gsap.utils.clamp(.8, 1.2, dets.clientX - xprev);
        yscale = gsap.utils.clamp(.8, 1.2, dets.clientY - yprev);

        xprev = dets.clientX;
        yprev = dets.clientY;

        circleMouseFollower(xscale, yscale);

        timeout = setTimeout(function(){
            document.querySelector("#minicircle").style.transform =`translate(${dets.clientX}px, ${dets.clientY}px) scale(1, 1)`;
        }, 100)
    });
}

circleChaptaKaro();

function circleMouseFollower(xscale, yscale){
    window.addEventListener("mousemove",function(dets){
        document.querySelector("#minicircle").style.transform =`translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale}, ${yscale})`;
    })
}
circleMouseFollower();
firstPage();

/* teeno elemnt to select karo, uske baad teeno par ek mousemove lagao, jab mouse move ho to
   ye pata karo ki mouse kaha par hai, jiska mtlab hai mouse ki x and y position pata karo, ab
   mouse ki x y position ke badle us image ko show karo, move karte waqt rotate karo, and jaise
   jaise mouse tez chale waise waise rotation bhi tez ho jaye.
*/
// document.querySelectorAll(".elem").forEach(function(elem){
//     var rotate = 0;
//     var diffrot = 0;

//     elem.addEventListener("mousemove", function(dets){
//         var diff = dets.clientY - elem.getBoundingClientRect().top;
//         diffrot = dets.clientX - rotate;
//         rotate = dets.clientX;
//         gsap.to(elem.querySelector("img"),{
//             opacity:1,
//             ease: "power1.out", 
//             top: diff,
//             left : dets.clientX,
//             rotate : gsap.utils.clamp(-20,20, diffrot)
//         });
//     });
// });

////////////////////
// document.querySelectorAll(".elem").forEach(function (elem) {
//   const image = elem.querySelector("img");
     
//   elem.addEventListener("mousemove", function (dets) {
//     const rect = elem.getBoundingClientRect();
//     const x = dets.clientX - rect.left;
//     const y = dets.clientY - rect.top;

//     gsap.to(image, {
//       opacity: 1,
//       top: y,
//       left: x,
//       ease: "power1.out",
//       duration: 0.2,
//     });
//   });

//   elem.addEventListener("mouseleave", function () {
//     gsap.to(image, {
//       opacity: 0,
//       duration: 0.3,
//       ease: "power1.out",
//     });
//   });
// });

///////////////////////////////////////////////////

document.querySelectorAll(".elem").forEach(function(elem){
    let lastX = 0;
    let lastY = 0;

    const image = elem.querySelector("img");

    elem.addEventListener("mousemove", function(e){
        const rect = elem.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Mouse movement delta
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;

        // Rotation based on mouse movement
        const rotateY = gsap.utils.clamp(-20, 20, -dx / 2); // left/right
        const rotateX = gsap.utils.clamp(-20, 20, dy / 2);   // up/down

        gsap.to(image, {
            opacity: 1,
            top: y,
            left: x,
            rotationX: rotateX,
            rotationY: rotateY,
            transformPerspective: 500,
            ease: "power1.out",
            duration: 0.2
        });

        lastX = e.clientX;
        lastY = e.clientY;
    });

    elem.addEventListener("mouseleave", function(){
        gsap.to(image, {
            opacity: 0,
            rotationX: 0,
            rotationY: 0,
            ease: "power1.out",
            duration: 0.2
        });
    });
});
