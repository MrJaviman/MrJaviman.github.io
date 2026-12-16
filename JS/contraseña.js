const input = document.querySelector('#password')
const button = document.querySelector('.btnPassword')
const contenedor = document.querySelector('.passwordFeed')
const mayus = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I",
  "J", "K", "L", "M", "N", "O", "P", "Q", "R",
  "S", "T", "U", "V", "W", "X", "Y", "Z"
]
const minus = [
  "a", "b", "c", "d", "e", "f", "g", "h", "i",
  "j", "k", "l", "m", "n", "o", "p", "q", "r",
  "s", "t", "u", "v", "w", "x", "y", "z"
]
const simbolos = ["!", "@", "#", "$", "%", "^", "&","*","(", ")", "-", "_", "=", "+"]
const numeros = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
const todos = [...mayus, ...minus, ...simbolos, ...numeros]

button.addEventListener('click', (e) => {
    const passwordValue = Number(input.value)
    if (isNaN(passwordValue) || passwordValue < 12 || passwordValue > 50) {
        contenedor.textContent = 'La contraseña debe tener entre 12 y 50 caracteres'
        return
    } 

    const cuatroFantasticos = [caracterAleatorio(mayus), caracterAleatorio(minus), caracterAleatorio(simbolos), caracterAleatorio(numeros)]

    for (let i = 0; i < passwordValue -4; i++) {
      const caracter = caracterAleatorio(todos)
      cuatroFantasticos.push(caracter)
    }

    const passwordFinal = cuatroFantasticos.sort(() => Math.random() - 0.5).join('')
    contenedor.textContent = `${passwordFinal}`
})

function caracterAleatorio(lista) {
    const random = Math.floor(Math.random() * lista.length)
    return lista[random]
}