<template>
    <div class="page__hallway">
        <div class="page__hallway-block">
            <div class="page__hallway-images">
                <div class="page__hallway-images__img" />
                <div class="page__hallway-images__rgba"/>
            </div>

            <div class="page__hallway-list">
                <div class="page__hallway-list__position-one">
                    <span>Электромонтажные <br> работы (согласно <br> проекта)</span>
                    <div class="page__hallway-list__position-one-lines">
                        <div class="page__hallway-list__position-one-line__width"/>
                        <div class="page__hallway-list__position-one-line__curve"/>
                        <div class="model model__position-one">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>

                </div>
                <div class="page__hallway-list__position-two">
                    <span>Проходные <br> выключатели</span>
                    <div class="page__hallway-list__position-two-lines">
                        <div class="page__hallway-list__position-two-line__width"/>
                        <div class="page__hallway-list__position-two-line__curve"/>
                        <div class="model model__position-two">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>

                <div class="page__hallway-list__position-three">
                    <span>Финишная <br> отделка стен, <br> Покраска стен</span>
                    <div class="page__hallway-list__position-three-lines">
                        <div class="page__hallway-list__position-three-line__curve"/>
                        <div class="page__hallway-list__position-three-line__width"/>
                        <div class="model model__position-three">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>
                <div class="page__hallway-list__position-four">
                    <span>Финишная отделка пола: <br> Укладка ламината, <br> паркетной доски</span>
                    <div class="page__hallway-list__position-four-lines">
                        <div class="page__hallway-list__position-four-line__curve"/>
                        <div class="page__hallway-list__position-four-line__width"/>
                        <div class="model model__position-four">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>

                <div class="page__hallway-list__position-five">
                    <span>Вентиляционные <br> работы</span>
                    <div class="page__hallway-list__position-five-lines">
                        <div class="page__hallway-list__position-five-line__width"/>
                        <div class="page__hallway-list__position-five-line__curve"/>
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
    name: "pageVipHallway"
}
</script>

<style lang="sass" scoped>
@import "../../../css/src/partials/colors"
@import "../../../css/src/mixins/modelCircle.mixin"
.page__hallway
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
            background-image: url("../../../assets/images/sliders/vip/3.png")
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
            left: 17%
            top: 6rem
            text-align: left

            span
                position: relative
                top: 10rem
                left: 12.5rem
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
                width: 170px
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
                top: 56px
                transform: rotate(35deg)
                @media (max-width: 1024px)
                    display: none

        &__position-two
            position: absolute
            left: 33%
            top: 14rem
            text-align: left

            span
                position: relative
                top: 4rem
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
                width: 110px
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
                left: 122px
                top: 102px
                transform: rotate(-35deg)
                @media (max-width: 1024px)
                    display: none
        &__position-three
            position: absolute
            left: 52%
            top: 17rem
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
                width: 120px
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
                left: 306px
                top: 104px
                transform: rotate(35deg)
        &__position-four
            position: absolute
            left: 16%
            top: 38rem
            text-align: left
            span
                position: relative
                top: 4rem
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
                width: 210px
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
            left: 13%
            top: 13rem
            text-align: right
            span
                position: relative
                top: 13rem
                left: 4rem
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
                width: 170px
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
                left: 16px
                top: 126px
                transform: rotate(35deg)
                @media (max-width: 1024px)
                    display: none


.model__position-one
    position: absolute
    top: 68px
    left: 100px

.model__position-two
    position: absolute
    top: 149px
    left: 100px

.model__position-three
    position: absolute
    top: 169px
    left: 360px

.model__position-four
    position: absolute
    top: 169px
    left: 100px

.model__position-five
    position: absolute
    top: 118px
    left: -5px

</style>
