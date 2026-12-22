const _elements = {
    bar: document.querySelector(".header__nav-mobile"),
    navMobile: document.querySelector(".header__mobile"),
    cross: document.querySelector(".fa-xmark"),
    btnForms: document.querySelectorAll(".form__options--btn"),
    formCampo: document.querySelectorAll(".form__fields"),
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

function resetForm() {
    for(let f = 0; f < _elements.formCampo.length; f++){
        let formsDismiss = _elements.formCampo[f];
        formsDismiss.classList.remove("form__fields--active");
        formsDismiss.classList.add("form__fields");
        console.log("removeu?")
    }
}
_elements.btnForms.forEach((item, index) =>{
    item.addEventListener("click", ()=>{
        _elements.btnForms.forEach(btn => {
            btn.classList.remove("form__options--btn-active");
            btn.classList.add("form__options--btn");
        });
        item.classList.add("form__options--btn-active");
        switch(index){
            case 0:
                resetForm();
                _elements.formCampo[index].classList.add("form__fields--active");
                console.log("deu certo")
                break;
            case 1:
                resetForm();
                _elements.formCampo[index].classList.add("form__fields--active");
                console.log("deu certo")
                break;
            case 2:
                resetForm();
                console.log(_elements.formCampo[index])
                _elements.formCampo[index].classList.add("form__fields--active");
                break;
            default:
                console.log("Desculpe, caso não tenha aparecido nenhum formulário.")
        }
    })
})

