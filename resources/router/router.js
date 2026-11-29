import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'MainLayout',
            component: () => import('../js/App.vue'),
            children: [
                {
                    path: '',
                    name: 'mainLayout',
                    component: () => import('../src/layouts/MainLayout.vue'),
                    children: [
                        {
                            path: '/',
                            name: 'pageIndex',
                            component: () => import('../src/pages/IndexPage.vue')
                        },
                        {
                            path: '/contact',
                            name: 'contactPage',
                            component: () => import('../src/pages/ContactPage.vue')
                        },
                        {
                            path: '/gallery',
                            name: 'sliderIndex',
                            component: () => import('../src/components/SliderIndex.vue')
                        },
                        {
                            path: '/menu',
                            name: 'menuComponent',
                            component: () => import('../src/components/MenuComponent.vue')
                        },
                        {
                            path: '/services',
                            name: 'pageListServices',
                            component: () => import('../src/pages/PageListServices.vue')
                        },
                        {
                            path: '/list-services',
                            name: 'pageListOfServices',
                            component: () => import('../src/pages/PageListOfServices.vue')
                        },
                        {
                            path: '/elite',
                            name: 'sliderElite',
                            component: () => import('../src/components/ComponentSliderElite.vue')
                        },
                        {
                            path: '/vip',
                            name: 'sliderVip',
                            component: () => import('../src/components/ComponentSliderVip.vue')
                        },
                        {
                            path: '/extra',
                            name: 'sliderExtra',
                            component: () => import('../src/components/ComponentSliderExtra.vue')
                        },
                    ]
                }
            ]
        }
    ]

})

export default router
