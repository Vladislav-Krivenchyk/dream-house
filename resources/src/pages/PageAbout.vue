<template>
    <div class="page__about">
        <div class="page__about-block">
            <div class="page__about-images">
                <img class="page__about-images__img" src="../assets/images/pageAbout/guestRoom.png" alt="">
                <div class="page__about-images__rgba"/>
            </div>
            <div class="page__about-block__title">
                <div class="page__about-block__row">

                    <div>
                        <h1>элитный ремонт вашей квартиры</h1>
                    </div>

                    <div class="page__about-block__list">

                        <div class="page__about-block__list-item">
                            <h2>18</h2>
                            <span>лет на рынке</span>
                        </div>
                        <icon-line/>
                        <div class="page__about-block__list-item">
                            <h2>237</h2>
                            <span>реализованных <br> проектов</span>
                        </div>
                        <icon-line/>
                        <div class="page__about-block__list-item">
                            <h2>50</h2>
                            <span>сотрудников</span>
                        </div>

                    </div>

                </div>

            </div>

            <div class="page__about-block__form">

                <div class="page__about-block__form-desc">
                     <span>подробнее о нас</span>
                    <icon-arrow :width="115" :height="21" stroke="rgba(255, 255, 255, 0.5)" />
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import baseComponentForm from "../components/ComponentForm.vue";
import IconLine from "../assets/icons/IconLine.vue";
import IconArrow from "../assets/icons/IconArrowCustom.vue";
export default {
    name: "PageAbout",
    components:{
        IconArrow,
        IconLine,
        baseComponentForm
    }
}
</script>

<style lang="sass" scoped>
@import "../css/src/partials/colors"
.page__about
    position: relative
    height: 100vh
    width: 100%
    background: rgb(0 0 0 / 80%)
    &-block
        &__title
            position: relative
            z-index: 99
            padding-top: 13rem
        &__row
            padding-bottom: 2rem
            h1
                font-family: "Roboto Light", sans-serif
                font-weight: 500
                font-size: 20px
                line-height: 23.44px
                color: $white-1
                letter-spacing: 5px
                padding-bottom: 5rem
        &__list
            display: flex
            justify-content: center
            align-items: center
            padding-top: 3rem
            &-item
                flex-basis: 29%

                h2
                    font-family: "Bruno Ace SC", sans-serif
                    font-weight: 400
                    font-size: 64px
                    line-height: 70px
                    text-align: center
                    color: $white-1
                    text-transform: uppercase
                    padding-bottom: 12px
                span
                    font-family: "Open Sans", sans-serif
                    font-weight: 300
                    font-size: 30px
                    line-height: 40.85px
                    text-align: center
                    color: $white-1
                    text-transform: uppercase



        &__form
            position: absolute
            display: flex
            align-items: flex-end
            justify-content: space-between
            width: 100%
            bottom: 0
            &-desc
                display: inherit
                align-items: center
                justify-content: center
                width: 50%
                line-height: 1
                padding-bottom: 4em
                padding-left: 4em
                span
                    font-family: "Open Sans", sans-serif
                    font-weight: 300
                    line-height: 19.07px
                    letter-spacing: 4px
                    font-size: 14px
                    color: $white-1
                    text-transform: uppercase
                    padding-right: 10px
                svg
                    cursor: pointer

    &-images
        position: relative
        &__img
            position: absolute
            top: 0px
            height: 100vh
            width: 100%
        &__rgba
            position: absolute
            width: 100%
            top: 0px
            height: 100vh
            bottom: 0
            background: rgba(0, 0, 0, 0.6)

</style>
