<template>
    <div class="page__bath">
        <div class="page__bath-block">
            <div class="page__bath-images">
                <div class="page__bath-images__img"/>
                <div class="page__bath-images__rgba"/>
            </div>

            <div class="page__bath-list">

                <div class="page__bath-list__position-one">
                    <span>Монтаж водопровода <br> и канализации (трубы <br> Rehau, материалы <br> класса EXTRA)</span>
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
                    <span>Монтаж <br> осветительных <br> приборов</span>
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
                    <span>Монтаж системы <br> контроля <br> протечек воды</span>
                </div>
                <div class="page__bath-list__position-four">
                    <span>Монтаж скрытого <br> лючка ревизии с <br> облицовкой в плитку</span>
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
                    <span>Монтаж <br> раковины любой <br> конфигурации</span>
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
    name: "pageExtraToiletRoom"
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
            background-image: url("../../../assets/images/sliders/extra/3.png")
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
            left: 21.5%
            top: 30rem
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
                top: 102px
                transform: rotate(-35deg)
                @media (max-width: 1024px)
                    display: none
        &__position-two
            position: absolute
            left: 36%
            top: 16rem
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
                top: 56px
                transform: rotate(-35deg)

        &__position-three
            position: absolute
            left: 30%
            top: 43rem
            text-align: right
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
                top: 57px
                transform: rotate(-35deg)

        &__position-four
            position: absolute
            left: 12%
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
            left: 40%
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
                width: 150px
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
                left: 312px
                top: 172px
                transform: rotate(35deg)


.model__position-one
    position: absolute
    top: 191px
    left: 100px

.model__position-two
    position: absolute
    top: 71px
    left: 380px

.model__position-three
    position: absolute
    top: 8px
    left: 400px

.model__position-four
    position: absolute
    top: 169px
    left: 100px

.model__position-five
    position: absolute
    top: 239px
    left: 369px

</style>
