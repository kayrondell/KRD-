let ul = document.querySelector('nav .ul');//está referenciando a ul do html na linha 24

function openMenu(){
    ul.classList.add('open');   //referenciando a .ul.open
}

function closeMenu(){
    ul.classList.remove('open');
}