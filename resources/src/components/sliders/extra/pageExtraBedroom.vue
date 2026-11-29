<template>
    <div class="page__bedroom">
        <div class="page__bedroom-block">
            <div class="page__bedroom-images">
                <div class="page__bedroom-images__img"/>
                <div class="page__bedroom-images__rgba"/>
            </div>

            <div class="page__bedroom-list">

                <div class="page__bedroom-list__position-one">
                    <span>Проходные <br> выключатели</span>
                    <div class="page__bedroom-list__position-one-lines">
                        <div class="page__bedroom-list__position-one-line__width"/>
                        <div class="page__bedroom-list__position-one-line__curve"/>
                        <div class="model model__position-one">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>

                </div>
                <div class="page__bedroom-list__position-two">
                    <span>Монтаж <br> потолочного <br> плинтуса</span>
                    <div class="page__bedroom-list__position-two-lines">
                        <div class="page__bedroom-list__position-two-line__width"/>
                        <div class="page__bedroom-list__position-two-line__curve"/>
                        <div class="model model__position-two">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>

                <div class="page__bedroom-list__position-three">
                    <div class="page__bedroom-list__position-three-lines">
                        <div class="page__bedroom-list__position-three-line__curve"/>
                        <div class="page__bedroom-list__position-three-line__width"/>
                        <div class="model model__position-three">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                    <span>Монтаж системы <br> кондиционирования</span>
                </div>
                <div class="page__bedroom-list__position-four">
                    <span>Организация <br> закупки <br> материалов </span>
                    <div class="page__bedroom-list__position-four-lines">
                        <div class="page__bedroom-list__position-four-line__curve"/>
                        <div class="page__bedroom-list__position-four-line__width"/>
                        <div class="model model__position-four">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>

                <div class="page__bedroom-list__position-five">
                    <span>Звукоизоляционные <br> работы</span>
                    <div class="page__bedroom-list__position-five-lines">
                        <div class="page__bedroom-list__position-five-line__width"/>
                        <div class="page__bedroom-list__position-five-line__curve"/>
                        <div class="model model__position-five">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: "pageExtraBedroom"
}
</script>

<style lang="sass" scoped>
@import "../../../css/src/partials/colors"
@import "../../../css/src/mixins/modelCircle.mixin"
.page__bedroom
    position: relative
    height: 100vh
    width: 100%
    background: rgb(0 0 0 / 80%)
    z-index: 99

    &-images
        position: relative

        &__img
            position: absolute
            top: 0
            height: 100vh
            width: 100%
            background-position: center top
            background-size: cover
            background-image: url("../../../assets/images/sliders/extra/4.png")
            background-repeat: no-repeat

        &__rgba
            position: absolute
            width: 100%
            top: 0
            height: 100vh
            bottom: 0
            background: rgba(0, 0, 0, 0.6)

    &-list
        position: relative

        &__position-one
            position: absolute
            left: 10%
            top: 22rem
            text-align: left

            span
                position: relative
                top: 4rem
                left: 12rem
                text-align: left
                font-family: "Open Sans", sans-serif
                font-weight: 500
                font-size: 16px
                line-height: 18px
                color: $white-1
                @media (max-width: 1024px)
                    display: none
            &-line__width
                position: relative
                top: 80px
                left: 195px
                width: 140px
                height: 1px
                background: $yellow-1
                @media (max-width: 1024px)
                    display: none
                &:after
                    content: ''
                    position: absolute
                    width: 9px
                    height: 9px
                    background: $yellow-1
                    border-radius: 50%
                    right: -8px
                    top: -4px


            &-line__curve
                position: relative
                width: 82px
                height: 1px
                background: $yellow-1
                left: 121px
                top: 102px
                transform: rotate(-35deg)
                @media (max-width: 1024px)
                    display: none
        &__position-two
            position: absolute
            left: 36%
            top: 3rem
            text-align: right
            @media (max-width: 1024px)
                    display: none
            span
                position: relative
                top: 10rem
                left: 12rem
                font-family: "Open Sans", sans-serif
                font-weight: 500
                font-size: 16px
                line-height: 18px
                color: $white-1

            &-line__width
                position: relative
                top: 80px
                left: 195px
                width: 140px
                height: 1px
                background: $yellow-1

                &:after
                    content: ''
                    position: absolute
                    width: 9px
                    height: 9px
                    background: $yellow-1
                    border-radius: 50%
                    left: -8px
                    top: -4px


            &-line__curve
                position: relative
                width: 82px
                height: 1px
                background: $yellow-1
                left: 327px
                top: 56px
                transform: rotate(-35deg)

        &__position-three
            position: absolute
            left: 19%
            top: 13rem
            text-align: left

            span
                position: relative
                top: 6rem
                left: 12.5rem
                font-family: "Open Sans", sans-serif
                font-weight: 500
                font-size: 16px
                line-height: 18px
                color: $white-1
                @media (max-width: 1024px)
                    display: none
            &-line__width
                position: relative
                top: 80px
                left: 195px
                width: 180px
                height: 1px
                background: $yellow-1
                @media (max-width: 1024px)
                    display: none
                &:after
                    content: ''
                    position: absolute
                    width: 9px
                    height: 9px
                    background: $yellow-1
                    border-radius: 50%
                    right: -8px
                    top: -4px


            &-line__curve
                position: relative
                width: 82px
                height: 1px
                background: $yellow-1
                left: 121px
                top: 58px
                transform: rotate(35deg)
                @media (max-width: 1024px)
                    display: none
        &__position-four
            position: absolute
            left: 7%
            top: 36rem
            text-align: left

            span
                position: relative
                top: 4rem
                left: 12rem
                font-family: "Open Sans", sans-serif
                font-weight: 500
                font-size: 16px
                line-height: 18px
                color: $white-1
                @media (max-width: 1024px)
                    display: none
            &-line__width
                position: relative
                top: 80px
                left: 194px
                width: 140px
                height: 1px
                background: $yellow-1
                @media (max-width: 1024px)
                    display: none
                &:after
                    content: ''
                    position: absolute
                    width: 9px
                    height: 9px
                    background: $yellow-1
                    border-radius: 50%
                    right: -8px
                    top: -4px


            &-line__curve
                position: relative
                width: 82px
                height: 1px
                background: $yellow-1
                left: 121px
                top: 104px
                transform: rotate(-35deg)
                @media (max-width: 1024px)
                    display: none
        &__position-five
            position: absolute
            left: 37%
            top: 17rem
            text-align: right
            @media (max-width: 1024px)
                    display: none
            span
                position: relative
                top: 8rem
                left: 10rem
                font-family: "Open Sans", sans-serif
                font-weight: 500
                font-size: 16px
                line-height: 18px
                color: $white-1

            &-line__width
                position: relative
                top: 150px
                left: 170px
                width: 175px
                height: 1px
                background: $yellow-1

                &:after
                    content: ''
                    position: absolute
                    width: 9px
                    height: 9px
                    background: $yellow-1
                    border-radius: 50%
                    left: -8px
                    top: -4px


            &-line__curve
                position: relative
                width: 82px
                height: 1px
                background: $yellow-1
                left: 337px
                top: 172px
                transform: rotate(35deg)


.model__position-one
    position: absolute
    top: 148px
    left: 100px

.model__position-two
    position: absolute
    top: 71px
    left: 380px

.model__position-three
    position: absolute
    top: 8px
    left: 100px

.model__position-four
    position: absolute
    top: 169px
    left: 100px

.model__position-five
    position: absolute
    top: 219px
    left: 395px

</style>
