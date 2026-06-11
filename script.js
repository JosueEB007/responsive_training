const mainMenu = document.querySelector('.humberger')
const openMenu = document.querySelector('.navigation_link')

mainMenu.addEventListener('click', () => {
    openMenu.classList.toggle('mobile')
    //document.querySelector('.mobile').style.display = 'block';
    //document.querySelector('.menu_b').style.display = 'block'
} )
