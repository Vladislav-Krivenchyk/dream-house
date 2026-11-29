<template>
    <div class="content-slider">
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
        >

            <SwiperSlide>
                <page-home/>
            </SwiperSlide>
            <SwiperSlide>
                <page-about/>
            </SwiperSlide>
            <SwiperSlide>
                <gallery-accordion/>
            </SwiperSlide>
            <SwiperSlide>
                <packages-proposition/>
            </SwiperSlide>
            <SwiperSlide>
                 <contract-plan-page/>
            </SwiperSlide>
            <SwiperSlide>
                <page-service/>
            </SwiperSlide>
        </swiper>
    </div>
    <div class="content-mobile">
            <page-home/>
            <div class="content-mobile__form">
                <component-form
                    inputStyleComponent="width: 89%; padding-left: 20px; padding-right: 20px"
                    placeholder-name="Ваше имя"
                    placeholder-phone="Ваш телефон"
                    inputStyle="width: 320px"
                />
            </div>
            <gallery-accordion/>
            <packages-proposition/>
             <img style="position: relative;height: 2px;width: 100%;z-index: 999;" src="../assets/images/pageGallery/line.png" alt=""/>
            <contract-plan-page/>
            <page-service/>
    </div>
</template>

<script>
import { Swiper, SwiperSlide } from 'swiper/vue';

import 'swiper/css';

import "swiper/css/pagination"
import  {ref, onMounted} from "vue";
import {Mousewheel, Pagination} from "swiper/modules";
import PageHome from "./PageHome.vue";
import PageAbout from "./PageAbout.vue";
import PageGallery from "./PageGallery.vue";
import PackagesProposition from "./PackagesProposition.vue";
import ContractPlanPage from "./ContractPlanPage.vue";
import PageService from "./PageService.vue";
import ComponentForm from "../components/ComponentForm.vue";
import GalleryAccordion from "./GalleryAccordion.vue";

export default {
    components: {
        GalleryAccordion,
        ComponentForm,
        PageService,
        ContractPlanPage,
        PackagesProposition,
        PageGallery,
        PageAbout,
        PageHome,
        Swiper,
        SwiperSlide,
    },
    setup() {
        const computedWidthWindow = ref(false)

        onMounted( () => {
            window.innerWidth <= 1024 ? computedWidthWindow.value = false : computedWidthWindow.value = true
        })

        return {
            modules: [Mousewheel, Pagination],
            computedWidthWindow
        }
    },
};
</script>

<style  lang="sass">
@import "../css/src/partials/_colors.sass"

.swiper-vertical > .swiper-pagination-bullets .swiper-pagination-bullet,
.swiper-pagination-vertical.swiper-pagination-bullets .swiper-pagination-bullet
    margin: 24px 70px!important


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


.content-slider
    position: absolute
    top: 0
    @media (max-width: 1024px)
        display: none
.content-mobile
    display: none
    @media (max-width: 1024px)
        display: initial
        position: absolute
        top: 0
    &__about
       @media (max-width: 1024px)
           display: none

</style>
