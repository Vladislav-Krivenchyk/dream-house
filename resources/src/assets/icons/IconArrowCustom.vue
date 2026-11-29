<template>
    <svg :width="width" :height="height" viewBox="0 0 136 23" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="-4.37114e-08" y1="11.5" x2="115" y2="11.5" :stroke="stroke"/>
        <path d="M119 1L135 11.5L119 22" :stroke="stroke"/>
    </svg>
</template>

<script>
export default {
    name: "IconArrowCustom",
    props: {
        width: {
            type: Number,
            default: 136
        },
        height: {
            type: Number,
            default: 23
        },
        stroke: {
            type: String,
            default: ''
        }
    }
}
</script>

<style scoped>

</style>
