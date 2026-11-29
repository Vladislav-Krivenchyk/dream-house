<template>
    <div class="burger">
        <div class="burger__list">
            <span class="burger__list-line" :class="{ 'is-tall': isActivePositionOne }"></span>

            <div class="burger__list-item" @mouseenter="isActivePositionOne = true" @mouseleave="isActivePositionOne = false">
                <div class="burger__list-item__link">
                    <router-link :to="{ name: 'sliderIndex' }">Стили ремонта</router-link>
                </div>
            </div>

            <span class="burger__list-line" :class="{ 'is-tall': isActivePositionOne || isActivePositionTwo }"></span>

            <div class="burger__list-item" @mouseenter="isActivePositionTwo = true" @mouseleave="isActivePositionTwo = false">
                <div class="burger__list-item__link">
                    <router-link :to="{ name: 'pageListServices' }">Стоимость</router-link>
                </div>
            </div>

            <span class="burger__list-line" :class="{ 'is-tall': isActivePositionTwo || isActivePositionThree }"></span>

            <div class="burger__list-item" @mouseenter="isActivePositionThree = true" @mouseleave="isActivePositionThree = false">
                <div class="burger__list-item__link">
                    <router-link :to="{ name: 'contactPage' }">5 шагов к DREAM HOUSE</router-link>
                </div>
            </div>

            <span class="burger__list-line" :class="{ 'is-tall': isActivePositionThree || isActivePositionFour }"></span>

            <div class="burger__list-item" @mouseenter="isActivePositionFour = true" @mouseleave="isActivePositionFour = false">
                <div class="burger__list-item__link">
                    <router-link :to="{ name: 'pageListOfServices' }">Больше услуг</router-link>
                </div>
            </div>

            <span class="burger__list-line" :class="{ 'is-tall': isActivePositionFour }"></span>
        </div>
        <div class="burger__mobile">
            <nav class="burger__mobile-nav">
                <router-link :to="{ name: 'sliderIndex' }">Стили ремонта</router-link>
                <router-link :to="{ name: 'pageListServices' }">Стоимость</router-link>
                <router-link :to="{ name: 'contactPage' }">5 шагов к DREAM HOUSE</router-link>
                <router-link :to="{ name: 'pageListOfServices' }">Больше услуг</router-link>
            </nav>

            <div class="burger__mobile-sheet">
                <div class="burger__mobile-brand">
                    <span>строительство домов под ключ</span>
                    <icon-arrow-transition />
                </div>

                <div class="burger__mobile-contacts">
                    <div class="burger__mobile-contacts-item"><icon-map /><span>г. Киев, ул. Княжий Затон 2/30</span></div>
                    <div class="burger__mobile-contacts-item"><icon-time /><span>Пн.-Пт.: 9:00 - 19:00, Сб.: 10:00 - 17:00</span></div>
                    <div class="burger__mobile-contacts-item"><icon-email /><span>info@intol.net</span></div>
                    <div class="burger__mobile-contacts-item"><img src="../../src/assets/images/phone.png" alt=""><span>+38 (044) 337 14 00</span></div>
                </div>
            </div>
        </div>

        <div class="burger__footer">
            <div class="burger__container">

                <div class="burger__footer-block">

                    <div>

                        <img src="../../src/assets/images/logo.png" alt="">
                    </div>
                    <h1>
                        строительство домов под ключ
                    </h1>
                    <div>
                        <icon-arrow-transition/>
                    </div>
                </div>
                <div class="burger__icon-mobile" >
                        <icon-arrow-transition/>
                </div>
                <div class="burger__hr" />

                <div class="burger__footer-row">

                    <div class="burger__footer-map">
                        <icon-map/>
                        <span>г. Киев, ул. Княжий Затон 2/30</span>
                    </div>
                    <div class="burger__footer-graph">
                        <icon-time/>
                        <span>Пн.-Пт.: 9:00 - 19:00, Сб.: 10:00 - 17:00</span>
                    </div>


                    <div class="burger__footer-email">
                        <icon-email/>
                        <span>info@intol.net</span>
                    </div>
                    <div class="burger__footer-phone">
                        <img src="../../src/assets/images/phone.png" alt="">
                        <span>+38 (044) 337 14 00</span>
                    </div>

                </div>

            </div>
        </div>
    </div>
</template>

<script>
import IconLine from "../assets/icons/IconLine.vue";
import IconLineHorizontal from "../assets/icons/IconLineHorizontal.vue";
import IconArrowTransition from "../assets/icons/IconArrowTransition.vue";
import IconArrowCustom from "../assets/icons/IconArrowCustom.vue";
import IconMap from "../assets/icons/IconMap.vue";
import IconTime from "../assets/icons/IconTime.vue";
import IconEmail from "../assets/icons/IconEmail.vue";
import IconMobileHorizontal from "../assets/icons/IconMobileHorizontal.vue";

export default {
    name: "MenuComponent",
    data() {
        return {
            isActivePositionThree: false,
            isActivePositionOne: false,
            isActivePositionTwo: false,
            isActivePositionFour: false,
            isActivePositionFive: false,
            iconVerticalLineIsNoActive: null,
            iconVerticalLineIsNoActiveThree: null,
            iconVerticalLineIsNoActiveFour: null,
            iconVerticalLineIsNoActiveTwo: null,
            hoverIconClose: false,
        }
    },
    components: {
        IconMobileHorizontal,
        IconEmail, IconTime, IconMap, IconArrowTransition,  IconLineHorizontal, IconLine, IconArrowCustom
    },

}
</script>

<style lang="sass" scoped>
@import "../css/src/partials/colors"



.burger
    position: fixed
    left: 0
    top: 0
    bottom: 0
    height: 100vh
    width: 100%
    backdrop-filter: blur(35px)
    background: rgba(0, 0, 0, 0.3)
    z-index: 9
    @media (max-width: 1024px)
        height: 100vh
        bottom: 0
        backdrop-filter: blur(35px)
        background: rgba(0, 0, 0, 0.3)
    &__icon-close
        position: fixed
        top: 10rem
        right: 10rem
        cursor: pointer
        z-index: 88
        @media (max-width: 1366px)
            right: 5rem
        @media (max-width: 1024px)
            display: none
    &__icon-mobile
        display: none
        @media (max-width: 1024px)
            display: flex
    &__hr
        width: 100%
        height: 1px
        background: rgba(0, 0, 0, 0.15)
        margin-top: 40px
    &__list
        display: flex
        height: 100vh
        //justify-content: center
        align-items: center
        padding-left: 10rem
        padding-right: 8rem
        @media (max-width: 1366px)
            margin-left: 115px
        @media (max-width: 1024px)
            display: none
        ////  mobile version
        &-mobile
            @media (max-width: 1024px)
                display: flex
                align-items: center
                justify-content: center
                flex-direction: column
                margin-top: 80px

        &-line
            flex: 0 0 1px
            width: 1px
            height: 180px
            align-self: center
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.95) 35%, rgba(255, 255, 255, 0.95) 65%, rgba(255, 255, 255, 0) 100%)
            transition: height 0.45s ease, background 0.45s ease
            &.is-tall
                height: 100vh
                background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.95) 35%, rgba(255, 255, 255, 0.95) 65%, rgba(255, 255, 255, 0) 100%)

        &-item
            position: relative
            flex: 1.5
            display: flex
            align-items: center
            justify-content: center
            height: 100%
            transition: background 0.45s ease
            &:hover
                background: rgba(0, 0, 0, 0.20)

                .burger__list-item__line
                    top: 0
                    height: 100%
                    transform: none


                .burger__list-item__icon
                    opacity: 1


            &__icon
                position: absolute
                left: 36px
                bottom: 28%
                opacity: 0
                transition: opacity 0.45s ease
                &.is-on
                    opacity: 1
            &__link
                text-align: center
                a, span
                    color: $white-1
                    font-weight: 300
                    font-size: 30px
                    line-height: 40.85px
                    font-family: "Open Sans", sans-serif
                    text-align: center
                    text-transform: uppercase
                    transition: color 0.45s ease
                    &:hover
                        color: $yellow-1

            ////  mobile version
        //&__mobile
        //    display: none

            @media (max-width: 1024px)
                .burger__list,
                .burger__footer
                    display: none

                .burger__mobile
                    display: flex
                    flex-direction: column
                    height: 100vh
                    padding: 88px 28px 32px
                    overflow: auto

                .burger__mobile-nav
                    display: flex
                    flex-direction: column
                    a
                        padding: 22px 0
                        text-align: center
                        text-decoration: none
                        text-transform: uppercase
                        color: #fff
                        font-family: "Open Sans", sans-serif
                        font-weight: 300
                        font-size: 16px
                        letter-spacing: 1px
                        border-bottom: 1px solid transparent
                        border-image: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent) 1
                        &:last-child
                            border: none

                .burger__mobile-brand
                    display: flex
                    align-items: center
                    justify-content: space-between
                    gap: 16px
                    margin-top: 28px
                    span
                        color: rgba(255, 255, 255, 0.85)
                        font-size: 13px
                        letter-spacing: 4px
                        text-transform: uppercase

                .burger__mobile-contacts
                    margin-top: 28px
                    div
                        display: flex
                        align-items: center
                        gap: 14px
                        margin-top: 16px
                    span
                        color: rgba(255, 255, 255, 0.85)
                        font-family: "Open Sans", sans-serif
                        font-size: 14px
                        line-height: 20px


            &__icon-line
                @media(max-width: 1024px)
                    display: none
            &__active
                display: flex
                align-items: center
                justify-content: space-between
                width: 100%
            &__hidden
                position: relative
                top: 0
                bottom: 0
                height: 100vh
                display: flex
                align-items: center
                justify-content: space-between
                width: 100%
                background: rgba(0, 0, 0, 0.15)
                @media(max-width: 1024px)
                    height: 100px
                    width: 100%
                    left: 0
                    right: 0
                    position: relative
            &__icon
                display: flex
                justify-content: center
                &-arrow
                    position: absolute
                    bottom: 35%
                //svg
                //    position: absolute
                //    margin-top: 70px
                //    cursor: pointer
                span
                    color: $white-1
                    font-weight: 300
                    font-size: 30px
                    line-height: 40.85px
                    font-family: "Open Sans", sans-serif
                    text-align: center
                    text-transform: uppercase

            &__link
                text-align: center
                a, span
                    color: $white-1
                    font-weight: 300
                    font-size: 30px
                    line-height: 40.85px
                    font-family: "Open Sans", sans-serif
                    text-align: center
                    text-transform: uppercase
                    transition: color 0.45s ease
                    &:hover
                        color: $yellow-1
    &__footer
        position: fixed
        bottom: 0
        z-index: 12
        width: 100%
        padding-left: 160px
        padding-right: 120px
        @media (max-width: 1024px)
            padding: 0
            display: none
        &-block
            display: flex
            align-items: center
            justify-content: space-between
            margin-top: 40px
            padding: 20px 60px 20px 60px
            h1

                font-family: "Roboto Light", sans-serif
                font-weight: 300
                font-size: 24px
                line-height: 28.13px
                color: rgba(0,0,0.1)
                text-transform: uppercase
                letter-spacing: 12px
                @media (max-width: 1366px)
                        font-size: 20px
        &-row
            display: flex
            align-items: center
            justify-content: space-between
            padding: 0 60px
            @media (max-width: 1024px)
                flex-direction: column
                align-items: flex-start
                padding: 0 0 20px 60px



        &-map, &-graph, &-email, &-phone
            display: inherit
            align-items: center
            gap: 20px
            margin-top: 40px
            @media (max-width: 1024px)
                margin-top: 15px
            span
                font-family: "Open Sans", sans-serif
                font-weight: 300
                font-size: 18px
                line-height: 30px
                color: rgba(0,0,0.1)
                @media (max-width: 1366px)
                    font-size: 16px

    &__container
        width: 85%
        background: $white-1
        height: 280px
        @media (max-width: 1024px)
            width: 100%
            height: auto

    &__mobile
        display: none
@media (max-width: 1024px)
    .burger
        background: rgba(12, 10, 9, 0.78)
        backdrop-filter: blur(28px)

    .burger__mobile
        min-height: 100%
        padding: 96px 32px 40px
        box-sizing: border-box

    .burger__mobile-nav a
        padding: 18px 0
        font-size: 15px
        letter-spacing: 1.5px

    .burger__mobile-brand
        align-items: center
        margin-top: 36px
        span
            max-width: 180px
            font-size: 12px
            line-height: 18px
            letter-spacing: 3px

    .burger__mobile-contacts
        margin-top: 36px
        svg, img
            width: 18px
            height: 18px
            flex: 0 0 18px
@media (max-width: 1024px)
    .burger__list,
    .burger__footer
        display: none

    .burger__mobile
        display: flex
        flex-direction: column
        height: 100vh
        padding: 88px 28px 32px
        overflow: auto

    .burger__mobile-nav
        display: flex
        flex-direction: column
        a
            padding: 22px 0
            text-align: center
            text-decoration: none
            text-transform: uppercase
            color: #fff
            font-family: "Open Sans", sans-serif
            font-weight: 300
            font-size: 16px
            letter-spacing: 1px
            border-bottom: 1px solid transparent
            border-image: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent) 1
            &:last-child
                border: none

    .burger__mobile-brand
        display: flex
        flex-direction: column
        gap: 16px
        margin-top: 28px
        span
            color: rgba(255, 255, 255, 0.85)
            font-size: 13px
            letter-spacing: 4px
            text-transform: uppercase

    .burger__mobile-contacts
        margin-top: 70px
        div
            display: flex
            align-items: center
            gap: 14px
            margin-top: 16px
        span
            color: rgba(255, 255, 255, 0.85)
            font-family: "Open Sans", sans-serif
            font-size: 14px
            line-height: 20px

    .burger__mobile-contacts-item
        margin-bottom: 30px

@media (max-width: 1024px)
    .burger__mobile-sheet
        flex: 1
        margin: 28px -32px -40px
        padding: 28px 32px 40px
        background: #fff

    .burger__mobile-brand span,
    .burger__mobile-contacts span
        color: rgba(0, 0, 0, 0.75)
</style>
