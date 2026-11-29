<template>
    <div class="page__kitchen">
        <div class="page__kitchen-block">
            <div class="page__kitchen-images">
                <div class="page__kitchen-images__img"/>
                <div class="page__kitchen-images__rgba"/>
            </div>
            <div class="page__kitchen-list">

                <div class="page__kitchen-list__position-one">
                    <span>Гидроизоляция <br> мокрых зон</span>
                    <div class="page__kitchen-list__position-one-lines">
                        <div class="page__kitchen-list__position-one-line__width"/>
                        <div class="page__kitchen-list__position-one-line__curve"/>
                        <div class="model model__position-one">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>

                </div>
                <div class="page__kitchen-list__position-two">
                    <span>Монтаж <br> напольного <br>  плинтуса ПВХ</span>
                    <div class="page__kitchen-list__position-two-lines">
                        <div class="page__kitchen-list__position-two-line__width"/>
                        <div class="page__kitchen-list__position-two-line__curve"/>
                        <div class="model model__position-two">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>

                <div class="page__kitchen-list__position-three">
                    <div class="page__kitchen-list__position-three-lines">
                        <div class="page__kitchen-list__position-three-line__curve"/>
                        <div class="page__kitchen-list__position-three-line__width"/>
                        <div class="model model__position-three">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                    <span>Монтаж <br> потолка из ГКЛ</span>
                </div>
                <div class="page__kitchen-list__position-four">
                    <span>Электромонтажные <br> работы (согласно  <br> проекта)</span>
                    <div class="page__kitchen-list__position-four-lines">
                        <div class="page__kitchen-list__position-four-line__curve"/>
                        <div class="page__kitchen-list__position-four-line__width"/>
                        <div class="model model__position-four">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>

                <div class="page__kitchen-list__position-five">
                    <span>Выравнивание стен <br> под маяк, финишное <br> отделка стен под обои</span>
                    <div class="page__kitchen-list__position-five-lines">
                        <div class="page__kitchen-list__position-five-line__width"/>
                        <div class="page__kitchen-list__position-five-line__curve"/>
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
    name: "pageKitchen"
}
</script>

<style lang="sass" scoped>
@import "../../../css/src/partials/colors"
@import "../../../css/src/mixins/modelCircle.mixin"
.page__kitchen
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
            background-position:  center bottom
            background-size: cover
            background-image: url("../../../assets/images/sliders/elite/3.png")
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
            left: 7%
            top: 29rem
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
            left: 27%
            top: 39rem
            text-align: right
            @media (max-width: 1366px)
                top: 42rem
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
            left: 40%
            top: 3rem
            text-align: left
            @media (max-width: 1024px)
                display: none
            span
                position: relative
                top: 6rem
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
                left: 121px
                top: 58px
                transform: rotate(35deg)

        &__position-four
            position: absolute
            left: 37%
            top: 22rem
            text-align: left
            @media (max-width: 1366px)
                left: 30%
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
            left: 55%
            top: 6rem
            text-align: left

            span
                position: relative
                top: 8rem
                left: 6rem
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
                    right: -8px
                    top: -4px


            &-line__curve
                position: relative
                width: 82px
                height: 1px
                background: $yellow-1
                left: 15px
                top: 172px
                transform: rotate(-35deg)
                @media (max-width: 1024px)
                    display: none

.model__position-one
    position: absolute
    top: 147px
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
    top: 171px
    left: 100px

.model__position-five
    position: absolute
    top: 235px
    left: 0px

</style>
