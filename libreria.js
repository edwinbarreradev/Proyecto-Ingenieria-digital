//const valida=() => {
//let xcor_cli=document.getElementById('cor_cli').value
//alert(`Tu correo es: ${xcor_cli} `);
//let regEpx=/[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g
//let valida=regEpx.test(xcor_cli);
//if(valida){
//    alert(`la direccion ${xcor_cli} es un correo Valido`)
//}
//else{
//    alert(`la direccion ${xcor_cli} No es un correo Valido`)
//}
//}

// const elemento_cor = document.querySelector("[name=cor_cli]")

// const validaCompoVacio=(evento)=>{
//     const Campo=evento.target;
//     const valorCampo=evento.target.value;

//     if(valorCampo.lenght === 0){
//     Campo.classList.add("invalida");
//     Campo.nextElementSibling.classList.add("error");
//     Campo.nextElementSibling.innerText=`${Campo} no puede estar vacio`;
// }
// else{
//     Campo.classList.remove("invalida")
//     Campo.nextElementSibling.classList.remove("error")
//     Campo.nextElementSibling.innerText="";
// }
// }




// elemento_cor.addEventListener("blur" , validaCompoVacio )

// const elementoCorreo = document.querySelector("[name=cor_cli]");

// elementoCorreo.addEventListener("blur", function(evento){
//     const CampoCorreo=evento.target;
//     const valorCampoCorreo=evento.target.value;
//         if(valorCampo.lenght === 0){
//     CampoCorreo.classList.add("invalida");
//     CampoCorreo.nextElementSibling.classList.add("error");
//     CampoCorreo.nextElementSibling.innerText=`${CampoCorreo} no puede estar vacio`;
// }
// else{
//     CampoCorreo.classList.remove("invalida")
//     CampoCorreo.nextElementSibling.classList.remove("error")
//     CampoCorreo.nextElementSibling.innerText="";
// }
// })

const elementoCorreo = document.querySelector("[name=cor_cli]");

elementoCorreo.addEventListener("blur",function(evento){
    const campo = evento.target;
    const valorCampo = evento.target.value;

    if(valorCampo.length === 0){
        campo.classList.add("invalida");
        campo.nextElementSibling.classList.add("error");
        campo.nextElementSibling.innerText=`${campo.name} no puede estar vacio`;
    }
    else{
        campo.classList.remove("invalida");
        campo.nextElementSibling.classList.remove("error");
        campo.nextElementSibling.innerText="";
    }
});

const elementoCedula = document.querySelector("[name=ide_cli]");
elementoCedula.addEventListener("blur", function(evento){
    const campo = evento.target;
    const valorCampo = evento.target.value;

    if(valorCampo.length === 0){
        campo.classList.add("invalida");
        campo.nextElementSibling.classList.add("error");
        campo.nextElementSibling.innerText=`${campo.name} no puede estar vacio`;
    }
    else{
        campo.classList.remove("invalida");
        campo.nextElementSibling.classList.remove("error");
        campo.nextElementSibling.innerText="";
    }
});

const elementoRazon = document.querySelector("[name=raz_cli]");
elementoRazon.addEventListener("blur", function(evento){
    const campo = evento.target;
    const valorCampo = evento.target.value;

    if(valorCampo.length === 0){
        campo.classList.add("invalida");
        campo.nextElementSibling.classList.add("error");
        campo.nextElementSibling.innerText=`${campo.name} no puede estar vacio`;
    }
    else{
        campo.classList.remove("invalida");
        campo.nextElementSibling.classList.remove("error");
        campo.nextElementSibling.innerText="";
    }
});

const elementoDireccion = document.querySelector("[name=dir_cli]");
elementoDireccion.addEventListener("blur", function(evento){
    const campo = evento.target;
    const valorCampo = evento.target.value;

    if(valorCampo.length === 0){
        campo.classList.add("invalida");
        campo.nextElementSibling.classList.add("error");
        campo.nextElementSibling.innerText=`${campo.name} no puede estar vacio`;
    }
    else{
        campo.classList.remove("invalida");
        campo.nextElementSibling.classList.remove("error");
        campo.nextElementSibling.innerText="";
    }
});

const elementoTelefono = document.querySelector("[name=tel_cli]");
elementoTelefono.addEventListener("blur", function(evento){
    const campo = evento.target;
    const valorCampo = evento.target.value;

    if(valorCampo.length === 0){
        campo.classList.add("invalida");
        campo.nextElementSibling.classList.add("error");
        campo.nextElementSibling.innerText=`${campo.name} no puede estar vacio`;
    }
    else{
        campo.classList.remove("invalida");
        campo.nextElementSibling.classList.remove("error");
        campo.nextElementSibling.innerText="";
    }
});
const elementoEstatus = document.querySelector("[name=est_cli]");
elementoEstatus.addEventListener("blur", function(evento){
    const campo = evento.target;
    const valorCampo = evento.target.value;

    if(valorCampo.length === 0){
        campo.classList.add("invalida");
        campo.nextElementSibling.classList.add("error");
        campo.nextElementSibling.innerText=`${campo.name} no puede estar vacio`;
    }
    else{
        campo.classList.remove("invalida");
        campo.nextElementSibling.classList.remove("error");
        campo.nextElementSibling.innerText="";
    }
});
