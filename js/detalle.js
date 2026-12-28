'use strict';

//1. Cuando hago CLICK en CUALQUIER .Button-m

    //TODOS .Button-m le REMOVE isActive
    //TODOS .Accordion-section le REMOVE isOpen
    //TODOS .Icon-m le REMOVE isActive

//handler: quitarActivos
/*  buttons.forEach((_,i)=>{
        buttons[i].classList.remove(`isActive`)
    })

    sections.forEach((_,i)=>{
        sections[i].classList.remove(`isOpen`)
    })

    iconMs.forEach((_,i)=>{
        iconMs[i].classList.remove(`isActive`)
    })
}) */

//2. Cuando hago CLICK en CUALQUIER .Button-m

    //.Button-m con MISMO INDEX le ADD isActive
    //.Accordion-section con MISMO INDEX le ADD isOpen
    //.Icon-m con MISMO INDEX le ADD isOpen

//handler: abrirAcordeon
/*  buttons[i].addEventListener(`click`, ()=>{
        quitarActivos()
        buttons[i].classList.add(`isActive`)
        sections[i].classList.add(`isOpen`)
        iconMs[i].classList.add(`isActive`)
    })
}) */


/* SOLUCIÓN **********/

(()=>{
    const accordion = document.querySelector(`.Body-accordion`)
    const buttons = accordion.querySelectorAll(`.Button-m`)
    const sections = accordion.querySelectorAll(`.Accordion-section`)
    const iconMs = accordion.querySelectorAll(`.Icon-m`)

    const quitarActivos = ()=>{
        buttons.forEach((_,i)=>{
            buttons[i].classList.remove(`isActive`)
        })
        sections.forEach((_,i)=>{
            sections[i].classList.remove(`isOpen`)
        })
        iconMs.forEach((_,i)=>{
            iconMs[i].classList.remove(`isActive`)
        })
    }
    const abrirAcordeon = ((_,i)=>{
        buttons[i].addEventListener(`click`, ()=>{
            quitarActivos()
            buttons[i].classList.add(`isActive`)
            sections[i].classList.add(`isOpen`)
            iconMs[i].classList.add(`isActive`)
        })
    })

    buttons.forEach( abrirAcordeon )
})();