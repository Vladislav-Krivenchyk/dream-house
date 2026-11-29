<template>
<div class="page__kitchen">
    <div class="page__kitchen-block">
        <div class="page__kitchen-images">
            <img class="page__kitchen-images__img" src="../assets/images/pageKitchen/kitchen.png" alt="">
            <img class="page__kitchen-images__img__mobile" src="../assets/images/pageKitchen/kitchen-mobile.png" alt="">
            <div class="page__kitchen-images__rgba"/>
        </div>
        <div class="page__kitchen-block__title">
            <div class="page__kitchen-block__icon">
                <IconDreamHouse/>
            </div>
            <div class="page__kitchen-block__icon-slogan__mobile">
                <div class="page__kitchen-block__icon-slogan__mobile-title">
                    <span>
                    ремонт квартир под ключ
                </span>
                </div>
                <img class="page__kitchen-images__img-slogan" src="../assets/images/pageKitchen/slogan.png" alt="">
            </div>
        </div>

        <div class="page__kitchen-block__form" >
<!--                v-if="showForm" @close="showForm = false"-->
<!--            <component-form-->
<!--                placeholder-name="Ваше имя"-->
<!--                placeholder-phone="Ваш телефон"-->
<!--            />-->
        </div>
    </div>
</div>
</template>

<script>
import IconDreamHouse from "../assets/icons/IconDreamHouse.vue";
import ComponentForm from "../components/ComponentForm.vue";

export default {
    name: "PageHome",
    components: { ComponentForm, IconDreamHouse},
}
</script>

<style lang="sass" scoped>
@import "../css/src/partials/colors"
.page__kitchen
    position: relative
    height: 100vh
    width: 100%
    background: rgb(0 0 0 / 80%)
    @media (max-width: 1024px)
        height: auto
    &-block
        &__title
            position: relative
            padding-top: 13rem
            @media (max-width: 1024px)
                padding: 0
        &__icon
            position: absolute
            left: 19rem
            @media (max-width: 1024px)
                display: none
            &-slogan__mobile
                display: none
                @media (max-width: 1024px)
                    display: initial
                    position: absolute
                    top: -400px
                    left: 50px
                    align-items: center
                &-title
                    width: 90%
                    text-align: center
                    margin-bottom: 80px
                    span
                        text-transform: uppercase
                        font-size: 14px
                        line-height: 14px
                        letter-spacing: 8px
                        font-family: "Roboto Light", sans-serif
                        color: $white-6

        &__form
            position: absolute
            bottom: 0
            right: 0
            @media (max-width: 1024px)
                display: none

    &-images
        position: relative
        &__img
            position: absolute
            top: 0
            height: 100vh
            width: 100%
            @media (max-width: 1024px)
                height: auto
                position: relative
                display: none
            &__mobile
                display: none
                @media (max-width: 1024px)
                    display: initial
        &__rgba
            position: absolute
            width: 100%
            top: 0
            height: 100vh
            bottom: 0
            background: rgba(0, 0, 0, 0.45)
            @media (max-width: 1024px)
                height: auto

</style>
