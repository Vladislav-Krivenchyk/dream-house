<template>
    <div class="page__bath">
        <div class="page__bath-block">
            <div class="page__bath-images">
                <div class="page__bath-images__img"/>
                <div class="page__bath-images__rgba"/>
            </div>

            <div class="page__bath-list">

                <div class="page__bath-list__position-one">
                    <span>Монтаж <br> водопровода и <br> канализации</span>
                    <div class="page__bath-list__position-one-lines">
                        <div class="page__bath-list__position-one-line__width"/>
                        <div class="page__bath-list__position-one-line__curve"/>
                        <div class="model model__position-one">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>

                </div>
                <div class="page__bath-list__position-two">
                    <span>Установка ванны <br> душевой <br> кабины</span>
                    <div class="page__bath-list__position-two-lines">
                        <div class="page__bath-list__position-two-line__width"/>
                        <div class="page__bath-list__position-two-line__curve"/>
                        <div class="model model__position-two">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>

                <div class="page__bath-list__position-three">
                    <div class="page__bath-list__position-three-lines">
                        <div class="page__bath-list__position-three-line__curve"/>
                        <div class="page__bath-list__position-three-line__width"/>
                        <div class="model model__position-three">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                    <span>Монтаж лючка <br> ревизии в <br> стояк</span>
                </div>
                <div class="page__bath-list__position-four">
                    <span>Монтаж  <br> раковины</span>
                    <div class="page__bath-list__position-four-lines">
                        <div class="page__bath-list__position-four-line__curve"/>
                        <div class="page__bath-list__position-four-line__width"/>
                        <div class="model model__position-four">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>

                <div class="page__bath-list__position-five">
                    <span>Укладка плитки на пол и <br> стены в санузле и ванной <br> (до 5м2 по полу)</span>
                    <div class="page__bath-list__position-five-lines">
                        <div class="page__bath-list__position-five-line__width"/>
                        <div class="page__bath-list__position-five-line__curve"/>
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
    name: "pageHallway"
}
</script>

<style lang="sass" scoped>
@import "../../../css/src/partials/colors"
@import "../../../css/src/mixins/modelCircle.mixin"
.page__bath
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
            background-image: url("../../../assets/images/sliders/elite/2.png")
            background-repeat: no-repeat

        &__rgba
            position: absolute
            width: 100%
            top: 0
            height: 100vh
            bottom: 0
            background: rgba(0, 0, 0, 0.5)

    &-list
        position: relative

        &__position-one
            position: absolute
            left: 15%
            top: 36rem
            @media (max-width: 1024px)
                display: none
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

        &__position-two
            position: absolute
            left: 32%
            top: 43rem
            text-align: right
            @media (max-width: 1024px)
                display: none
            span
                position: relative
                top: 4rem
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
                top: 102px
                transform: rotate(35deg)

        &__position-three
            position: absolute
            left: 11%
            top: 11rem
            text-align: left

            span
                position: relative
                top: 6rem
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
                top: 58px
                transform: rotate(35deg)
                @media (max-width: 1024px)
                    display: none
        &__position-four
            position: absolute
            left: 35%
            top: 29rem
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
            left: 45%
            top: 7rem
            text-align: right

            span
                position: relative
                top: 8rem
                left: 5rem
                font-family: "Open Sans", sans-serif
                font-weight: 500
                font-size: 16px
                line-height: 18px
                color: $white-1
                @media (max-width: 1024px)
                    display: none
            &-line__width
                position: relative
                top: 150px
                left: 90px
                width: 220px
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
                    left: -8px
                    top: -4px


            &-line__curve
                position: relative
                width: 82px
                height: 1px
                background: $yellow-1
                left: 302px
                top: 172px
                transform: rotate(35deg)


.model__position-one
    position: absolute
    top: 169px
    left: 100px

.model__position-two
    position: absolute
    top: 167px
    left: 380px

.model__position-three
    position: absolute
    top: 8px
    left: 100px

.model__position-four
    position: absolute
    top: 149px
    left: 100px

.model__position-five
    position: absolute
    top: 238px
    left: 355px

</style>
