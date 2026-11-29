<template>
    <header-component/>
    <div class="pages">
        <router-view v-slot="{ Component }">
            <transition
                :name="pageTransition"
                @after-leave="pageTransition = ''"
            >
                <component :is="Component" :key="$route.fullPath" />
            </transition>
        </router-view>
    </div>
</template>
<script>
import HeaderComponent from "../components/layouts/HeaderComponent.vue";
import { onBeforeUnmount, onMounted } from "vue"
import { useRouter } from "vue-router"
import { pageTransition } from "../halpers/pageTransition"
export default {
        name: 'MainLayout',
        components: {HeaderComponent},
    setup() {
        const router = useRouter()
        const stop = router.beforeEach((to, from) => {
            if (from.name === "pageListServices") pageTransition.value = ""
        })
        onBeforeUnmount(stop)
        return { pageTransition }
    }
};
</script>
<style lang="sass">

.pages
    position: relative
    overflow: hidden
    height: 100vh
    @media (min-width: 375px)
        overflow: auto


.services-enter-active,
.services-leave-active
    position: absolute
    inset: 0
    width: 100%
    height: 100vh
    transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)

.services-leave-to
    transform: translateX(-100%)

.services-enter-from
    transform: translateY(100%)

.services-enter-to,
.services-leave-from
    transform: translate(0, 0)
</style>
