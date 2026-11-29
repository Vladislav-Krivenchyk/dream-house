<template>
    <div class="service">
        <div class="service__block">
            <div class="service__images">
                <img class="service__images__img" src="../assets/images/contact/interior-design-437204_1920%201.png" alt="">
                <div class="service__images__rgba"/>
            </div>
        </div>

        <div class="service__benefits">
            <div class="service__benefits-section">

                <div
                    class="service__benefits-bathroom"
                    @mouseenter="hoverBathroom = true"
                    @mouseleave="hoverBathroom = false"
                >
                    <div class="service__benefits-bathroom__hover" :class="{ 'is-on': hoverBathroom }">
                        <icon-line_1 />
                        <div class="service__benefits-bathroom__img-hover">
                            <img class="service__benefits-bathroom__img" src="../assets/images/pageService/translationHover.png" alt="">
                            <span>Онлайн трансляция ремонта</span>
                        </div>
                        <icon-line_1 />
                    </div>
                    <div class="service__benefits-bathroom__hover-active" :class="{ 'is-on': !hoverBathroom }">
                        <div>
                            <div class="service__benefits-bathroom__rgba"></div>
                            <img class="service__benefits-bathroom__img" src="../assets/images/pageService/translationHover.png" alt="">
                        </div>
                    </div>
                </div>

                <div
                    class="service__benefits-camera"
                    @mouseenter="hoverCamera = true"
                    @mouseleave="hoverCamera = false"
                >
                    <div class="service__benefits-camera__hover" :class="{ 'is-on': hoverCamera }">
                        <icon-line_2 />
                        <div class="service__benefits-bathroom__img-hover">
                            <img class="service__benefits-camera__img" src="../assets/images/pageService/cameraHover.jpeg" alt="">
                            <span>Видео-наблюдение и сигнализация</span>
                        </div>
                        <icon-line_2 />
                    </div>
                    <div class="service__benefits-camera__hover-active" :class="{ 'is-on': !hoverCamera }">
                        <div class="service__benefits-camera__rgba" />
                        <img class="service__benefits-camera__img" src="../assets/images/pageService/cameraHover.jpeg" alt="">
                    </div>
                </div>

                <div
                    class="service__benefits-couch"
                    @mouseenter="hoverCouch = true"
                    @mouseleave="hoverCouch = false"
                >
                    <div class="service__benefits-couch__hover" :class="{ 'is-on': hoverCouch }">
                        <icon-line_5 />
                        <div class="service__benefits-bathroom__img-hover">
                            <img class="service__benefits-couch__img" src="../assets/images/pageService/3.png" alt="">
                            <span>Подбор мебели</span>
                        </div>
                        <icon-line_5 />
                    </div>
                    <div class="service__benefits-couch__hover-active" :class="{ 'is-on': !hoverCouch }">
                        <div class="service__benefits-couch__rgba" />
                        <img class="service__benefits-couch__img" src="../assets/images/pageService/3.png" alt="">
                    </div>
                </div>
            </div>

            <div class="service__benefits-section__bottom">
                <div
                    class="service__benefits-window"
                    @mouseenter="hoverWashing = true"
                    @mouseleave="hoverWashing = false"
                >
                    <div class="service__benefits-window__hover" :class="{ 'is-on': hoverWashing }">
                        <icon-line_4 />
                        <div class="service__benefits-bathroom__img-hover">
                            <img class="service__benefits-window__img"  src="../assets/images/pageService/washingHover.png" alt="">
                            <span>Бытовая техника</span>
                        </div>
                        <icon-line_4 />
                    </div>
                    <div class="service__benefits-window__hover-active" :class="{ 'is-on': !hoverWashing }">
                        <img class="service__benefits-window__img" src="../assets/images/pageService/washingHover.png" alt="">
                        <div class="service__benefits-window__rgba" />
                    </div>
                </div>

                <div
                    class="service__benefits-interior"
                    @mouseenter="hoverInterior = true"
                    @mouseleave="hoverInterior = false"
                >
                    <div class="service__benefits-interior__hover" :class="{ 'is-on': hoverInterior }">
                        <icon-line_3 />
                        <div class="service__benefits-bathroom__img-hover">
                            <img class="service__benefits-interior__img" src="../assets/images/pageService/painterHover.png" alt="">
                            <span>Ультра сервис</span>
                        </div>
                        <icon-line_3 />
                    </div>
                    <div class="service__benefits-interior__hover-active" :class="{ 'is-on': !hoverInterior }">
                        <img class="service__benefits-interior__img" src="../assets/images/pageService/painterHover.png" alt="">
                        <div class="service__benefits-interior__rgba" />
                    </div>
                </div>
            </div>
        </div>

        <div class="service__mobile">
            <div class="service__mobile-card">
                <img src="../assets/images/pageService/cameraHover.jpeg" alt="">
                <span>Видео<br>наблюдение</span>
            </div>
            <div class="service__mobile-card">
                <img src="../assets/images/pageService/3.png" alt="">
                <span>Lorem ipsum<br>dolor</span>
            </div>
            <router-link :to="{ name: 'pageListOfServices' }" class="service__mobile-more">
                Больше услуг
            </router-link>
            <div class="service__mobile-form">
                <component-form
                    v-if="showForm"
                    placeholder-name="Ваше имя"
                    placeholder-phone="Ваш телефон"
                    input-style-component="width: 740px;!important"
                    @close="showForm = false"
                />
            </div>
        </div>

        <div class="service__form">
            <component-form
                v-if="showForm"
                placeholder-name="Ваше имя"
                placeholder-phone="Ваш телефон"
                input-style-component="width: 740px;!important"
                @close="showForm = false"
            />
        </div>



    </div>
</template>

<script>

import ComponentForm from "../components/ComponentForm.vue";
import IconLine_1 from "../assets/icons/IconLine_1.vue";
import IconLine_2 from "../assets/icons/IconLine_2.vue";
import IconLine_3 from "../assets/icons/IconLine_3.vue";
import IconLine_4 from "../assets/icons/IconLine_4.vue";
import IconLine_5 from "../assets/icons/IconLine_5.vue";

export default {
    name: "PageService",
    data() {
        return {
            hoverBathroom: false,
            hoverCamera: false,
            hoverWashing: false,
            hoverPainter: false,
            hoverInterior: false,
            hoverCouch: false,
            showForm: true

        }
    },
    components: {IconLine_5, IconLine_4, IconLine_3, IconLine_2, IconLine_1, ComponentForm},
}
</script>

<style>
</style>

<style lang="sass" scoped>
@import "../css/src/partials/colors"

.service
    position: relative
    height: 100vh
    width: 100%
    background: rgb(0 0 0 / 80%)
    z-index: 9
    @media (max-width: 1024px)
        background: none
    &__form
            position: absolute
            bottom: 0
            right: 0
            @media (max-width: 1024px)
                display: none
    &__block
        @media (max-width: 1024px)
            display: none
    &__images
        position: relative
        //@media (max-width: 1024px)
        //    display: none
        &__img
            position: absolute
            top: 0
            height: 100vh
            width: 100%

        &__rgba
            position: absolute
            width: 100%
            top: 0
            height: 100vh
            bottom: 0
            background: rgba(0, 0, 0, 0.8)
            backdrop-filter: blur(10px)
            //@media (max-width: 1024px)
            //    display: none


    &__benefits
        position: absolute
        left: 8.4%
        padding-left: 20px
        padding-right: 20px
        //@media (min-width: 375px)
        //@media (max-width: 1024px)
        //    left: 0
        //    padding-left: 0
        //    padding-right: 0

        &-mobile
            display: none
            //@media (max-width: 1024px)
                //display: initial
        &-section
            display: flex
            align-items: flex-end
            justify-content: center
            @media (max-width: 375px)
                flex-direction: column
                align-items: center
            &__bottom
                display: flex
                justify-content: left

        &-bathroom
            position: relative
            @media (max-width: 1024px)
                display: none
            &__hover
                display: flex
                align-items: flex-end
                width: 580px
                transform: scale(1)
                transition: opacity 2.5s ease
                @media (max-width: 1024px)
                    width: auto
            &__hover-active
                position: absolute
                top: 0
            &__img-hover
                position: relative
                display: flex
                justify-content: center
                span
                    position: absolute
                    z-index: 1
                    top: 0
                    text-align: center
                    font-size: 30px
                    line-height: 40px
                    font-family: "Open Sans", sans-serif
                    color: $white-1
                    display: flex
                    align-items: center
                    height: 100%

            &__img
                width: 580px
                height: 520px
            &__rgba
                position: absolute
                width: 100%
                top: 0
                bottom: 0
                background: rgba(0, 0, 0, 0.5)
                @media (max-width: 1024px)
                    background: rgba(0, 0, 0, 0.1)
        &-camera
            position: relative
            @media (max-width: 1024px)
               display: none
            &__hover
                display: flex
                align-items: flex-end
                width: 350px
                transform: scale(1)
                transition: opacity 2.5s ease
            &__hover-active
                position: absolute
                top: 0
            &__img
                width: 420px
                height: 600px
            &__rgba
                position: absolute
                width: 100%
                top: 0
                bottom: 0
                background: rgba(0, 0, 0, 0.5)

        &-couch
            position: relative
            @media (max-width: 1366px)
               width: 100%
               //margin-left: -10px
            svg
                @media (max-width: 1024px)
                display: none
            &__hover
                display: flex
                align-items: flex-end
                width: 360px
                transform: scale(1)
                transition: opacity 2.5s ease
            &__hover-active
                position: absolute
                top: 0
            &__img
                width: 360px
                height: 360px
                @media (max-width: 1024px)
                    width: 375px
            &__rgba
                position: absolute
                width: 100%
                top: 0
                bottom: 0
                background: rgba(0, 0, 0, 0.5)

        &-window
            position: relative
            //height: 380px
            @media (max-width:  1024px)
                //display: none
            &__hover
                display: flex
                align-items: flex-end
                width: 380px
                transform: scale(1)
                transition: opacity 2.5s ease
            &__hover-active
                position: absolute
                top: 0
            &__img
                width: 380px
                height: 380px
            &__rgba
                position: absolute
                width: 100%
                top: 0
                bottom: 0
                background: rgba(0, 0, 0, 0.5)
        &-interior
            position: relative
            height: 280px
            @media (max-width: 1366px)
                display: none
            &__hover
                display: flex
                align-items: flex-end
                width: 320px
                transform: scale(1)
                transition: opacity 2.5s ease
            &__hover-active
                position: absolute
                top: 0
            &__img
                height: 280px
                width: 320px
            &__rgba
                position: absolute
                width: 100%
                top: 0
                bottom: 0
                background: rgba(0, 0, 0, 0.5)
    &__mobile
        display: none
        @media (max-width: 1024px)
            display: block
            width: 100%

        &-form
            display: flex

        &-card
            position: relative
            height: 320px
            img
                width: 100%
                height: 100%
                object-fit: cover
                display: block
            &::after
                content: ""
                position: absolute
                inset: 0
                background: rgba(0, 0, 0, 0.35)
            span
                position: absolute
                inset: 0
                z-index: 1
                display: flex
                align-items: center
                justify-content: center
                text-align: center
                color: #fff
                font-family: "Open Sans", sans-serif
                font-size: 22px
                line-height: 28px
                letter-spacing: 2px
                text-transform: uppercase

        &-more
            display: flex
            flex-direction: column
            align-items: center
            gap: 8px
            padding: 18px 0 28px
            color: #ffac30
            font-size: 12px
            letter-spacing: 4px
            text-transform: uppercase
            text-decoration: none
            &::after
                content: ""
                width: 8px
                height: 8px
                border-right: 1px solid #ffac30
                border-bottom: 1px solid #ffac30
                transform: rotate(45deg)

    &__benefits
        @media (max-width: 1024px)
            display: none

//.active
//    display: none
//    pageTransition: opacity 2.5s ease
//    opacity: 0
//
//.hidden
//    display: flex
//    pageTransition: opacity 0.3s ease
//    opacity: 1

.service__benefits
    &-bathroom,
    &-camera,
    &-couch,
    &-window,
    &-interior
        &__hover,
        &__hover-active
            opacity: 0
            visibility: hidden
            transition: opacity 0.45s ease, visibility 0s linear 0.45s
            &.is-on
                opacity: 1
                visibility: visible
                transition: opacity 0.45s ease, visibility 0s linear 0s

    &-bathroom__hover-active,
    &-camera__hover-active,
    &-couch__hover-active,
    &-window__hover-active,
    &-interior__hover-active
        position: absolute
        top: 0
        left: 0



</style>
