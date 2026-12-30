'use strict';

/* ACTION BUTTON - DROP ***********/

//1. Cuando hago CLICK en .Btns--drop

    //.Icon-m le TOGGLE isActive
    //.Drop-info le TOGGLE isOpen

// handler: toggleDrop
/*
    iconM.classList.toggle(`isActive`)
    dropInfo.classList.toggle(`isOpen`)
*/

//2. Cuando hago CLICK en .Btns--drop

    //.Icon-m le TOGGLE isActive

    //si .Drop-info SÍ contiene isOpen
        //.Drop-info le REMOVE isOpen

    //si .Drop-info NO cotiene isOpen
        //.Drop-info le ADD isOpen

// handler: condicionalDrop
/*
    iconM.classList.toggle(`isActive`)

    if (dropInfo.classList.contains(`isOpen`)) {

        dropInfo.classList.remove(`isOpen`)

    } else{

        dropInfo.classList.add(`isOpen`)
    }
*/


/* SOLUCIÓN **********/


(()=>{
    const drop = document.querySelector(`.Drop`)
    const btnsDrop = drop.querySelector(`.Btns--drop`)
    const iconM = btnsDrop.querySelector(`.Icon-m`)
    const dropInfo = drop.querySelector(`.Drop-info`)

    const toggleDrop = ()=>{
        iconM.classList.toggle(`isActive`)
        dropInfo.classList.toggle(`isOpen`)
    }
    const condicionalDrop = ()=>{
        iconM.classList.toggle(`isActive`)

        if(dropInfo.classList.contains(`isOpen`)){
            dropInfo.classList.remove(`isOpen`)
        }else{
            dropInfo.classList.add(`isOpen`)
        }
    }

    /* 1. */ btnsDrop.addEventListener(`click`, toggleDrop)
    /* 2. btnsDrop.addEventListener(`click`, condicionalDrop) */ 
})();