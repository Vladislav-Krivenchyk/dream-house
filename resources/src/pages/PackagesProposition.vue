<template>
    <div class="packages">
        <div class="packages__block">
            <div class="packages__images">
                <img class="packages__images__img" src="../assets/images/packages/29466521_xxl%201.png" alt="">
                <div class="packages__images__rgba"/>
            </div>

            <div class="packages__proposition">

                <div class="packages__proposition-column">

                    <span class="packages__proposition-services">
                        выберите площадь <br>
                        и один из пакетов услуг:
                    </span>

                        <div class="packages__proposition-radius">
                            <sup>м ²</sup>
                            <span>64</span>

                            <div class="model">
                                <div class="model__shadow-level-start"/>
                                <div class="model__shadow-level-middle"/>
                                <div class="model__shadow-level-center"/>
                            </div>
                        </div>
                    <div class="packages__proposition-row">

                        <div class="packages__proposition-variant">
                            <span class="packages__proposition-variant__elite">Elite</span>
                            <span>Vip</span>
                            <span>Extra</span>
                        </div>

                        <div class="packages__proposition-loading">

                            <div class="packages__proposition-line__yellow"/>
                            <div class="packages__proposition-border__custom"/>
                            <div class="packages__proposition-line"/>
                            <div class="packages__proposition-border"/>
                            <div class="packages__proposition-line"/>
                            <div class="packages__proposition-border"/>
                            <div class="packages__proposition-line"/>
                            <icon-arrow/>

                            <h1>
                                233 000
                            </h1>
                            &nbsp;
                            <span>
                                грн
                            </span>

                        </div>

                    </div>
                </div>
            </div>
        </div>
        <div class="packages__proposition-column__mobile">
            <div class="packages__proposition-column__mobile-column">
                <img class="packages__images__img-mobile" src="../assets/images/packages/mobile.png" alt="">
                <div class="packages__images__rgba-mobile"/>

                <div class="packages__proposition-column__mobile-block">
<!--                    <span class="packages__proposition-services">-->
<!--                                выберите площадь и один из <br> пакетов услуг-->
<!--                    </span>-->
                    <div class="packages__proposition-radius">
                        <sup>м ²</sup>
                        <span>64</span>

                        <div class="model">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                    <div class="packages__proposition-row">

                        <div class="packages__proposition-variant">
                            <span class="packages__proposition-variant__elite">Elite</span>
                            <span>Vip</span>
                            <span>Extra</span>
                        </div>

                        <div class="packages__proposition-loading">

                            <div class="packages__proposition-line__yellow"/>
                            <div class="packages__proposition-border__custom"/>
                            <div class="packages__proposition-line"/>
                            <div class="packages__proposition-border"/>
                            <div class="packages__proposition-line"/>
                            <div class="packages__proposition-border"/>
                            <div class="packages__proposition-line"/>
                        </div>

                    </div>
                    <h1 class="packages__proposition-price">
                        233 000 <span>грн</span>
                    </h1>
                </div>

            </div>
        </div>
    </div>
</template>

<script>
import IconArrow from "../assets/icons/IconArrow.vue";
import ComponentForm from "../components/ComponentForm.vue";

export default {
    name: "PackagesProposition",
    components: {ComponentForm, IconArrow}
}
</script>

<style lang="sass" scoped>
@import "../css/src/partials/colors"
@import "../css/src/mixins/modelCircle.mixin"
.packages
    position: relative
    height: 100vh
    width: 100%
    //background: rgb(0 0 0 / 80%)
    z-index: 12
    @media (max-width: 1024px)
        height: 550px
        position: initial

    //&__block
    //    position: absolute
    //    bottom: 0
    &-block
       &__form
            position: absolute
            bottom: 0
            right: 0
            @media(max-width: 1024px)
                display: none


    &__images
        position: relative
        &__img
            position: absolute
            top: 0
            height: 100vh
            width: 100%
            @media (max-width: 1024px)
                display: none
            &-mobile
                display: none
                @media (max-width: 1024px)
                    position: absolute
                    display: flex
                    width: 100%
                    height: 550px

        &__rgba
            position: absolute
            width: 100%
            top: 0
            height: 100vh
            bottom: 0
            background: rgba(0, 0, 0, 0.6)
            @media (max-width: 1024px)
                display: none
            &-mobile
                position: absolute
                width: 100%
                top: 0
                height: 100vh
                bottom: 0
                background: rgba(0, 0, 0, 0.6)
    &__proposition
        position: absolute
        top: 40%
        left: 12%
        &-price
            font-size: 20px
            line-height: 70px
            font-family: "Bruno Ace SC", sans-serif
            color: $white-1
            font-weight: 400
            text-align: center
            margin-left: -50px
            span
                font-size: 12px
                @media (max-width: 1024px)
                    font-size: 16px
            @media (max-width: 1024px)
                margin: 0
                font-size: 26px
        @media (max-width: 1024px)
            top: 65%

        &-column
            display: flex
            @media (max-width: 1024px)
                display: none
            &__mobile
                display: none
                @media (max-width: 1024px)
                    position: absolute
                    display: flex
                    width: 100%
                &-block
                    position: absolute
                    display: flex
                    flex-direction: column
                    align-items: center
                    width: 100%
                    top: 70px



            sup
                position: absolute
                right: 0
                top: -50px
                left: 15px
                color: $white-1
                font-family: "Open Sans", sans-serif
                font-size: 24px
                line-height: 48px
                font-weight: 300
        &-row
            display: flex
            flex-direction: column
            margin-left: 40px
            @media (max-width: 1024px)
                margin: 0
                //margin-left: -15px
                //margin-right: 20px

        &-services
            position: absolute
            text-align: left
            font-family: "Roboto Light", sans-serif
            font-weight: 500
            font-size: 20px
            line-height: 23.44px
            letter-spacing: 5px
            color: $white-1
            left: 17rem
            bottom: 16rem
            @media (max-width: 1024px)
                text-align: center
                top: -304px
                left: -20px
                font-size: 13px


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
                //position: absolute
                //top: -220px
                //left: 7%
            &:before
                content: ' '
                position: absolute
                top: -1
                width: 235px
                height: 235px
                border-radius: 50%
                border: 2px solid transparent
                border-right-color: $yellow-1
                transform: translateY(0px) translateX(0px) rotate(-45deg)
            &:after
                position: absolute
                top: -5px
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
            gap: 70px
            margin-top: 3rem
            margin-left: 90px
            @media (max-width: 1024px)
                margin-left: 0
                gap: 40px
            &__elite
                color: $yellow-1!important
                font-weight: 400
                font-size: 24px
                line-height: 28.95px
                font-family: "Bruno Ace SC", sans-serif
                text-transform: uppercase
            span
                color: $white-1
                font-weight: 400
                font-size: 24px
                line-height: 28.95px
                font-family: "Bruno Ace SC", sans-serif
                text-transform: uppercase




        &-loading
            display: flex
            align-items: center
            gap: 20px
            margin-top: 23px
            @media (max-width: 1024px)
                margin-right: 10px
            h1
                font-family: "Bruno Ace SC", sans-serif
                font-weight: 400
                font-size: 64px
                color: $white-1
                @media (max-width: 1366px)
                    font-size: 26px
        &-line
            &__yellow
                width: 80px
                height: 1px
                background: $yellow-1
                @media (max-width: 1024px)
                    width: 40px

            width: 80px
            height: 1px
            background: $white-7
            @media (max-width: 1024px)
                width: 40px



        &-border
            width: 8px
            height: 8px
            border-radius: 50%
            background: $white-1

            &__custom
                position: relative
                width: 40px
                height: 40px
                border-radius: 50%
                border: 1px solid $yellow-1
                display: flex
                align-items: center
                justify-content: center
                @media (max-width: 1024px)
                    width: 20px
                    height: 20px
                &:before
                    content: ''
                    width: 8px
                    height: 8px
                    border-radius: 50%
                    background: $yellow-1
                    position: absolute


        &-loading
            span
                font-family: "Open Sans", sans-serif
                font-weight: 300
                font-size: 24px
                //line-height: 48px
                color: $white-1
                letter-spacing: 2px



</style>

