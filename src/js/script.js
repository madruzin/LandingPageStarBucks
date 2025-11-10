//capiturando os botões 
const mobileBtn = document.querySelector('.btn-mobile');
const navLinks = document.getElementById('nav-links');
const Icon = document.querySelector('.btn-mobile i');

mobileBtn.addEventList('click', () =>{
    navLinks.classList.toggle('show');
    Icon.classList.toggle('fa-times');
    Icon.classList.toggle('fa-bars');
})

window.addEventListener('scroll',()=>{
    const header = document.getElementById('header');

    if(window.scrollY> 0){
        header.style.boxShadow = '0 4px 10px rgba(0.0.0,0.1)';
    }else{
        header.style.boxShadow = 'none'
    }
})