'use strict';

///////////////////////////////////////
// Modal window

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');
const btnScrollTo = document.querySelector('.btn--scroll-to');
const section1 = document.querySelector('#section--1');


const openModal = function () {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};
btnsOpenModal.forEach(btn => {
  btn.addEventListener('click', openModal);
});

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});




// Page Navigation: (learn more) button
btnScrollTo.addEventListener('click', function (e) {
  e.preventDefault();

  section1.scrollIntoView({ behavior: 'smooth' });
});



// Page Navigation: (navbar links ) buttons :(using delegation concept)
document.querySelector('.nav__links').addEventListener('click', function (e) {

if(e.target.classList.contains('nav__link')){
 e.preventDefault();
const id=e.target.getAttribute('href');
  document.querySelector(id).scrollIntoView({behavior:'smooth'});

}



});







const tabs=document.querySelectorAll('.operations__tab');
const tabscontainer=document.querySelector('.operations__tab-container');
const tabscontent=document.querySelectorAll('.operations__content');


tabscontainer.addEventListener('click',function(e){

const clicked=e.target.closest('.operations__tab');


if(!clicked) return;  





//active tab: 

//remove active class from all tabs
tabs.forEach(t=>t.classList.remove('operations__tab--active'));
//add active class to clicked tab
clicked.classList.add('operations__tab--active');




//active content area :

//remove active class from all content areas
tabscontent.forEach(c=>c.classList.remove('operations__content--active'));
//active content area
document.querySelector(`.operations__content--${clicked.dataset.tab}`).classList.add('operations__content--active');
} );




//hover effect on nav links: 


const nav=document.querySelector('.nav');

//handle hover function
const handlehover=function(e,opacity){

  if(e.target.classList.contains('nav__link')){
   
    const link=e.target;
  
  
    //this contain an array with all navlinks 
    const siblings=link.closest('.nav').querySelectorAll('.nav__link');
  
    //select the logo in the nav bar
    const logo=link.closest('.nav').querySelector('img');
  
  
    siblings.forEach(el=>{
      if(el!==link) el.style.opacity=opacity;
    });
  
}}



// whene mouseover the nav bar
nav.addEventListener('mouseover',function(e){
handlehover(e,0.5);
});


// whene mouseout the nav bar to return the opacity to normal (bad practic )
nav.addEventListener('mouseout',function(e){
 
handlehover(e,1);
});




 // adding sticky nav using intersectionobserver
  const header=document.querySelector('.header');

  const stickyNav= function(entries)
  {   const [entry]=entries;
    console.log(entries);
    console.log(entry);
    if(!entry.isIntersecting)
  {
   nav.classList.add('sticky')
  }
  else{nav.classList.remove('sticky')}


  }



  const headerObserver=new IntersectionObserver(
stickyNav,{
  root:null,
  threshold:0,
  rootMargin:'-90px'
}

  )
  
  headerObserver.observe(header)





  // Revealing Elements on Scroll : using intersectionobserver
 

const allSections = document.querySelectorAll('.section');


const RevealingOnScroll=function(entries,observe)
{ entries.forEach(entry=>
 {if(!entry.isIntersecting)return 
else { entry.target.classList.remove('section--hidden')
}
observe.unobserve(entry.target);
 })


}


//define the observer
const sectionObserver=new IntersectionObserver(
 RevealingOnScroll,{
  root:null,
  threshold:0.2,
 }

)

//calling the observer & and hide the section when it starts 
allSections.forEach(function (section){
section.classList.add('section--hidden');

sectionObserver.observe(section); }
)


/////////////



//implement lazy loading images :
const images = document.querySelectorAll('img[data-src]');


const lazyloadingImg=function(entries,observer)
{ 
 entries.forEach(function(entry){
  if(!entry.isIntersecting) return;
 else{entry.target.src=entry.target.dataset.src;
      entry.target.classList.remove('lazy-img')


  }
  observer.unobserve(entry.target); 
 }





) 



}


const imgObserver=new IntersectionObserver(
  lazyloadingImg,{
    root:null,
    threshold:0.2,
  }
)
images.forEach(img=>
imgObserver.observe(img))






/////////////




/**
//slider (first method) :

const btnRight=document.querySelector('.slider__btn--right')
const btnLeft=document.querySelector('.slider__btn--left')
const slides=document.querySelectorAll('.slide')


let currSlide = 0;
const maxSlide = slides.length;
 
const goToSlide = function () {
  slides.forEach((s, i) => {
    s.style.transform = `translateX(${100 * (i - currSlide)}%)`;
  });
};
goToSlide();
 
const sliderBothSides = function (o) {
  return function () {
    if (o) {
      currSlide = (currSlide + 1) % maxSlide;
    } else {
      currSlide = (currSlide + maxSlide - 1) % maxSlide;
    }
    goToSlide();
  };
};
 
btnRight.addEventListener("click", sliderBothSides(true));
btnLeft.addEventListener("click", sliderBothSides(false));
 */

///////////////////


//slider (jonas method):
///////////////////////////////////////
// Slider
const slider = function () {
  const slides = document.querySelectorAll('.slide');
  const btnLeft = document.querySelector('.slider__btn--left');
  const btnRight = document.querySelector('.slider__btn--right');
  const dotContainer = document.querySelector('.dots');

  let curSlide = 0;
  const maxSlide = slides.length;

  // Functions
  const createDots = function () {
    slides.forEach(function (_, i) {
      dotContainer.insertAdjacentHTML(
        'beforeend',
        `<button class="dots__dot" data-slide="${i}"></button>`
      );
    });
  };

  const activateDot = function (slide) {
    document
      .querySelectorAll('.dots__dot')
      .forEach(dot => dot.classList.remove('dots__dot--active'));

    document
      .querySelector(`.dots__dot[data-slide="${slide}"]`)
      .classList.add('dots__dot--active');
  };

  const goToSlide = function (slide) {
    slides.forEach(
      (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`)
    );
  };

  // Next slide
  const nextSlide = function () {
    if (curSlide === maxSlide - 1) {
      curSlide = 0;
    } else {
      curSlide++;
    }

    goToSlide(curSlide);
    activateDot(curSlide);
  };

  const prevSlide = function () {
    if (curSlide === 0) {
      curSlide = maxSlide - 1;
    } else {
      curSlide--;
    }
    goToSlide(curSlide);
    activateDot(curSlide);
  };

  const init = function () {
    goToSlide(0);
    createDots();

    activateDot(0);
  };
  init();

  // Event handlers
  btnRight.addEventListener('click', nextSlide);
  btnLeft.addEventListener('click', prevSlide);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') prevSlide();
    e.key === 'ArrowRight' && nextSlide();
  });

  dotContainer.addEventListener('click', function (e) {
    if (e.target.classList.contains('dots__dot')) {
      const { slide } = e.target.dataset;
      goToSlide(slide);
      activateDot(slide);
    }
  });
};
slider();


