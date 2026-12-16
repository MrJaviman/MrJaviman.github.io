const inputUrl = document.querySelector('#url')
const inputTag = document.querySelector('#tag')
const btnEnlaces = document.querySelector('.btnEnlaces')
const enlacesList = document.querySelector('.enlacesList')
const clave = 'enlaces'
let enlaces = []
const enlacesGuardados = localStorage.getItem(clave)

if (enlacesGuardados !== null) {
    enlaces = JSON.parse(enlacesGuardados)
}

function guardarEnlaces () {
localStorage.setItem(clave, JSON.stringify(enlaces))
}

function pintarEnlace (enlace) {
    const plantilla = `
    <li>
        <a href='${enlace.url}' target='_blank' rel='noopener noreferrer'>${enlace.nombre}</a>
        <button class='btnEliminar' data-id='${enlace.id}'>x</button>
    </li>`

    enlacesList.insertAdjacentHTML('beforeend', plantilla)
}

btnEnlaces.addEventListener('click',() => {
        let urlValue = inputUrl.value.trim()
        const tagValue = inputTag.value.trim()

        if (urlValue === ''|| tagValue === '') {
            return
        }

        if (!urlValue.startsWith('http://') && !urlValue.startsWith('https://')) {
            urlValue = 'https://' + urlValue
        }

        const tagPropiedades = {
            id: Date.now(),
            url: urlValue,
            nombre: tagValue
        }

        enlaces.push(tagPropiedades)
        guardarEnlaces()
        pintarEnlace(tagPropiedades)

        inputTag.value=''
        inputUrl.value=''
    })

enlacesList.addEventListener('click', (e) => {
    if (e.target.classList.contains('btnEliminar')) {
        const idEliminado = Number(e.target.dataset.id)
        enlaces = enlaces.filter((enlace) => enlace.id !== idEliminado)
        guardarEnlaces()
        e.target.closest('li').remove()
    }
})

enlaces.forEach((enlace) => pintarEnlace(enlace)) 