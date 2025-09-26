'use strict';





const modal=document.querySelector('.modal');

const overlay=document.querySelector('.overlay');

const btn_closeModal=document.querySelector('.close-modal');


const btn_showModal = document.querySelectorAll('.show-modal');

const close_modal=function (){
modal.classList.add('hidden');
overlay.classList.add('hidden');
}

const open_modal=function ()
{ modal.classList.remove('hidden');
 overlay.classList.remove('hidden');


}

for(let i=0;i<btn_showModal.length;i++)
{
btn_showModal[i].addEventListener(
    'click',open_modal);
}

btn_closeModal.addEventListener('click', close_modal);
overlay.addEventListener('click', close_modal);

document.addEventListener('keydown', function (e) { 
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) { 
        close_modal();
    }
});

