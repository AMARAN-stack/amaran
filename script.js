/* smooth scrolling for links */

document.querySelectorAll("a[href^='#']").forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault()

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior: "smooth"

        })

    })

})



/* fade animation */

const sections = document.querySelectorAll("section")

function reveal() {

    sections.forEach(sec => {

        const top = sec.getBoundingClientRect().top

        if (top < window.innerHeight - 120) {

            sec.style.opacity = "1"
            sec.style.transform = "translateY(0)"

        }

    })

}

window.addEventListener("scroll", reveal)
/* falling leaves */
function createLeaf() {

    const leaf = document.createElement("img")

    leaf.src = "leaf.png"

    leaf.classList.add("leaf")

    leaf.style.left = Math.random() * 100 + "vw"

    /* slower animation */

    leaf.style.animationDuration = 10 + Math.random() * 8 + "s"

    document.body.appendChild(leaf)

    setTimeout(() => {
        leaf.remove()
    }, 18000)

}

/* fewer leaves */

setInterval(createLeaf, 2500)
window.addEventListener("scroll", () => {

    const scroll = window.scrollY

    const hero = document.querySelector(".hero")

    hero.style.backgroundPositionY = scroll * 0.5 + "px"

})
const canvas = document.getElementById("cosmicSky")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

let stars = []

for (let i = 0; i < 120; i++) {

    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2
    })

}

function drawStars() {

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    ctx.fillStyle = "white"

    stars.forEach(star => {

        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fill()

        star.y += 0.2

        if (star.y > canvas.height) {
            star.y = 0
        }

    })

    requestAnimationFrame(drawStars)

}

drawStars()
document.addEventListener("mousemove", (e) => {

    const leaves = document.querySelectorAll(".leaf")

    leaves.forEach(leaf => {

        let moveX = (e.clientX / window.innerWidth) * 10

        leaf.style.transform =
            "translateX(" + moveX + "px)"

    })

})