const menu = document.getElementById('menub')
const menubar = document.querySelector('nav')
const start = document.querySelector('#start')
const stop = document.querySelector('#stop')
const restart = document.getElementById('restart')
const luck = document.querySelector('#lucky')


menu.addEventListener('click', () => {
    if (menubar.style.display !== 'flex') {

        menubar.style.display = 'flex'

    } else {
        menubar.style.display = 'none'
    }
})

function ajustarMenu() {
    if (window.innerWidth >= 769) {
        menubar.style.display = 'flex'

    } else {menubar.style.display = 'none'}

}

window.addEventListener('load', ajustarMenu)
window.addEventListener('resize', ajustarMenu)


let interval
let timesec = 0

let sec = document.getElementById('sec')
let min = document.getElementById('min')
let hour = document.querySelector('#hour')


start.addEventListener('click', function showTime() {
    clearInterval(interval)

    

    interval = setInterval(function() {
        timesec += 1 

        let h = Math.floor(timesec / 3600)
        let m = Math.floor((timesec % 3600) / 60)
        let s = timesec % 60

        hour.innerHTML = h < 10 ? `0${h}` : h
        min.innerHTML = m < 10 ? `0${m}` : m
        sec.innerHTML = s < 10 ? `0${s}` : s


    }, 1000)

})


stop.addEventListener('click', function stop() {
    clearInterval(interval)
})

restart.addEventListener('click', function restart() {

    let allow = confirm('Deseja realmente apagar o timer ?')

    if (allow) {

        clearInterval(interval)
        timesec = 0
        sec.innerHTML = '00'
        min.innerHTML = '00'
        hour.innerHTML = '00'

    }

})

luck.addEventListener('click', function randomNumber() {
    let random = Math.random()
    while (random % 1 !== 0) {
        random = Math.random()
    } 
    timesec = random
    alert('Agora começe o timer')
})
