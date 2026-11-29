<template>
    <div class="header">
        <div class="header__navigation">
                <div class="header__block-left">

                    <div class="header__logo-mobile">
                        <router-link to="/" >
                            <img src="../../assets/images/logo%20.png"  alt="">
                        </router-link>
                    </div>

                    <div
                        v-if="!isVisible"
                        class="header__burger" @click="openMenu">
                        <div class="header__line-top"></div>
                        <div class="header__line-center"></div>
                        <div class="header__line-bottom"></div>
                    </div>

                    <div v-if="isVisible"
                         @click="openMenu"
                         @mouseover="hoverIconClose = true"
                         @mouseleave="hoverIconClose = false"
                    >

                            <icon-close   class="icon"
                                          :width="25" :height="25"/>


<!--                            <icon-close   @mouseover="hoverIconClose = true"-->
<!--                                          @mouseleave="hoverIconClose = false"-->
<!--                                          :class="{isActive: 'icon-hidden'}"-->
<!--                                          :width="25" :height="25"-->
<!--                                          fill="rgba(255, 255, 255, 0.50)" />-->
                    </div>

                    <div class="header__phone">
                        <span>+38 (097) 987 78 88</span>
                    </div>
                </div>
                <div class="header__block-right">
                    <div class="header__order">
                        <span @click="orderCall = true">Заказать звонок</span>
                        <div v-if="orderCall">
                            <order-call v-if="orderCall" @close="orderCall = false" />
                        </div>
                    </div>


                    <div class="icon-phone" v-if="orderCall">

                        <div class="icon-phone__call" style="animation-iteration-count: inherit" >
                            <div class="header__icon-close" @click="orderCall = false">
                                <icon-close :width="25" :height="25"  fill="rgba(0, 0, 0, 0.15)"/>
                            </div>
                        </div>
                        <div class="icon-phone__border-top"></div>
                        <div class="icon-phone__border-center trin-center"></div>
                    </div>
                    <div class="icon-phone" v-else>

                        <div class="icon-phone__call">
                            <a href="tel:+380993708056">
                                    <icon-phone/>
                            </a>
                        </div>
                        <div class="icon-phone__border-top"></div>
                        <div class="icon-phone__border-center trin-center"></div>
                    </div>

                </div>
        </div>
        <div class="header__networks">
            <div class="header__networks-block">
                <div>
                    <router-link to="/">
                        <icon-logo :width="50" :height="57" fill="#000"/>
                    </router-link>
                </div>

                <div class="header__networks-title">
                    <span>ремонт квартир под ключ</span>
                </div>
            </div>

            <div class="header__networks-links">

                <div>
                    <div class="header__networks-links-line"/>
                </div>

                <div class="header__networks-links__network">
                    <icon-facebook class="icon-facebook"/>
                    <icon-instagram class="icon-instagram"/>
                    <icon-telegram class="icon-telegram"/>
                    <icon-youtube class="icon-youtube"/>
                </div>
            </div>
        </div>

        <transition name="menu">
            <menu-component v-if="isBurger" class="menu__component" />
        </transition>
    </div>
</template>

<script>
import IconPhone from "../../assets/icons/IconPhone.vue";
import IconLogo from "../../assets/icons/IconLogo.vue";
import IconFacebook from "../../assets/icons/IconFacebook.vue";
import IconInstagram from "../../assets/icons/IconInstagram.vue";
import IconTelegram from "../../assets/icons/IconTelegram.vue";
import IconYoutube from "../../assets/icons/IconYoutube.vue";
import MenuComponent from "../MenuComponent.vue";
import iconClose from "../../assets/icons/IconClose.vue";
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import OrderCall from "../OrderCall.vue";
import IconLogoMobile from "../../assets/icons/IconLogoMobile.vue";
export default {
    name: "HeaderComponent",
    components: {
        IconLogoMobile,
        OrderCall, MenuComponent, IconYoutube, IconTelegram, IconInstagram, IconFacebook, IconLogo, IconPhone, iconClose},
    setup() {
        const route = useRoute()
        const isBurger = ref(false)
        const orderCall = ref(false)
        const isVisible = ref(false)
        const hoverIconClose = ref(false)
        const isActive = ref(false)

        const closeMenu = () => {
            isBurger.value = false
            isVisible.value = false
            document.body.style.overflow = ""
        }
        const onKeydown = (event) => {
            if (event.key !== "Escape") return
            if (isBurger.value) closeMenu()
            if (orderCall.value) orderCall.value = false
        }
        const openMenu = () => {
            isBurger.value = !isBurger.value
            isVisible.value = isBurger.value
            document.body.style.overflow = isBurger.value ? "hidden" : ""
        }

        onMounted(() => window.addEventListener("keydown", onKeydown))
        onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown))

        watch(() => route.fullPath, () => {
            if (isBurger.value) closeMenu()
        })

        return {
            isBurger,
            orderCall,
            openMenu,
            closeMenu,
            isVisible,
            hoverIconClose,
            isActive
        }
    }
}
</script>

<style>

</style>

<style lang="sass" scoped>
@import "../../css/src/partials/_colors.sass"
@import "../../css/src/mixins/phone.mixin.sass"



.icon-facebook,
.icon-instagram,
.icon-telegram,
.icon-youtube
    fill: $white-1
    transition: 1s
    cursor: pointer
    &:hover
        fill: $yellow-1!important


.icon
    cursor: pointer
    fill: rgba(255, 255, 255, 0.15)
    transition: fill 0.45s
    &:hover
        fill: rgba(255, 255, 255, 0.50)!important


.menu-enter-active
    transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)

.menu-leave-active
    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)

.menu-enter-from
    transform: translateX(-100%)

.menu-enter-to,
.menu-leave-from
    transform: translateX(0)

.menu-leave-to
    transform: translateY(-100%)



.header
    padding-left: 160px
    padding-right: 120px
    position: absolute
    z-index: 11
    width: 85%
    @media (max-width: 1024px)
        width: 100%
        padding: 0
    &__icon-close
        width: 40px
        height: 40px
        background: $white-1
        border-radius: 50%
        display: flex
        align-items: center
        justify-content: center
        z-index: 13
        cursor: pointer
    &__navigation
        position: sticky
        z-index: 12
        display: flex
        justify-content: space-between
        align-items: center
        //padding-top: 20px
        border-bottom: 1px solid $white-2
        @media (max-width: 1024px)
            padding-left: 20px
            padding-right: 20px
            padding-top: 0

    &__logo-mobile
        display: none
        @media (max-width: 1024px)
            display: flex



    &__block-left
        width: 24%
        display: flex
        justify-content: space-between
        align-items: center
    &__block-right
        display: flex
        align-items: center
        justify-content: flex-end
        width: 50%
        @media (max-width: 1024px)
            width: 78%

    &__order
        width: 25%
        margin-right: 100px
    &__burger
        width: 30px
        height: 20px
        display: flex
        flex-direction: column
        justify-content: space-between
        cursor: pointer


    &__phone
        @media (max-width: 1024px)
            display: none
        span
            color: $white-1
            line-height: 18.75px
            font-weight: 500
            font-family: 'Roboto', sans-serif


    &__order
        @media (max-width: 1024px)
            display: none
        span
            position: sticky
            color: $yellow-1
            font-weight: 600
            line-height: 21.79px
            font-family: 'Open Sans', sans-serif
            text-transform: uppercase
            text-wrap: nowrap
            z-index: 2
            cursor: pointer

    &__line-top
        width: 25px
        height: 2px
        background: $white-1
    &__line-center
        width: 13px
        height: 2px
        background: $white-1
    &__line-bottom
        width: 30px
        height: 2px
        background: $white-1


    &__networks
        position: fixed
        display: flex
        flex-direction: column
        width: 63px
        margin-top: -80px
        margin-left: -90px
        &-title
            transform: rotate(-90deg)
            margin-top: 420px
            margin-right: 12px
            span
                text-wrap: nowrap
                font-weight: 500
                font-size: 14px
                line-height: 14.06px
                letter-spacing: 9px
                font-family: 'Roboto', sans-serif
                text-transform: uppercase
                color: $white-6

        &-links
            display: flex
            flex-direction: column
            align-items: center
            margin-right: 10px
            margin-top: 20px
            &-line
                height: 100px
                background: $white-2
                width: 2px
                margin-top: 50px

            &__network
                display: flex
                flex-direction: column
                align-items: center
                margin-top: 60px
                gap: 40px





</style>
