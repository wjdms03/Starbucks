console.log('안녕');

//html에 script 할 때 defer 사용. body가 다 로딩이 되고 나서야 가능하니까
// 변수 저장 방법 3가지
// 1. var 변수명 = 데이터값; - 변수. 옛날 방식
// 2. let 변수명 = 데이터값; - 변수. 왠만하면 let 변수 사용하길
// 3. const 변수명 = 데이터값; - 상수. 변하지 않음

//html 태그 불러오기
// querySelector : 가장 먼저 오는 선택자 하나만 나오게 함.
const searchE1 = document.querySelector('.search');//겹치지 않았을 땐 간단하게
//선택자는 변하면 안되기 때문에 const
//document : 현재 html 파일을 가르킴. = 소스코드
const searchInputEl = searchE1.querySelector('input');

//addEventListener : 이벤트 발생 대기
//function() : 익명 함수. 이벤트만 발생하면 기능 실행하면 되니까 이름 필요 없기 때문
searchE1.addEventListener('click',function(){
    searchInputEl.focus();
});
//setAttribute : 속성 설정 및 추가
//변수.classList.add() : 스크립트에서 클래스 추가
searchInputEl.addEventListener('focus', function(){
    searchInputEl.setAttribute('placeholder','통합검색');
    searchE1.classList.add('focused');
});
//blur : 조건 이벤트가 종료됐을 때
//변수.classList.remove() : 스크립트에서 클래스 삭제
searchInputEl.addEventListener('blur', function(){
    searchE1.classList.remove('focused'); //클래스 삭제
    searchInputEl.setAttribute('placeholder',''); //
});
// console.log(searchE1); //확인
// console.log(searchInputEl);

//배지
const badgesEl = document.querySelector('#head_layout .badges');
//to-top
const totopEl = document.querySelector('#to-top');
window.addEventListener('scroll', _.throttle(function(){
    if(window.scrollY > 500){
        //배지 숨기지
        // badgesEl.style.display = 'none';
        // gsap.to(요소, 지속시간, 옵션) : transition보다 좀 더 자연스럽게
        gsap.to(badgesEl, .6, {
            opacity: 0
        })
        //상단버튼바 보이기
        gsap.to(totopEl, .5, {
            x: 0
        })
    }else{
        //배지 보이기
        // badgesEl.sytle.display = 'block';
        gsap.to(badgesEl, .6, {
            opacity: 1
        })
        //상단버튼바 오른쪽으로 숨기기
        gsap.to(totopEl, .5, {
            x: 500
        })
    }
}, 300));

//상단으로 이동
totopEl.addEventListener('click', function(){
    gsap.to(window, .7, {
        scrollTo: 0
    })
});

// window : 화면의 높이값 가져오기
// _.throttle() : 함수 경량화를 위해 lodash cdn 를 사용하기 위한 메서드. 
// 밀리세컨드로 초 시간을 정해서 불러오게 함.

const fadeinEls = document.querySelectorAll('section.banner .fade-in');
// console.log(fadeinEl);
fadeinEls.forEach(function(fadeEl, index){
    gsap.to(fadeEl, .5,{
        opacity:1,
        delay:(index +1) *.48
    })
});
// querySelectorAll : 모든 선택자
// forEach : 리스트만큼 반복

//js 코드를 넣고싶을 때 script 태그 사용

new Swiper('.notice-line .swiper-container',{
    direction : 'vertical',//수직 슬라이드
    autoplay : true, //자동 재생 여부
    loop : true //반복재생 여부                                
});

new Swiper('.promotion .swiper-container',{
    //기본 수평 슬라이드라서 direction 안해도 됨.
    loop : true,
    slidesPerView : 3, //한번에 보여줄 슬라이드 개수
    spaceBetween : 10, //슬라이드 사이 여백
    centeredSlides : true, //1번 슬라이드 가운데로 정렬
    autoplay : {
        delay : 2000 //2초마다 다음 슬라이드 자동 재생
    },
    pagination : {
        el : '.promotion .swiper-pagination',
        clickable : true
    },
    navigation: {
        prevEl: '.promotion .swiper-prev',
        nextEl: '.promotion .swiper-next'
    }
});

// const contentsmenuEl = document.querySelector('.contents_menu');
// const itemEl = document.querySelector('.item');

// // console.log(contentsmenuEl);
// // console.log(itemEl);

// itemEl.addEventListener('click', function(){
//     // console.log(contentsmenuEl.classList.contains('hide'));
//     if(contentsmenuEl.classList.contains('hide')){
//         contentsmenuEl.classList.removo('hide');
//     }else{
//         contentsmenuEl.classList.add('hide');
//     }
// });


// promotion 슬라이드 토글 기능
// 슬라이드 영역
const promotionEl = document.querySelector('.promotion');
// 슬라이드 영역 토글하는 버튼
const promotiontoggleEl = document.querySelector('.toggle-promotion');

// console.log(promotionEl);
// console.log(promotiontoggleEl);

promotiontoggleEl.addEventListener('click', function(){
    // console.log(promotionEl.classList.contains('hide'));
    if(promotionEl.classList.contains('hide')){
        //요소에 hide 클래스 존재
        promotionEl.classList.remove('hide');
    }else{
        //요소에 hide 클래스 없음
        promotionEl.classList.add('hide');
    }
});

// 스크롤 영역 감지
const spyEls = document.querySelectorAll('section.scroll-spy');
// console.log(spyEls);

spyEls.forEach(function(spyEl){
    new ScrollMagic.Scene({
        triggerElement : spyEl,
        triggerHook : 0.8
    }).setClassToggle(spyEl, 'show')
    .addTo(new ScrollMagic.Controller());
});

new Swiper('.awards .swiper-container',{
    slidesPerView: 5,
    loop: true,
    spaceBetween: 30,
    autoplay: {
        delay: 3000
    },
    navigation: {
        prevEl: '.awards .swiper-prev',
        nextEl: '.awards .swiper-next'
    }
});

// TO-TOP
// 특정 영역에 있을떄만 보이게


// 눌렀을 때 맨 위로
