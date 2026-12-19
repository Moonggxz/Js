
const menu = document.getElementById('menub')
const menubar = document.querySelector('nav')

menu.addEventListener('click', () => {
    if (menubar.style.display === 'none' || menubar.style.display === '') {

        menubar.style.display = 'flex'
        menubar.classList.toggle('allowed')

    } else {
        menubar.style.display = 'none'
        menubar.classList.toggle('allowed')
    }
})


