<template>
    <div class="gallery-according">

        <!-- Блок ELITE -->
        <div class="gallery-according__section gallery-according__section--elite">
            <img src="../assets/images/pageGallery/elite.png" alt="" class="gallery-according__img">
            <div class="gallery-according__overlay"></div>
            <h2 class="gallery-according__title">elite</h2>
        </div>

        <!-- Блок VIP -->
        <div
            @mouseenter="isVipHovered = true"
            @mouseleave="isVipHovered = false"
            class="gallery-according__section gallery-according__section--vip"
            :class="{ 'is-active': isVipHovered }"
        >
            <img src="../assets/images/pageGallery/vip.png" alt="" class="gallery-according__img">
            <div class="gallery-according__overlay"></div>
            <h2  class="gallery-according__title">vip</h2>

            <!-- Выпадающий список (появляется только при наведении) -->
            <div class="gallery-according__content">
                <div class="gallery-according__radius">
                    <h1>vip</h1>
                </div>


                <div class="gallery-according__links">
                    <router-link @mouseover="hoverLinkGallery = true ?? false"  @mouseleave="hoverLinkGallery = false "   :to="{ name: 'sliderIndex'}" class="gallery-according__link">
                        <span class="gallery-according__link-inner">
                        Галерея
                        <IconArrowCustom
                            :stroke="hoverLinkGallery ? 'rgba(255, 172, 48, 1)' : '#fff'"
                            :height="18"
                        />
                        </span>

                    </router-link>

                    <router-link
                        @mouseover="hoverLinkList= true ?? false"
                        @mouseleave="hoverLinkList = false"
                        :to="{ name: 'pageListServices'}"
                        class="gallery-according__link"
                        @click="pageTransition = 'services'"
                    >
                        <span class="gallery-according__link-inner">

                        Список услуг
                        <IconArrowCustom :stroke="hoverLinkList ? 'rgba(255, 172, 48, 1)' : '#fff'" />
                        </span>
                    </router-link>

                </div>
            </div>
        </div>

        <!-- Блок EXTRA -->
        <div class="gallery-according__section gallery-according__section--extra">
            <img src="../assets/images/pageGallery/extra.png" alt="" class="gallery-according__img">
            <div class="gallery-according__overlay"></div>
            <h2 class="gallery-according__title">extra</h2>
        </div>

    </div>
</template>

<script>
import IconArrowCustom from "../assets/icons/IconArrowCustom.vue";
import { ref } from "vue";
import {pageTransition} from "../halpers/pageTransition";
export default {
    name: "PageGallery",

    components: { IconArrowCustom, transition: pageTransition },
    setup() {
        const isVipHovered = ref(false);
        const hoverLinkGallery = ref(false)
        const hoverLinkList = ref(false)

        return {
            isVipHovered,
            hoverLinkGallery,
            hoverLinkList,
            pageTransition
        };
    },
}
</script>

<style scoped lang="sass">
@import "../css/src/partials/colors"

.gallery-according
    display: flex
    height: 100vh
    width: 100%
    overflow: hidden
    @media (min-width: 375px)
        flex-direction: column

    &__section
        position: relative
        flex: 1 1 0
        overflow: hidden
        display: flex
        flex-direction: column
        align-items: center
        justify-content: center
        transition: flex 0.7s cubic-bezier(0.4, 0, 0.2, 1)

        &--vip.is-active
            flex: 1.5 1 0

    &__img
        position: absolute
        inset: 0
        width: 100%
        height: 100%
        object-fit: cover
        z-index: 0

    &__overlay
        position: absolute
        inset: 0
        background: rgba(0, 0, 0, 0.6)
        z-index: 1
        pointer-events: none

    // Обычный заголовок (ELITE, EXTRA, VIP)
    &__title
        position: absolute
        z-index: 2
        font-family: "Bruno Ace SC", sans-serif
        font-size: 36px
        line-height: 43.42px
        text-align: center
        font-weight: 400
        color: $white-1
        margin: 0
        transition: opacity 0.4s ease, transform 0.4s ease

    &__section--vip &__title
        color: $yellow-1

    // Когда VIP активен — обычный заголовок исчезает
    &__section--vip.is-active &__title
        opacity: 0
        transform: translateY(-20px) // Уезжает немного вверх
        pointer-events: none

    // Появляющийся контент (Круг + Ссылки)
    &__content
        position: absolute
        z-index: 3
        display: flex
        align-items: center
        justify-content: center
        width: 100%
        height: 100%
        gap: 20px

        // Начальное скрытое состояние
        opacity: 0
        visibility: hidden
        transform: translateY(20px) // Появляется снизу вверх
        transition: opacity 0.4s ease, transform 0.4s ease, visibility 0s linear 0.4s
        @media (max-width: 1024px)
            flex-direction: column

    // Когда VIP активен — контент появляется
    &__section--vip.is-active &__content
        opacity: 1
        visibility: visible
        transform: translateY(0)
        transition-delay: 0.2s // Небольшая задержка, чтобы блок сначала расширился

    // Круг с надписью VIP
    &__radius
        width: 178px
        height: 160px
        border-radius: 50%
        border-right: 2px solid rgba(196, 196, 196, 1)
        display: flex
        align-items: center
        justify-content: center
        @media (max-width: 1024px)
            border-right: none
            border-bottom: 2px solid rgba(196, 196, 196, 1)

        h1
            font-family: "Bruno Ace SC", sans-serif
            font-weight: 300
            font-size: 36px
            line-height: 43.42px
            color: $yellow-1
            text-align: center
            text-transform: uppercase
            margin: 0

    // Ссылки
    &__links
        display: flex
        flex-direction: column
        //justify-content: center
        gap: 20px

    &__link
        display: block
        align-items: center
        gap: 10px
        color: #fffaf0
        text-decoration: none
        font-family: "Open Sans", sans-serif
        font-size: 14px
        text-transform: uppercase
        letter-spacing: 6px
        cursor: pointer
        backface-visibility: hidden
        transition: color 0.3s ease-out
        &:hover
            color: $yellow-1
            .gallery-according__link-inner
                transform: scale(1)

    &__link-inner
        display: flex
        align-items: center
        gap: 10px
        will-change: transform
        transform: scale(0.9524)          // 1 / 1.05 — тот же визуальный «+5%» на ховере
        transform-origin: left center
        backface-visibility: hidden
        -webkit-font-smoothing: antialiased
        transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)

</style>
