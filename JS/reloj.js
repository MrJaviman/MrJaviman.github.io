const contador = document.querySelector('.contadorHora')
const fecha = document.querySelector('.contadorFecha')
const frase = document.querySelector('.fraseReloj')
function editarNumero (numero) {
    if (numero < 10) {
        return '0' + numero
    }
    return numero
}

function fraseHora (horas, minutos) {
    const minutosTotales = horas * 60 + minutos
    if (minutosTotales === 0 || minutosTotales >= 22 * 60 + 1) {
        return 'Buenas noches, es hora de pensar en parar y descansar.'
    } else if (minutosTotales>= 1 && minutosTotales <= 420) {
        return 'Es hora de descansar. Apaga y sigue mañana.'
    } else if ( minutosTotales >= 421 && minutosTotales <= 720) {
        return 'Buenos días, desayuna fuerte y a darle al código.'
    } else if (minutosTotales >= 721 && minutosTotales <= 840) {
        return'Echa un rato más pero no olvides comer.'
    } else if (minutosTotales >= 841 && minutosTotales <= 960) {
        return ('Espero que hayas comido.')
    } else if (minutosTotales >= 961 && minutosTotales <= 1080) {
        return ('Buenas tardes, el último empujón.')
    } else {return ('Esto ya son horas extras, ... piensa en parar pronto.')
    }

}

function actualizarReloj () {
    const ahora = new Date()
    const horas = ahora.getHours()
    const minutos = ahora.getMinutes()
    const segundos = ahora.getSeconds()
    const dia = ahora.getDate()
    const mes = ahora.getMonth() +1
    const anio = ahora.getFullYear()

    const horasEdit = editarNumero(horas)
    const minutosEdit = editarNumero(minutos)
    const segundosEdit = editarNumero(segundos)
    const diaEdit = editarNumero(dia)
    const mesEdit = editarNumero(mes)

    contador.textContent =`${horasEdit}:${minutosEdit}:${segundosEdit}`
    fecha.textContent = `${diaEdit}/${mesEdit}/${anio}`
    frase.textContent = fraseHora (horas,minutos)
}

actualizarReloj()
setInterval(actualizarReloj, 1000)