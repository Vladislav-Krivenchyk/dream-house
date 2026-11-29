<template>
    <div class="page__bath">
        <div class="page__bath-block">
            <div class="page__bath-images">
                <div class="page__bath-images__img" />
                <div class="page__bath-images__rgba"/>
            </div>

            <div class="page__bath-list">
                <div class="page__bath-list__position-one">
                    <span>Монтаж водопровода <br> и канализации (трубы <br> Rehau, материалы <br> класса VIP)</span>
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
                    <span>Фото отчеты <br> о ходе работ</span>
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
                    <span>Монтаж <br> раковины</span>
                    <div class="page__bath-list__position-three-lines">
                        <div class="page__bath-list__position-three-line__curve"/>
                        <div class="page__bath-list__position-three-line__width"/>
                        <div class="model model__position-three">
                            <div class="model__shadow-level-start"/>
                            <div class="model__shadow-level-middle"/>
                            <div class="model__shadow-level-center"/>
                        </div>
                    </div>
                </div>
                <div class="page__bath-list__position-four">
                    <span>Монтаж <br> унитаза</span>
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
                    <span>Монтаж скрытого <br> лючка ревизии с <br> облицовкой в плитку</span>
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
    name: "pageVipBath"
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
            background-image: url("../../../assets/images/sliders/vip/2.png")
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
            left: 25%
            top: 17rem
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
                width: 185px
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
                left: 372px
                top: 102px
                transform: rotate(35deg)

        &__position-two
            position: absolute
            left: 27%
            top: 33rem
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
            left: 12%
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
                width: 120px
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
            left: 46%
            top: 27rem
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
                width: 80px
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
                left: 5.5rem
                font-family: "Open Sans", sans-serif
                font-weight: 500
                font-size: 16px
                line-height: 18px
                color: $white-1
            &-line__width
                position: relative
                top: 150px
                left: 90px
                width: 180px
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
                left: 262px
                top: 126px
                transform: rotate(-35deg)


.model__position-one
    position: absolute
    top: 192px
    left: 429px

.model__position-two
    position: absolute
    top: 149px
    left: 100px

.model__position-three
    position: absolute
    top: 150px
    left: 100px

.model__position-four
    position: absolute
    top: 149px
    left: 100px

.model__position-five
    position: absolute
    top: 138px
    left: 318px

</style>
