<template>
    <div class="contact">
        <div class="contact__block">
            <div class="contact__images">
                <img class="contact__images__img" src="../assets/images/contact/interior-design-437204_1920%201.png" alt="">
                <img class="contact__images__img-mobile" src="../assets/images/contact/mobile.png" alt="">
                <div class="contact__images__rgba"/>
            </div>

            <div class="contact__proposition">

                <div class="contact__proposition-column">
                    <span class="contact__proposition-house">
                        6 шагов к вашему <br> dream house:
                    </span>
                    <div class="contact__proposition-radius">
                        <div class="contact__proposition-radius__circle-top-left"/>
                        <div class="contact__proposition-radius__circle-top-right"/>
                        <div class="contact__proposition-radius__circle-bottom-left"/>
                        <div class="contact__proposition-radius__circle-bottom-right"/>
                        <span>4</span>
                        <div  class="contact__proposition-radius__circle"/>
                        <div class="model">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                    <div class="contact__proposition-row">

                        <div class="contact__proposition-variant">

                            <router-link :to="{ name: 'contactPage'}">
                            <icon-document/>
                            </router-link>
                            <h1>
                                СОСТАВЛЕНИЕ <br> МЕЧТЫ
                            </h1>
                            <icon-arrow/>

                            <span>
                                Разработка технического задания, 3D <br> визуализация и расчёт сметы
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="contact__proposition-mobile">
                    <span class="contact__proposition-house">
                        6 шагов к вашему <br> dream house
                    </span>
                <div class="contact__proposition-block__mobile">
                    <div class="contact__proposition-radius">
                        <div class="contact__proposition-radius__circle-top-left"/>
                        <div class="contact__proposition-radius__circle-top-right"/>
                        <div class="contact__proposition-radius__circle-bottom-left"/>
                        <div class="contact__proposition-radius__circle-bottom-right"/>
                        <span>4</span>
                        <div  class="contact__proposition-radius__circle"/>
                        <div class="model">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>
                <router-link :to="{name: 'contactPage'}">
                <button class="contact__proposition-mobile__btn">Составаление мечты</button>
                </router-link>
            </div>
        </div>
    </div>
</template>

<script>
import IconArrow from "../assets/icons/IconArrow.vue";
import ComponentForm from "../components/ComponentForm.vue";
import IconDocument from "../assets/icons/IconDocument.vue";
export default {
    name: "ContractPlanPage",
    components: {IconDocument, ComponentForm, IconArrow}
}
</script>

<style lang="sass" scoped>
@import "../css/src/partials/colors"
@import "../css/src/mixins/modelCircle.mixin"
.contact
    position: relative
    height: 100vh
    width: 100%
    background: rgb(0 0 0 / 80%)
    z-index: 11
    @media (max-width: 1024px)
        height: 56vh
    &-block
        &__form
            position: absolute
            bottom: 0
            right: 0
            @media (max-width: 1024px)
                display: none


    &__images
        position: relative
        &__img
            position: absolute
            top: 0
            height: 100vh
            width: 100%
            &-mobile
                display: none
                @media (max-width: 1024px)
                    display: flex
                    height: 500px
            @media (max-width: 1024px)
                display: none
                height: 550px
        &__rgba
            position: absolute
            width: 100%
            top: 0
            height: 100vh
            bottom: 0
            background: rgba(0, 0, 0, 0.6)
            @media (max-width: 1024px)
                height: 100%
                background: rgba(0, 0, 0, 0.5)

    &__proposition
        position: absolute
        top: 40%
        left: 12%
        @media (max-width: 1024px)
            display: none
        &-mobile
            display: none
            @media (max-width: 1024px)
                display: flex
        &-block__mobile
            position: absolute
            top: 120px
            left: 65px
        &-mobile__btn
            @media (max-width: 1024px)
                width: 80%
                height: 50px
                background: $yellow-1
                position: absolute
                z-index: 1
                border: none
                outline: none
                color: $white-1
                bottom: 30px
                margin-left: 35px
                text-transform: inherit
                border-radius: 12px
                top: 25rem

        &-house
            position: absolute
            font-family: "Roboto Light", sans-serif
            font-size: 20px
            line-height: 23.44px
            font-weight: 700
            letter-spacing: 5px
            color: $white-1
            text-align: left
            left: 370px
            bottom: 14rem
            @media (max-width: 1024px)
                font-size: 18px
                text-align: center
                top: 30px
                left: 70px
                height: 50px
        &-column
            display: flex
        &-row
            display: flex
            flex-direction: column
            margin-left: 40px
            @media (max-width: 1024px)
                position: absolute
                top: 200px
        &-radius
            position: relative
            display: flex
            align-items: center
            justify-content: center
            width: 235px
            height: 235px
            border: 2px solid rgba(255, 255, 255, 0.4)
            border-radius: 50%
            @media (max-width: 1024px)
                top: 0
            &:before
                content: ' '
                position: absolute
                width: 235px
                height: 235px
                border-radius: 50%
                border: 2px solid transparent
                border-right-color: $yellow-1
                border-bottom-color: $yellow-1
                transform: translateY(0px) translateX(0px) rotate(-45deg)
            &:after
                position: absolute
                top: -5px
                content: ''
                width: 8px
                height: 8px
                background: $yellow-1
                border-radius: 50%

            &__circle-top-left
                position: absolute
                top: 40px
                left: 20px
                content: ''
                width: 8px
                height: 8px
                background: $white-1
                border-radius: 50%
            &__circle-top-right
                position: absolute
                top: 40px
                right: 20px
                content: ''
                width: 8px
                height: 8px
                background: $yellow-1
                border-radius: 50%
            &__circle-bottom-left
                position: absolute
                bottom: 40px
                left: 20px
                content: ''
                width: 8px
                height: 8px
                background: $white-1
                border-radius: 50%
            &__circle-bottom-right
                position: absolute
                bottom: 40px
                right: 20px
                content: ''
                width: 8px
                height: 8px
                background: $yellow-1
                border-radius: 50%

            span
                position: absolute
                font-family: "Bruno Ace SC", sans-serif
                font-size: 64px
                font-weight: 400
                line-height: 70px
                color: $white-1

        &-variant
            display: flex
            align-items: center
            gap: 70px
            margin-top: 3rem
            margin-left: 90px
            @media (max-width: 1366px)
                gap: 40px
                margin-left: 0
            h1
                color: $white-1
                font-weight: 400
                font-size: 36px
                line-height: 49.03px
                font-family: "Open Sans", sans-serif
                text-transform: uppercase
                text-align: left
                @media (max-width: 1366px)
                    font-size: 26px
            span
                font-family: "Open Sans", sans-serif
                text-transform: uppercase
                color: $white-1
                font-size: 18px
                line-height: 30px
                text-align: left

.model
    position: absolute
    z-index: 99
    width: 46px
    height: 46px
    bottom: -23px
    right: 90px
    display: flex
    align-items: center
    justify-content: center




</style>
