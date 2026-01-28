
let allli = [...document.querySelectorAll('.tab-heading li')]

function onheading(eve) {
 let clssli = document.querySelector('.tab-heading .active')
clssli.classList.remove('active')
eve.target.classList.add('active')

  let cardid = eve.target.getAttribute('data-id')
  let getcardactive = document.querySelector('.card-tab .card.active')
  getcardactive.classList.remove('active')
  document.getElementById(cardid).classList.add('active')
}

allli.forEach(ele =>{
 ele.addEventListener('click', onheading)
})  
    
