const _elements = {
    bar: document.querySelector(".header__nav-mobile"),
    navMobile: document.querySelector(".header__mobile"),
    cross: document.querySelector(".fa-xmark"),
    btnForms: document.querySelectorAll(".form__options--btn"),
    formCampo: document.querySelector(".form__fields"),
}

function close() {
    _elements.bar.dispatchEvent(new Event("click"));
}

_elements.bar.addEventListener("click", ()=>{
    _elements.navMobile.classList.toggle("header__mobile--active");

})
_elements.cross.addEventListener("click", ()=>{
    close();
})

_elements.btnForms.forEach((item, index) =>{
    item.addEventListener("click", ()=>{
        for(let i = 0; i < _elements.btnForms.length; i++){
            let buttons = _elements.btnForms[i];
            buttons.classList.remove("form__options--btn-active");
            buttons.classList.add("form__options--btn")
            console.log(buttons);
        }
        item.classList.add("form__options--btn-active");
        switch(index){
            case 0:
                _elements.formDenuncia.style.display = "none";
                break;
            case 1:
                break;
            case 2:
                break;
            default:
                console.log("Desculpe, caso não tenha aparecido nenhum formulário.")
        }
    })
})

