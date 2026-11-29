<template>
    <div class="services">
        <div class="services__sheet">
            <div class="services__section">
                <div class="services__right">
                    <div class="services__right-list"
                    >

                        <div class="services__right-list__item"
                             v-for="item in servicesList"
                             :key="item.id"
                        >
                            <div>
                                <div class="services__right-list__item-circle"/>
                            </div>
                            <span>{{item.name}}</span>
                        </div>

                    </div>
                </div>
            </div>
            <teleport to="body">
                <div class="services__icon-close">
                    <div class="services__icon-close" @click="close">
                        <icon-close :width="25" :height="25" fill="rgba(0, 0, 0, 0.15)" />
                    </div>
                </div>
            </teleport>
            <div  class="services__blur"></div>
        </div>
    </div>
</template>

<script>
import { onBeforeUnmount, onMounted, ref } from "vue"
import { useRouter } from "vue-router"
import { pageTransition } from "../halpers/pageTransition"
import IconClose from "../assets/icons/IconClose.vue"
export default {
    name: "PageListServices",
    components: {IconClose},
    setup() {
        const servicesList = ref([
            {id: 1, name: 'Разработка индивидуального Дизайн проекта'},
            {id: 2, name: 'Сопровождение инженера и дизайнера на протяжение всего ремонта\n'},
            {id: 3, name: 'Помощь в подборе мебели, техники, сантехники, чистовых отделочных материалов\n'},
            {id: 4, name: 'Организация закупки материалов'},
            {id: 5, name: 'Демонтаж и Возведение межкомнатных перегородок\n'},
            {id: 6, name: 'Выравнивание стен под маяк, финишное отделка стен под обои\n'},
            {id: 7, name: 'Выведение углов 90 градусов\n'},
            {id: 8, name: 'Электромонтажные работы (согласно проекта)\n'},
            {id: 9, name: 'Монтаж слаботочной проводки (интернет, антенна)'},
            {id: 10, name: 'Видеодомофон, камеры видеонаблюдения'},
            {id: 11, name: 'Монтаж водопровода и канализации (трубы Rehau, материалы класса EXTRA)\n'},
            {id: 12, name: 'Гидроизоляция мокрых зон\n'},
            {id: 13, name: 'Заливка стяжки пола\n'},
            {id: 14, name: 'Финишная отделка стен'},
            {id: 15, name: 'Покраска стен, декоративная штукатурка\n'},
            {id: 16, name: 'Финишная отделка пола\n'},
            {id: 17, name: 'Укладка ламината, укладка паркетной и массивной доски с использованием двухкомпонентного клея\n'},
            {id: 18, name: 'Укладка плитки с подрезкой под 45 градусов, укладка мозаики\n'},
            {id: 19, name: 'Монтаж напольного плинтуса\n'},
            {id: 21, name: 'Монтаж потолочного плинтуса\n'},
            {id: 23, name: 'Потолок натяжной EXTRA качества ("парящая" конструкция)\n'},
            {id: 24, name: 'Монтаж Потолка ГКЛ любой конфигурации, с подготовкой и покраской\n'},
            {id: 25, name: 'Установка межкомнатных дверей\n'},
            {id: 26, name: 'Установка ванны с облицовкой ванны в плитку, монтаж душевой кабины\n'},
            {id: 27, name: 'Монтаж унитаза, дополнительный унитаз, установка биде\n'},
            {id: 28, name: 'Монтаж раковины любой конфигурации\n'},
            {id: 29, name: 'Монтаж смесителей'},
            {id: 30, name: 'Монтаж скрытого лючка ревизии с облицовкой в плитку\n'},
            {id: 31, name: 'Замена труб отопления, перенос отопительных приборов\n'},
            {id: 32, name: 'Монтаж системы контроля протечек воды\n'},
            {id: 33, name: 'Монтаж проточного или накопительного водонагревателя\n'},
            {id: 34, name: 'Монтаж электрофурнитуры\n'},
            {id: 35, name: 'Монтаж осветительных приборов\n'},
            {id: 36, name: 'Монтаж потолочного карниза\n'},
            {id: 37, name: 'Вентиляционные работы\n'},
            {id: 38, name: 'Звукоизоляционные работы\n'},
            {id: 39, name: 'Теплоизоляционные работы\n'},
            {id: 40, name: 'Монтаж системы кондиционирования\n'},
            {id: 41, name: 'Проходные выключатели\n'},
            {id: 42, name: 'Полный, профессиональный клининг после ремонта\n'},
            {id: 43, name: 'Фото и видео отчеты о ходе работ'},
        ])

        const router = useRouter()

        const close = () => {
            pageTransition.value = ""
            router.push("/")
        }

        const onKeydown = (event) => {
            if (event.key === "Escape") close()
        }

        onMounted(() => window.addEventListener("keydown", onKeydown))
        onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown))

        return { servicesList, close }
    }
}
</script>

<style lang="sass" scoped>
@import "../css/src/partials/colors"
.services-enter-active
    position: absolute
    inset: 0
    z-index: 2
    width: 100%
    height: 100vh

.services-enter-from,
.services-enter-to
    transform: none

.services-enter-active .services__sheet
    animation: sheet-up 0.7s cubic-bezier(0.22, 1, 0.36, 1)

@keyframes sheet-up
    from
        transform: translateY(100%)
    to
        transform: translateY(0)

.services-leave-active
    position: absolute
    inset: 0
    width: 100%
    height: 100vh
    transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)

.services-leave-to
    transform: translateX(-100%)
.services
    position: relative
    z-index: 2
    background-image: url("../assets/images/pageAbout/guestRoom.png")
    height: 100vh
    overflow: hidden
    @media (max-width: 1024px)
        overflow: auto
    &__blur
        position: fixed
        left: 0
        top: 0
        bottom: 0
        height: 100vh
        width: 100%
        backdrop-filter: blur(35px)
        background: rgba(0, 0, 0, 0.3)
        z-index: 1
    &__icon-close
        position: fixed
        top: 22px
        right: 150px
        cursor: pointer
        z-index: 99
        display: flex
        align-items: center
        justify-content: center
        width: 37px
        height: 37px
        border-radius: 50%
        background: #ffffff
        @media (max-width: 1024px)
            right: 42px
    &__section
        width: 100%
        display: flex
        align-items: center
    &__right
        position: relative
        z-index: 99
        width: 100%
        display: flex
        flex-direction: column
        padding-top: 50px
        @media (max-width: 1024px)
            width: 100%
            padding-left: 20px
            padding-right: 20px
        //&-price
        //    padding-bottom: 20px
        //&-price__text
        //    color: rgba(51, 51, 51, 1)
        //    font-family: "Bruno Ace SC", sans-serif
        //    font-weight: 400
        //    font-size: 16px
        //    line-height: 28.95px

        &-list
            display: grid
            grid-template-columns: repeat( 3, 25%)
            gap: 20px
            align-items: center
            justify-content: center
            padding-top: 50px
            @media (max-width: 1024px)
                grid-template-columns: repeat( 1, 100%)
                padding-bottom: 40px
            &__item
                display: flex
                align-items: flex-start
                gap: 10px
                span
                    color: $white-1
                    font-size: 14px
                &-circle
                    margin-top: 6px
                    width: 10px
                    height: 10px
                    border-radius: 50%
                    background: $yellow-1



</style>
