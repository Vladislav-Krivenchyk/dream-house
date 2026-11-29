<template>
    <div class="page__gallery">
        <div class="page__gallery-block">
            <div class="page__gallery-images">
                    <div class="page__gallery-images__block-elite switcher__action-elite" >
                        <img class="page__gallery-images__block-elite__img" style="object-fit: cover; min-height: 100vh" src="../assets/images/pageGallery/elite.png" alt="">
                        <div class="" style="position: absolute; top: 50%; left: 50% ">

                        <h1  :class="{'hidden': isGallery === true}">elite</h1>
                        </div>
                        <div class="page__gallery-images__block-elite__rgba"/>
<!--                        <div class="page__gallery-line">-->
<!--                            <icon-line-extra/>-->
<!--                        </div>-->
                    </div>
                 <div

                     @mouseover="isGallery = true"
                     @mouseleave="isGallery = false"
                     class="switcher__action"
                     :class="{ 'is-active': isGallery }"
                >
<!--                    <div :class="{'hidden': isGallery === false}" class="vip-layer vip-layer-hover" >-->
<!--                         <div  class="pageTransition page__gallery-images__block-vip__hover">-->

<!--                             <img class="page__gallery-images__block-vip__img-hover" style="height: 103vh !important;" src="../assets/images/pageGallery/vip-hover.png" alt="">-->
<!--                             <div style="color: #fff; position: absolute; z-index: 1; top: 50%" >VIIIDIOFJDSLKJlk</div>-->


                                    <div class="page__gallery-section-vip"
                                         style="
                                           margin-top: -76%;
                                           margin-left: 4rem;
                                           display: flex;
                                           align-items: center;
                                           gap: 30px;
                                        "

                                    >
                                        <div class="page__gallery-section-vip__icon" style="
                                                                        width: 208px;
                                                                        height: 174px;
                                                                        border-radius: 50%;
                                                                        border-right: 2px solid rgba(196, 196, 196, 1);
                                                                        display: flex;
                                                                        align-items: center;
                                                                        justify-content: center;">


                                            <h1 style="
                                                                         font-weight: 300;
                                                                         font-size: 36px;
                                                                         line-height: 43.42px;
                                                                         color: rgba(255, 172, 48, 1);
                                                                         text-align: center;
                                                                         text-transform: uppercase;"> vip</h1>
                                        </div>


                                        <div class="page__gallery-section-vip__links" >

                                            <div class="page__gallery-section-vip__link">
                                                <router-link
                                                    :to="{ name: 'sliderIndex'}"
                                                    style=" display: flex; align-items: start"
                                                >
                                                    галерея

                                                    <IconArrowCustom
                                                        :stroke="hoverGallery ? 'rgba(255, 172, 48, 1)' : '#fff'"
                                                        :height="18"
                                                    />

                                                </router-link>

                                            </div>

                                            <div class="page__gallery-section-vip__link">

                                                <router-link
                                                    :to="{ name: 'pageListServices'}"
                                                    class=""
                                                >
                                                    список услуг
                                                    <IconArrowCustom :stroke="hoverGalleryList ? 'rgba(255, 172, 48, 1)' : '#fff'" :height="18"/>
                                                </router-link>

                                            </div>

                                        </div>
                                    </div>
<!--                        <div class="page__gallery-images__block-vip__benefits">-->
<!--                            <div  class="page__gallery-images__block-vip__benefits-column">-->
<!--                                <div class="page__gallery-images__block-vip__benefits-title">-->
<!--                                    <h1>vip</h1>-->
<!--                                </div>-->

<!--                                <div class="page__gallery-images__block-vip__benefits-text">-->
<!--                                    <div class="page__gallery-images__block-vip__benefits__links">-->

<!--                                        <div class="page__gallery-images__block-vip__benefits__links-gallery">-->
<!--                                            <router-link-->
<!--                                                :to="{ name: 'sliderIndex'}" class="page__gallery-images__block-vip__benefits-link"-->
<!--                                            >-->
<!--                                                галерея-->

<!--                                                <IconArrowCustom-->
<!--                                                    :stroke="hoverGallery ? 'rgba(255, 172, 48, 1)' : '#fff'"-->
<!--                                                    :height="18"-->
<!--                                                />-->

<!--                                            </router-link>-->
<!--                                        </div>-->
<!--                                        <div class="page__gallery-images__block-vip__benefits__links-list">-->
<!--                                            <div>-->
<!--                                                <router-link-->
<!--                                                    :to="{ name: 'pageListServices'}"-->
<!--                                                    class="page__gallery-images__block-vip__benefits-link link-list"-->
<!--                                                >-->
<!--                                                    список услуг-->
<!--                                                    <IconArrowCustom :stroke="hoverGalleryList ? 'rgba(255, 172, 48, 1)' : '#fff'" :height="18"/>-->
<!--                                                </router-link>-->
<!--                                            </div>-->
<!--                                        </div>-->
<!--                                    </div>-->
<!--                                </div>-->
<!--                            </div>-->

<!--                        </div>-->
                        <div class="page__gallery-images__block-vip__rgba-hover"/>
<!--                         </div>-->
<!--                    </div>-->
                    <div :class="{'hidden': isGallery === true}" class="vip-layer vip-layer--default">
                        <div  class="transition page__gallery-images__block-vip">
                            <img class="page__gallery-images__block-vip__img"   src="../assets/images/pageGallery/vip.png" alt="">
                            <h1>vip</h1>
                            <div class="page__gallery-images__block-vip__rgba"/>
                        </div>
                    </div>

                </div>
                <div class="page__gallery-images__block-extra" >
<!--                    <div class="page__gallery-line">-->
<!--                        <icon-line-extra/>-->
<!--                    </div>-->
                    <img class="page__gallery-images__block-extra__img"  style="object-fit: cover; min-height: 100vh" src="../assets/images/pageGallery/extra.png" alt="">
                    <div class="" style="position: absolute; top: 50%; right: 23% ">
                    <h1>extra</h1>
                    </div>
                    <div class="page__gallery-images__block-extra__rgba"/>
                </div>
            </div>



            <div class="page__gallery-images__mobile">
                <router-link :to="{name: 'sliderElite'}" class="page__gallery-images__block-elite">
                    <img class="page__gallery-images__block-elite__img  mobile-img"  src="../assets/images/pageGallery/elite-mobile.png" alt="">
                    <h1>elite</h1>
                    <div class="page__gallery-images__block-elite__rgba"/>
                </router-link>
                <div>
                    <img class="page__gallery-images__block-elite__img" style="position: relative" src="../assets/images/pageGallery/line.png" alt="">
                </div>
                <router-link :to="{name: 'sliderVip'}" class="transition page__gallery-images__block-vip">
                    <img class="page__gallery-images__block-vip__img mobile-img"   src="../assets/images/pageGallery/vip-mobile.png" alt="">
                    <h1>vip</h1>
                    <div class="page__gallery-images__block-vip__rgba"/>
                </router-link>
                <div>
                    <img class="page__gallery-images__block-elite__img " style="position: relative" src="../assets/images/pageGallery/line.png" alt="">
                </div>
                <router-link :to="{name: 'sliderExtra'}" class="page__gallery-images__block-extra">
                    <img class="page__gallery-images__block-extra__img mobile-img"  src="../assets/images/pageGallery/extra-mobile.png" alt="">
                    <h1>extra</h1>
                    <div class="page__gallery-images__block-extra__rgba"/>
                </router-link>
                <div>
                    <img class="page__gallery-images__block-elite__img" style="position: relative" src="../assets/images/pageGallery/line.png" alt="">
                </div>
            </div>
        </div>
    </div>
</template>
<script>

import IconLineExtra from "../assets/icons/IconLineExtra.vue";
import IconArrowCustom from "../assets/icons/IconArrowCustom.vue";
import {ref } from "vue";
import PageListServices from "./PageListServices.vue";
export default {
    name: "PageGallery",
    components: { PageListServices, IconLineExtra, IconArrowCustom},
    setup() {
        const isGallery = ref(false);
        const hoverGallery = ref(false)
        const hoverGalleryList = ref(false)
        const hoverList = ref(false)
        return {
            isGallery,
            hoverGallery,
            hoverList,
            hoverGalleryList
            // openServices
        };
    },
}
</script>

<style lang="sass" scoped>
@import "../css/src/partials/colors"

//.is-active__list
//    position: absolute
//    //z-index: 1
//    opacity: 1


.page__gallery-images__block-vip__benefits-link
    /* Исходное состояние (когда курсор НЕ наведен) */
    display: inline-flex
    align-items: center
    gap: 8px
    color: #ffffff /* ваш базовый цвет текста */
    text-decoration: none

    /* Плавный переход для всех нужных свойств */
    /* Указываем 0.3s (300мс) — это стандартная плавная скорость */
    transition: color 0.3s ease, transform 0.3s ease, opacity 0.3s ease


/* Состояние при наведении */
.page__gallery-images__block-vip__benefits-link:hover
    color: rgba(255, 172, 48, 1) /* Например, меняем цвет текста на оранжевый */
    transform: translateX(4px)  /* Легкий сдвиг вправо для эффекта */
    opacity: 0.9




.swiper-slide img
    //height: inherit

.page__gallery-images__block-vip__img
    width: 100%
    height: 100%
    object-fit: cover
.switcher__action-elite
    position: relative
    flex: 1 1 0
    min-width: 0
    //overflow: hidden
    transition: flex-grow 0.7s cubic-bezier(0.4, 0, 0.2, 1), flex-basis 0.7s cubic-bezier(0.4, 0, 0.2, 1)
    &.is-active
        flex-grow: 1.1   // VIP становится шире
        flex-basis: 0


.vip-layer-hover
    position: relative
    display: flex
    justify-content: center
    align-items: center

.switcher__action
    position: relative
    flex: 1 1 0
    //min-width: 0
    //overflow: hidden
    transition: flex-grow 0.7s cubic-bezier(0.4, 0, 0.2, 1), flex-basis 0.7s cubic-bezier(0.4, 0, 0.2, 1)
    &.is-active
        flex-grow: 1.1   // VIP становится шире
        flex-basis: 0

    // оба слоя накладываются друг на друга
    .vip-layer
        //position: absolute
        //inset: 0
        //width: 100%
        //height: 100%
        //opacity: 1
        //visibility: visible
        //pointer-events: auto
        //transform: scale(1)
        //filter: blur(0px)
         //мягкая кривая — плавный разгон и торможение
        //pageTransition:  opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1), transform 1.7s cubic-bezier(0.4, 0, 0.2, 1), filter 0.7s cubic-bezier(0.4, 0, 0.2, 1),  visibility 1.7s

    // скрытое состояние
    .hidden
        //opacity: 0
        //min-height: 100vh!important
        //visibility: hidden
        //pointer-events: none
        //filter: blur(6px)
        //transform: scale(1.03)


.page__gallery-images:has(.switcher__action.is-active)
    .page__gallery-images__block-elite,
    .page__gallery-images__block-extra
        //flex-grow: 0.9
.page__gallery
    //position: relative
    //width: 100%
    //max-height: inherit
    //background: rgb(0 0 0 / 80%)
    @media (max-width: 1024px)
        //height: auto!important
    &-line
        //position: relative
        //z-index: 1
    &-images
        display: flex
        width: 100%
        //height: 100vh
        //@media (min-width: 1920px)
        //    height: inherit
        //@media (max-width: 1024px)
        //    display: none
        &__mobile
            display: none
            @media (max-width: 1024px)
                display: flex
                flex-direction: column
            width: 100%

        &__block
            //width: 100%
            //position: relative
            //&-elite
            //    flex: 1 1 0
            //    min-width: 0
            //    overflow: hidden
            //    pageTransition: flex-grow 0.7s cubic-bezier(0.4, 0, 0.2, 1),  flex-basis 0.7s cubic-bezier(0.4, 0, 0.2, 1)
            //    &__img
            //        &.mobile-img
            //            width: 100%
            //    h1
            //        position: absolute
            //        font-family: "Bruno Ace SC", sans-serif
            //        font-size: 36px
            //        line-height: 43.42px
            //        text-align: center
            //        font-weight: 400
            //        color: $white-1
            //        top: 50%
            //        left: 10%
            //        z-index: 1
            //        @media (max-width: 1024px)
            //            top: auto
            //            left: auto
            //    &__rgba
            //        position: absolute
            //        width: 100%
            //        top: 0
            //        min-height: 100vh
            //        bottom: 0
            //        background: rgba(0, 0, 0, 0.65)
            //        @media (max-width: 1024px)
            //            height: 30vh
            &-vip
                //position: relative
                //display: inherit
                //pageTransition: 1.5s ease-in
                &__img
                    &.mobile-img
                        width: 100%
                &__hover
                    //position: relative
                    //width: 100%
                    //height: 100vh
                    //pageTransition: 1.2s ease-in
                h1
                    //position: absolute
                    //font-family: "Bruno Ace SC", sans-serif
                    //font-size: 36px
                    //line-height: 43.42px
                    //text-align: center
                    //font-weight: 400
                    //color: $yellow-1
                    //top: 50%
                    //left: 42%
                    //z-index: 1
                    //@media (max-width: 1024px)
                    //    top: auto
                    //    left: auto
                    //    right: auto
                    //    text-align: center
                    //    display: flex
                    //    align-items: center
                    //    justify-content: center
                    //    width: 100%
                    //    height: 100%


                &__rgba
                    //position: absolute
                    //width: 100%
                    //top: 0
                    //min-height: 100vh
                    //bottom: 0
                    //background: rgba(0, 0, 0, 0.65)
                    @media (max-width: 1024px)
                        height: 50.1vh
                &__benefits
                    //position: absolute
                    //top: 40%
                    //z-index: 1
                    //display: flex
                    //justify-content: center
                    //width: 100%
                    //
                    //&-column
                    //    position: absolute
                    //    top: 50%
                    //    display: flex
                    //    justify-content: space-evenly
                    //    align-items: center
                    //    gap: 80px
                    //
                    //&-title
                    //    width: 208px
                    //    height: 174px
                    //    border-radius: 50%
                    //    border-right: 2px solid rgba(196, 196, 196, 1)
                    //    display: inherit
                    //    align-items: center
                    //    justify-content: center
                    //    h1
                    //        font-family: "Bruno Ace SC", sans-serif
                    //        font-weight: 300
                    //        font-size: 36px
                    //        line-height: 43.42px
                    //        color: $yellow-1
                    //        text-align: center
                    //        text-transform: uppercase
                    //&-text
                    //    width: 70%
                    //    text-align: left
                    //    p
                    //        text-transform: uppercase
                    //        font-family: "Open Sans", sans-serif
                    //        font-weight: 600
                    //        font-size: 18px
                    //        line-height: 30px
                    //        color: $white-1
                    //&-link
                    //    //&.link-list
                    //    //    width: 91%
                    //    //    &:hover
                    //    //          color: rgb(251 172 49)
                    //    //          width: 100%!important
                    //&__links
                    //    margin-top: 50px
                    //    display: inherit
                    //    align-items: center
                    //    justify-content: center
                    //    &-gallery
                    //        margin-bottom: 30px
                    //    a, span
                    //        position: relative
                    //        z-index: 0
                    //        font-family: "Open Sans", sans-serif
                    //        font-weight: 400
                    //        font-size: 14px
                    //        line-height: 27.24px
                    //        letter-spacing: 6px
                    //        color: $white-1
                    //        text-transform: uppercase
                    //        margin-bottom: 40px
                    //        display: flex
                    //        align-items: center
                    //        justify-content: flex-start
                    //        padding-right: 10px
                    //        gap: 10px
                    //        width: 70%
                    //        text-wrap: nowrap
                    //        cursor: pointer!important
                    //        //&:hover
                    //        //    color: rgb(251 172 49)
                    //        //    font-size: 20px
                    //        //    width: 73%
                    //        //    pageTransition: 1s ease



                &__rgba-hover
                    //position: absolute
                    //width: 100%
                    //top: 0
                    //min-height: 103vh
                    //bottom: 0
                    //background: rgba(0, 0, 0, 0.5)

            &-extra
                //flex: 1 1 0
                //min-width: 0
                //overflow: hidden
                //pageTransition: flex-grow 0.7s cubic-bezier(0.4, 0, 0.2, 1),  flex-basis 0.7s cubic-bezier(0.4, 0, 0.2, 1)
                &__img
                    &.mobile-img
                        width: 100%
                h1
                    //position: absolute
                    //font-family: "Bruno Ace SC", sans-serif
                    //font-size: 36px
                    //line-height: 43.42px
                    //font-weight: 400
                    //color: $white-1
                    //z-index: 1
                    //@media (max-width: 1024px)
                    //    position: absolute
                    //    font-family: "Bruno Ace SC", sans-serif
                    //    font-size: 36px
                    //    line-height: 43.42px
                    //    text-align: center
                    //    font-weight: 400
                    //    color: $white-1
                    //    top: auto
                    //    left: auto
                    //    z-index: 1

                &__rgba
                    //position: absolute
                    //width: 100%
                    //top: 0
                    //min-height: 100vh
                    //bottom: 0
                    //background: rgba(0, 0, 0, 0.65)
                    //@media (max-width: 1024px)
                    //    height: auto








</style>
