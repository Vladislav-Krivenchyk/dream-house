<template>
    <div id="swiper">
        <swiper
            :pagination="{
              type: 'fraction',
            }"
            :modules="modules"
            :navigation="{ nextEl: '.arrow-left', prevEl: '.arrow-right' }"
        >
            <swiper-slide>
                <pageExtraApartment/>
            </swiper-slide>
            <swiper-slide>
                <page-extra-bath/>
            </swiper-slide>
            <swiper-slide>
                <page-extra-bathroom/>
            </swiper-slide>
            <swiper-slide>
                <page-extra-bedroom/>
            </swiper-slide>
            <swiper-slide>
                <page-extra-hallway/>
            </swiper-slide>
            <swiper-slide>
                <page-extra-lounge/>
            </swiper-slide>
            <swiper-slide>
                <page-extra-lounge-zone/>
            </swiper-slide>
            <swiper-slide>
                <page-extra-toilet-room/>
            </swiper-slide>

            <div class="slider__block-arrow">
                <div class="arrow-right arrow"><icon-arrow style="rotate: 180deg"/><div class="button__arrow-line"/></div>
                <div class="arrow-left arrow"><div class="button__arrow-line"/><icon-arrow /></div>
            </div>
        </swiper>
    </div>
</template>

<script>
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import { Pagination } from 'swiper/modules';
import IconArrow from "../assets/icons/IconArrow.vue";
import pageExtraApartment from "./sliders/extra/pageExtraApartment.vue";
import PageExtraBath from "./sliders/extra/pageExtraBath.vue";
import PageExtraBathroom from "./sliders/extra/pageExtraBathroom.vue";
import PageExtraBedroom from "./sliders/extra/pageExtraBedroom.vue";
import PageExtraHallway from "./sliders/extra/pageExtraHallway.vue";
import PageExtraLounge from "./sliders/extra/pageExtraLounge.vue";
import PageExtraLoungeZone from "./sliders/extra/pageExtraLoungeZone.vue";
import PageExtraToiletRoom from "./sliders/extra/pageExtraToiletRoom.vue";
export default {
    name: "ComponentSliderExtra",
    components: {
        PageExtraToiletRoom,
        PageExtraLoungeZone,
        PageExtraLounge,
        PageExtraHallway,
        PageExtraBedroom,
        PageExtraBathroom,
        PageExtraBath,
        IconArrow,
        Swiper,
        SwiperSlide,
        pageExtraApartment
    },
    setup() {
        return {
            modules: [Pagination],
        };
    },
    mounted() {

        const htmlElement = document.querySelector('.swiper-pagination');

        // Получаем текстовое содержимое элемента
        const htmlContent = htmlElement.innerHTML;

        // Разбиваем текст на фрагменты текста и теги
        const fragments = htmlContent.split(/(<[^>]+>[^<]*<\/[^>]+>)/);

        // Удаляем обратный слеш только из фрагментов текста
        const modifiedFragments = fragments.map(fragment => {
            if (fragment.startsWith('<')) {
                // Это тег, оставляем его без изменений
                return fragment;
            } else {
                // Это текстовый фрагмент, удаляем обратный слеш
                return fragment.replace('/', '');
            }
        });



        // Объединяем фрагменты обратно в одну строку
        const modifiedContent = modifiedFragments.join('');


        // Заменяем текстовое содержимое элемента на модифицированную версию
        htmlElement.innerHTML = modifiedContent;
    }
}
</script>

<style lang="sass" scoped>
.arrow-right
    display: flex
    align-items: center
    width: 25%
    position: absolute
    bottom: 50px
    z-index: 20
    cursor: pointer
    outline: none
    border: none
    list-style: none

.arrow-left
    display: flex
    align-items: center
    justify-content: flex-end
    width: 25%
    position: absolute
    bottom: 50px
    right: 0
    z-index: 20
    cursor: pointer
    outline: none
    border: none
    list-style: none


/*.arrow-left, svg {*/
/*    cursor: pointer;*/
/*}*/

.slider__block-arrow
    position: relative
    left: 200px
    width: 70%
    bottom: 80px


.button__arrow-line
    height: 1px
    width: 100%
    background: rgba(255, 255, 255, 0.25)


.swiper-pagination
    position: relative
    text-align: center
    transition: 300ms opacity
    transform: translate3d(0, 0, 0)
    z-index: 10
    bottom: 200px

.swiper-pagination-fraction, .swiper-pagination-custom, .swiper-horizontal > .swiper-pagination-bullets, .swiper-pagination-bullets.swiper-pagination-horizontal
    /* bottom: var(--swiper-pagination-bottom, 8px); */
    /*top: var(--swiper-pagination-top, auto);*/
    left: 0
    width: 100%
    display: flex
    align-items: center
    justify-content: center
    top: 20px




.swiper-pagination-fraction, .swiper-pagination-custom, .swiper-horizontal > .swiper-pagination-bullets, .swiper-pagination-bullets.swiper-pagination-horizontal
    @media (max-width: 1366px)
        left: 60px



.swiper-pagination-current
    color: rgba(255, 172, 48, 1)!important
    position: relative
    left: -30px
    top: -143px
    font-family: "Bruno Ace SC", sans-serif
    font-weight: 400
    font-size: 48px
    line-height: 57px


.swiper-pagination-current
    &:before
        position: absolute
        content: '0'
        left: -119px
        width: 184px
        transform: rotate(90deg)
    &:after
        position: absolute
        content: ''
        left: 0px
        width: 184px
        height: 1px
        background: rgba(255, 255, 255, 0.4)
        transform: rotate(35deg)
        top: 40px





.swiper-pagination-total
    position: relative
    color: rgba(255, 255, 255, 1)!important
    font-family: "Bruno Ace SC", sans-serif
    font-weight: 400
    font-size: 24px
    line-height: 57px
    margin-bottom: 10px
    bottom: 120px
    margin-left: 130px


.swiper-pagination-total:before
    position: absolute
    content: '0'
    right: 20px
    transform: rotate(90deg)

#swiper
    height: 100vh
    width: 100%


.swiper-slide
    display: flex
    justify-content: center
    align-items: center


.swiper-slide img
    display: block
    width: 100%
    height: 100%
    object-fit: cover
</style>
