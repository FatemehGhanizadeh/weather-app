const modal=document.getElementById("modal");
const modalText=modal.querySelector("p");

const showModal=(message)=>
{
 modal.style.display="flex";
 modalText.innerText=message;
}

const removeModal=()=>
{
    modal.style.display="none";
}

export{showModal,removeModal}