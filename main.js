

const img = document.querySelectorAll('img')

for (let i = 0; i < img.length; i++) {
  img[i].addEventListener('mouseenter', () => {
    img[i].classList.add('grayscale')
  })

  img[i].addEventListener('mouseleave', () => {
    img[i].classList.remove('grayscale')
  })
}





window.addEventListener('keydown', (event) => {
  if (event.key === '1') {
    document.body.classList.add('theme1')
  }
  else if (event.key === '2') {
    document.body.classList.add('theme2')
  }
  else if (event.key === '3') {
    document.body.classList.add('theme3')
  }
  else if (event.key === 'Escape') {
    document.body.classList.remove('theme1', 'theme2', 'theme3')
  }
})





const input = document.querySelector('#full_name')
const button = document.querySelector('button')

input.addEventListener('input', (event) => {
  event.target.value = event.target.value.toUpperCase()
  if (event.target.value.length > 5) {
    button.disabled = false
  } else {
    button.disabled = true
  }
})



const result = document.querySelector('#submitResult')

button.addEventListener('click', (event) => {
  event.preventDefault()
  result.textContent = input.value + " başarı ile kaydedildi."
  input.value = ""
  button.disabled = true
})