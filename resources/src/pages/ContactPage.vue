<template>
    <div class="contact">
        <div class="contact__block">
            <div class="contact__images">
                <img class="contact__images__img" src="../assets/images/contact/contact.png" alt="">
                <div class="contact__images__rgba"/>
            </div>
            <div class="contact__images-mobile">
                <img class="contact__images__img-mobile" src="../assets/images/contact/d.png" alt="">
                <div class="contact__images__rgba-mobile__one"/>
<!--                <img class="contact__images__img-mobile" src="../assets/images/contact/contact.png" alt="">-->
<!--                <img class="contact__images__img-mobile" src="../assets/images/contact/contact.png" alt="">-->
<!--                <img class="contact__images__img-mobile" src="../assets/images/contact/contact.png" alt="">-->
            </div>
            <div class="contact__list">
                <div class="contact__list-item">
                    <div style="min-width: 102px ">
                        <icon-document class="contact__list-item__icon" />
                    </div>
                    <icon-document class="contact__list-item__icon-mobile" width="50px"/>
                    <span>ОСТАВЛЯЕТЕ ЗАЯВКУ</span>
                </div>
                <div class="contact__list-item">
                    <div style="min-width: 102px ">
                        <icon-contact class="contact__list-item__icon" />
                    </div>
                    <icon-contact class="contact__list-item__icon-mobile" width="50px" />
                    <span>ПОДПИСАНИЕ ДОГОВОРА</span>
                </div>
                <div class="contact__list-item">
                    <div style="min-width: 102px">
                        <icon-disaen class="contact__list-item__icon"/>
                    </div>
                    <icon-disaen class="contact__list-item__icon-mobile" width="50px"/>
                    <span>ВЫЕЗД ЗАМЕРЩИКА</span>
                </div>
                <div class="contact__list-item">
                    <div style="min-width: 102px">
                        <icon-work class="contact__list-item__icon"/>
                    </div>
                    <icon-work class="contact__list-item__icon-mobile" width="50px"/>
                    <span>НАЧАЛО РАБОТ</span>
                </div>
                <div class="contact__list-item">
                    <div style="min-width: 102px">
                        <icon-plan class="contact__list-item__icon"/>
                    </div>
                    <icon-plan class="contact__list-item__icon-mobile" width="50px"/>
                    <span>СОСТАВЛЕНИЕ МЕЧТЫ</span>
                </div>
                <div class="contact__list-item">
                    <div style="min-width: 102px">
                        <icon-finish class="contact__list-item__icon"/>
                    </div>
                    <icon-finish class="contact__list-item__icon-mobile" width="50px"/>
                    <span>ЗАВЕРШЕНИЕ</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import IconContact from "../assets/icons/IconContact.vue";
import IconDisaen from "../assets/icons/IconDisaen.vue";
import IconFinish from "../assets/icons/IconFinish.vue";
import IconPlan from "../assets/icons/IconPlan.vue";
import IconWork from "../assets/icons/IconWork.vue";
import IconDocument from "../assets/icons/IconDocument.vue";

export default {
    name: "ContactPage",
    components: {IconDocument, IconWork, IconPlan, IconFinish, IconDisaen, IconContact}
}
</script>

<style lang="sass" scoped>
@import "../css/src/partials/colors"
.contact
    position: relative
    height: 100vh
    width: 100%
    background: rgb(0 0 0 / 80%)
    z-index: 1
    &__images
        position: relative
        &__img
            position: absolute
            top: 0
            height: 100vh
            width: 100%
            @media(max-width: 1024px)
                display: none
        &__img-mobile
            height: 96vh
        &-mobile
            display: none
            position: absolute
            @media(max-width: 1024px)
                display: initial
        &__rgba
            position: absolute
            width: 100%
            top: 0
            height: 100vh
            bottom: 0
            background: rgba(0, 0, 0, 0.6)
            &-mobile__one
                display: none
                @media(max-width: 1024px)
                    display: initial
                    position: absolute
                    width: 100%
                    top: 0
                    height: 100vh
                    bottom: 0
                    background: rgba(0, 0, 0, 0.6)
    &__list
        position: relative
        z-index: 2
        display: grid
        grid-template-columns: repeat(2, 450px)
        align-items: center
        justify-content: center
        gap: 60px
        padding-top: 20em
        @media(max-width: 1024px)
            padding-top: 7em
            grid-template-columns: repeat(2, 140px)
            gap: 0
        &-item
            display: flex
            gap: 40px
            align-items: center
            @media(max-width: 1024px)
                flex-direction: column
                gap: 0
                align-items: center
                text-align: center
            &__icon
                @media  (max-width: 1024px)
                    display: none
            &__icon-mobile
                display: none
                @media (max-width: 1024px)
                    display: initial
            span
                font-family: "Open Sans", sans-serif
                font-size: 36px
                font-weight: 500
                line-height: 49.03px
                color: $white-1
                @media(max-width: 1024px)
                    flex-direction: column
                    font-size: 12px
                    line-height: 16px


</style>
