<template>
    <div class="page__lounge">
        <div class="page__lounge-block">
            <div class="page__lounge-images">
                <div class="page__lounge-images__img"/>
                <div class="page__lounge-images__rgba"/>
            </div>

            <div class="page__lounge-list">
                <div class="page__lounge-list__position-one">
                    <span>Монтаж потолочного <br> карниза</span>
                    <div class="page__lounge-list__position-one-lines">
                        <div class="page__lounge-list__position-one-line__width"/>
                        <div class="page__lounge-list__position-one-line__curve"/>
                        <div class="model model__position-one">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>

                </div>
                <div class="page__lounge-list__position-two">
                    <span>Сопровождение <br> инженера и дизайнера <br> на протяжение всего <br> ремонта</span>
                    <div class="page__lounge-list__position-two-lines">
                        <div class="page__lounge-list__position-two-line__width"/>
                        <div class="page__lounge-list__position-two-line__curve"/>
                        <div class="model model__position-two">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>
                <div class="page__lounge-list__position-three">
                    <span>Разработка <br> индивидуального <br> Дизайн проекта</span>
                    <div class="page__lounge-list__position-three-lines">
                        <div class="page__lounge-list__position-three-line__curve"/>
                        <div class="page__lounge-list__position-three-line__width"/>
                        <div class="model model__position-three">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>
                <div class="page__lounge-list__position-four">
                    <span>Покраска стен, <br> декоративная <br> штукатурка</span>
                    <div class="page__lounge-list__position-four-lines">
                        <div class="page__lounge-list__position-four-line__curve"/>
                        <div class="page__lounge-list__position-four-line__width"/>
                        <div class="model model__position-four">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>
                <div class="page__lounge-list__position-five">
                    <span>Демонтаж и Возведение <br> межкомнатных <br> перегородок</span>
                    <div class="page__lounge-list__position-five-lines">
                        <div class="page__lounge-list__position-five-line__width"/>
                        <div class="page__lounge-list__position-five-line__curve"/>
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
    name: "pageExtraApartment"
}
</script>

<style lang="sass" scoped>
@import "../../../css/src/partials/colors"
@import "../../../css/src/mixins/modelCircle.mixin"
.page__lounge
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
            background-image: url("../../../assets/images/sliders/extra/8.png")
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
            left: 21%
            top: 9rem
            text-align: left

            span
                position: relative
                top: 9rem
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
                top: 56px
                transform: rotate(35deg)
                @media (max-width: 1024px)
                    display: none
        &__position-two
            position: absolute
            left: 30%
            top: 36rem
            text-align: right
            @media (max-width: 1024px)
                    display: none
            span
                position: relative
                top: 4rem
                left: 12.5rem
                font-family: "Open Sans", sans-serif
                font-weight: 500
                font-size: 16px
                line-height: 18px
                color: $white-1

            &-line__width
                position: relative
                top: 80px
                left: 195px
                width: 201px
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
                left: 387px
                top: 102px
                transform: rotate(35deg)

        &__position-three
            position: absolute
            left: 29%
            top: 22em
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
                top: 104px
                transform: rotate(-35deg)
                @media (max-width: 1024px)
                    display: none
        &__position-four
            position: absolute
            left: 44.5%
            top: 14rem
            text-align: left
            @media (max-width: 1024px)
                    display: none
            span
                position: relative
                top: 4rem
                left: 12.5rem
                font-family: "Open Sans", sans-serif
                font-weight: 500
                font-size: 16px
                line-height: 18px
                color: $white-1

            &-line__width
                position: relative
                top: 80px
                left: 195px
                width: 201px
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
                left: 388px
                top: 104px
                transform: rotate(35deg)

        &__position-five
            position: absolute
            left: 15%
            top: 14rem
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
                width: 200px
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
                top: 172px
                transform: rotate(-35deg)
                @media (max-width: 1024px)
                    display: none

.model__position-one
    position: absolute
    top: 48px
    left: 101px

.model__position-two
    position: absolute
    top: 189px
    left: 440px

.model__position-three
    position: absolute
    top: 170px
    left: 101px

.model__position-four
    position: absolute
    top: 168px
    left: 440px

.model__position-five
    position: absolute
    top: 238px
    left: -5px

</style>
