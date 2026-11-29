<template>
    <div class="page__vip">
        <div class="page__vip-block">
            <div class="page__vip-images">
                <div class="page__vip-images__img" />
                <div class="page__vip-images__rgba"/>
            </div>

            <div class="page__vip-list">
                <div class="page__vip-list__position-one">
                    <span>Установка <br> межкомнатных <br> дверей</span>
                    <div class="page__vip-list__position-one-lines">
                        <div class="page__vip-list__position-one-line__width"/>
                        <div class="page__vip-list__position-one-line__curve"/>
                        <div class="model model__position-one">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>

                </div>
                <div class="page__vip-list__position-two">
                    <span>Монтаж напольного <br> плинтуса ПВХ или <br> МДФ</span>
                    <div class="page__vip-list__position-two-lines">
                        <div class="page__vip-list__position-two-line__width"/>
                        <div class="page__vip-list__position-two-line__curve"/>
                        <div class="model model__position-two">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>

                <div class="page__vip-list__position-three">
                    <span>Разработка <br> индивидуального <br> Дизайн проекта</span>
                    <div class="page__vip-list__position-three-lines">
                        <div class="page__vip-list__position-three-line__curve"/>
                        <div class="page__vip-list__position-three-line__width"/>
                        <div class="model model__position-three">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>
                <div class="page__vip-list__position-four">
                    <span>Монтаж слаботочной <br> проводки (интернет, <br> антенна)</span>
                    <div class="page__vip-list__position-four-lines">
                        <div class="page__vip-list__position-four-line__curve"/>
                        <div class="page__vip-list__position-four-line__width"/>
                        <div class="model model__position-four">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>

                <div class="page__vip-list__position-five">
                    <span>Потолок <br> натяжной VIP <br> качества</span>
                    <div class="page__vip-list__position-five-lines">
                        <div class="page__vip-list__position-five-line__width"/>
                        <div class="page__vip-list__position-five-line__curve"/>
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
    name: "PageVipRoom"
}
</script>

<style lang="sass" scoped>
@import "../../../css/src/partials/colors"
@import "../../../css/src/mixins/modelCircle.mixin"
.page__vip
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
            background-image: url("../../../assets/images/sliders/vip/1.png")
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
            left: 54%
            top: 18rem
            text-align: right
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

        &__position-two
            position: absolute
            left: 19%
            top: 43rem
            text-align: left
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
        &__position-three
            position: absolute
            left: 18%
            top: 19rem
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
                top: 104px
                transform: rotate(-35deg)
                @media (max-width: 1024px)
                    display: none
        &__position-four
            position: absolute
            left: 38%
            top: 23rem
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
                top: 104px
                transform: rotate(-35deg)
                @media (max-width: 1024px)
                    display: none
        &__position-five
            position: absolute
            left: 49%
            top: 4rem
            text-align: right
            @media (max-width: 1024px)
                display: none
            span
                position: relative
                top: 14rem
                left: 5rem
                font-family: "Open Sans", sans-serif
                font-weight: 500
                font-size: 16px
                line-height: 18px
                color: $white-1
            &-line__width
                position: relative
                top: 150px
                left: 90px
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
                left: 221px
                top: 126px
                transform: rotate(-35deg)


.model__position-one
    position: absolute
    top: 167px
    left: 380px

.model__position-two
    position: absolute
    top: 169px
    left: 100px

.model__position-three
    position: absolute
    top: 170px
    left: 100px

.model__position-four
    position: absolute
    top: 167px
    left: 100px

.model__position-five
    position: absolute
    top: 137px
    left: 275px

</style>
