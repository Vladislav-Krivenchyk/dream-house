<template>
    <div class="content">
        <swiper
            :modules="modules"
            :slides-per-view="1"
            :space-between="0"
            :direction="'vertical'"
            :speed="1500"
            :mousewheel="{
        forceToAxis: true,
        sensitivity: 1,
      }"
            :pagination="{
        clickable: true,
        }"
            :prevent-interaction-on-transition="true"
            @slideChange="onSlideChange"
            @reachEnd="onReachEnd"
        >
            <SwiperSlide>
                <component-slider-elite/>
            </SwiperSlide>
            <SwiperSlide>
                <component-slider-vip/>
            </SwiperSlide>
            <SwiperSlide>
                <component-slider-extra/>
            </SwiperSlide>
        </swiper>
    </div>
</template>

<script>
import { Swiper, SwiperSlide } from 'swiper/vue';

import 'swiper/css';

import "swiper/css/pagination"
import  {ref} from "vue";
import {Mousewheel, Pagination} from "swiper/modules";
import ComponentSliderElite from "./ComponentSliderElite.vue";
import ComponentSliderVip from "./ComponentSliderVip.vue";
import ComponentSliderExtra from "./ComponentSliderExtra.vue";
export default {
    name: 'SliderIndex',
    components: {
        ComponentSliderExtra,
        ComponentSliderVip,
        ComponentSliderElite,
        Swiper,
        SwiperSlide,
    },
    setup() {

        const releaseOnEdges = ref(true)

        const onSlideChange = (swiper) => {
            setTimeout(function () {
                releaseOnEdges.value = false
                // console.log('swiper change: ', swiper)
            }, 500);
        }

        const onReachEnd = (swiper) => {
            setTimeout(function () {
                releaseOnEdges.value = true
                // console.log('swiper end: ', swiper)
            }, 750)
        }

        return {
            releaseOnEdges,
            onReachEnd,
            onSlideChange,
            modules: [Mousewheel, Pagination],
        }
    },
};
</script>


<style  lang="sass">
@import "../css/src/partials/_colors.sass"

.swiper-vertical > .swiper-pagination-bullets .swiper-pagination-bullet,
.swiper-pagination-vertical.swiper-pagination-bullets .swiper-pagination-bullet
    margin: 24px 70px!important

.swiper-vertical > .swiper-pagination-bullets, .swiper-pagination-vertical.swiper-pagination-bullets
    left: 90%!important
    top: -50%


.swiper-pagination-bullet-active
    background: $yellow-1!important
    position: relative
    z-index: 1
    &:after
        content: ''
        position: absolute
        width: 25px
        height: 25px
        border-radius: 50%
        left: -9px
        top: -9px
        border: 1px solid $yellow-1!important


.swiper-pagination-bullet
    background: var(--swiper-pagination-bullet-inactive-color, $white-1)


.swiper
    width: 100%
    height: 100%
    position: fixed


.swiper-slide
    text-align: center
    font-size: 18px
    background: #fff

    display: flex
    justify-content: center
    align-items: center

.swiper-slide img
    display: block
    width: 100%
    height: 100%
    object-fit: cover


.content
    position: absolute
    top: 0


</style>

