<template>
    <div class="page__bathroom">
        <div class="page__bathroom-block">
            <div class="page__bathroom-images">
                <div class="page__bathroom-images__img"/>
                <div class="page__bathroom-images__rgba"/>
            </div>

            <div class="page__bathroom-list">

                <div class="page__bathroom-list__position-one">
                    <span>Укладка плитки с <br> подрезкой под 45 градусов, <br> укладка мозаики</span>
                    <div class="page__bathroom-list__position-one-lines">
                        <div class="page__bathroom-list__position-one-line__width"/>
                        <div class="page__bathroom-list__position-one-line__curve"/>
                        <div class="model model__position-one">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>

                </div>
                <div class="page__bathroom-list__position-two">
                    <span>Монтаж <br> электрофурнитуры</span>
                    <div class="page__bathroom-list__position-two-lines">
                        <div class="page__bathroom-list__position-two-line__width"/>
                        <div class="page__bathroom-list__position-two-line__curve"/>
                        <div class="model model__position-two">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>

                <div class="page__bathroom-list__position-three">
                    <div class="page__bathroom-list__position-three-lines">
                        <div class="page__bathroom-list__position-three-line__curve"/>
                        <div class="page__bathroom-list__position-three-line__width"/>
                        <div class="model model__position-three">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                    <span>Установка ванны с <br> облицовкой ванны <br> в плитку, монтаж <br> душевой кабины</span>
                </div>
                <div class="page__bathroom-list__position-four">
                    <span>Монтаж проточного <br> или накопительного <br> водонагревателя</span>
                    <div class="page__bathroom-list__position-four-lines">
                        <div class="page__bathroom-list__position-four-line__curve"/>
                        <div class="page__bathroom-list__position-four-line__width"/>
                        <div class="model model__position-four">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>

                <div class="page__bathroom-list__position-five">
                    <span>Монтаж унитаза, <br> дополнительный унитаз, <br> установка биде</span>
                    <div class="page__bathroom-list__position-five-lines">
                        <div class="page__bathroom-list__position-five-line__width"/>
                        <div class="page__bathroom-list__position-five-line__curve"/>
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
    name: "pageExtraBathroom"
}
</script>

<style lang="sass" scoped>
@import "../../../css/src/partials/colors"
@import "../../../css/src/mixins/modelCircle.mixin"
.page__bathroom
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
            background-image: url("../../../assets/images/sliders/extra/5.png")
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
            left: 23%
            top: 18.5rem
            text-align: left

            span
                position: relative
                top: 4rem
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
                top: 102px
                transform: rotate(-35deg)
                @media (max-width: 1024px)
                    display: none
        &__position-two
            position: absolute
            left: 27%
            top: 6rem
            text-align: right
            @media (max-width: 1024px)
                    display: none
            span
                position: relative
                top: 8rem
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
                width: 160px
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
                left: 347px
                top: 56px
                transform: rotate(-35deg)

        &__position-three
            position: absolute
            left: 34%
            top: 45rem
            text-align: right
            @media (max-width: 1024px)
                display: none
            span
                position: relative
                top: -1rem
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
                width: 160px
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
                left: 347px
                top: 104px
                transform: rotate(35deg)

        &__position-four
            position: absolute
            left: 56%
            top: 10rem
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
            left: 50%
            top: 21rem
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
                width: 215px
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
                left: 377px
                top: 172px
                transform: rotate(35deg)


.model__position-one
    position: absolute
    top: 169px
    left: 100px

.model__position-two
    position: absolute
    top: 49px
    left: 400px

.model__position-three
    position: absolute
    top: 106px
    left: 400px

.model__position-four
    position: absolute
    top: 170px
    left: 100px

.model__position-five
    position: absolute
    top: 240px
    left: 434px

</style>
