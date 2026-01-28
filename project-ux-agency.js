function loco(){
    const scroll = new LocomotiveScroll({
    el: document.querySelector('.main'),
    smooth: true
});
}
loco()
function navAnimation(){
    let nav = document.querySelector(".nav")
    let page1h1 = document.querySelector(".page1 h1")

    nav.addEventListener("mouseenter",function(){
        let tl = gsap.timeline()

        tl.to(".nav-bottom", {
            height: "24vh",
            duration: 0.5
        })
        tl.to(".nright h5", {
            display: "block",
            duration: 0.1,
            delay: -.5
        })
        tl.to(".nright h5 span", {
            y: 0,
            stagger: {
                amount: 0.5
            },
            delay: -.5,
        })
    })
    nav.addEventListener("mouseleave",function(){
        let tl = gsap.timeline()
        tl.to(".nright h5 span", {
            y: 40,
            stagger: {
                amount: 0.2
            },
            delay: -.4,
        })
        tl.to(".nright h5", {
            display: "none",
            duration: 0.1
        })
        tl.to(".nav-bottom", {
            height: 0,
            duration: 0.5
        })
    })
}
navAnimation()
