<template>
    <div class="order">
        <div class="order__form" v-if="isActiveForm">
            <div>
                <input class="order__input" v-model="name" placeholder="Ваше имя" />
                <div class="order__phone" style="display: flex">
                    <select v-model="countryCode" class="order__code" >
                        <option v-for="country in countries" :key="country.code" :value="country.code">
                            {{ country.flag }} {{ country.code }}
                        </option>
                    </select>
                    <input
                        class="order__input"
                        :class="{ 'is-error': error }"
                        :value="phone"
                        inputmode="tel"
                        :placeholder="current.placeholder"
                        @keydown="onPhoneKeydown"
                        @input="onPhone"
                    />
                </div>
                <p v-if="error" class="order__error">{{ error }}</p>
            </div>
            <button class="order__button" type="button" @click="sendForm">
                заказать звонок
                <IconArrowCustom stroke="rgba(255, 172, 48, 1)" />
            </button>
        </div>

        <div class="order__success" v-if="orderSuccess">
            <h1>Спасибо <br> за вашу заявку!</h1>
            <span>Наш менеджер свяжеться с вами в ближайшее время.</span>
            <button class="order__button" type="button" style="width: 30%; margin-top: 8rem" @click="emit('close')">
                вернуться на главную
                <IconArrowCustom stroke="rgba(255, 172, 48, 1)" />
            </button>
        </div>
    </div>
</template>

<script>
import IconArrowCustom from "../assets/icons/IconArrowCustom.vue";
import { onBeforeUnmount, onMounted, ref, computed , watch} from "vue";


export default {
    name: "OrderCall",
    components: { IconArrowCustom },
    emits: ["close"],



    setup(_, { emit }) {
        const countries = [
            { code: "+380", flag: "🇺🇦", length: 9, placeholder: "XX XXX XX XX" },
            { code: "+48",  flag: "🇵🇱", length: 9, placeholder: "XXX XXX XXX" },
            { code: "+1",   flag: "🇺🇸", length: 10, placeholder: "XXX XXX XXXX" },
            { code: "+49",  flag: "🇩🇪", length: 11, placeholder: "XXX XXXXXXXX" },
            { code: "+44",  flag: "🇬🇧", length: 10, placeholder: "XXXX XXX XXX" },
        ]
        const isActiveForm = ref(true)
        const orderSuccess = ref(false)
        const name = ref("")
        const error = ref("")
        const countryCode = ref("+380")
        const phone = ref("")



        const current = computed(() => countries.find((item) => item.code === countryCode.value))
        // const nationalDigits = (value) => value.replace(/\D/g, "").slice(0, current.value.length)




        const sendForm = () => {
            const digits = phone.value.replace(/\D/g, "")
            const need = current.value.length

            const nameValue = name.value.trim()

            if (nameValue.length <= 3) {
                error.value = "Имя должно быть длиннее 3 символов"
                return
            }
            if (/\d/.test(nameValue)) {
                error.value = "Имя не должно содержать цифры"
                return
            }
            if (digits.length !== need) {
                error.value = `Для ${countryCode.value} нужно ${need} цифр, сейчас ${digits.length}`
                return
            }

            error.value = ""
            isActiveForm.value = false
            orderSuccess.value = true
        }
        const formatPhone = (digits) => digits.replace(/(\d{3})(?=\d)/g, "$1 ").trim()


        const onPhone = (event) => {
            const raw = event.target.value.replace(/\D/g, "").slice(0, current.value.length)
            phone.value = formatPhone(raw)
            event.target.value = phone.value
        }
        const onPhoneKeydown = (event) => {
            const input = event.target
            const digits = phone.value.replace(/\D/g, "")
            const selected = input.selectionStart !== input.selectionEnd

            if (/^\d$/.test(event.key) && digits.length >= current.value.length && !selected) {
                event.preventDefault()
                return
            }

            if (event.key !== "Backspace" && event.key !== "Delete") return

            const start = input.selectionStart
            const end = input.selectionEnd
            event.preventDefault()

            const before = phone.value.slice(0, start).replace(/\D/g, "").length
            const selectedCount = start === end ? 0 : phone.value.slice(start, end).replace(/\D/g, "").length
            const cut = event.key === "Backspace" && !selectedCount ? 1 : selectedCount || 1
            const from = event.key === "Backspace" && !selectedCount ? Math.max(0, before - 1) : before

            phone.value = formatPhone(digits.slice(0, from) + digits.slice(from + cut))
            input.value = phone.value
        }
        const onKeydown = (event) => {
            if (event.key === "Escape") emit("close")
        }
        watch(countryCode, () => {
            phone.value = ""
            error.value = ""
        })

        onMounted(() => window.addEventListener("keydown", onKeydown))
        onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown))


        return { isActiveForm, orderSuccess, name, phone, error, sendForm, emit, onPhone, onPhoneKeydown ,countryCode, countries, current }
    }
}
</script>

<style lang="sass" scoped>
@import "../css/src/partials/colors"
.order
    position: fixed
    left: 0
    top: 0
    bottom: 0
    height: 100vh
    width: 100%
    backdrop-filter: blur(35px)
    background: rgba(0, 0, 0, 0.3)
    z-index: 1
    &__code
        margin-top: 17px
        appearance: none
        -webkit-appearance: none
        background: transparent
        border: none
        outline: none
        color: $white-1
        font-family: "Open Sans", sans-serif
        font-size: 16px
        cursor: pointer

        option
            color: #111
            background: #fff
    &__error
        margin: 12px 0 0
        color: #ff6b6b
        font-family: "Open Sans", sans-serif
        font-size: 14px

    &__input.is-error
        border-bottom-color: #ff6b6b !important
    &__form, &__success
        display: flex
        flex-direction: column
        justify-content: center
        align-items: center
        height: 100%
        span
            font-weight: 400
            font-size: 16px
            line-height: 30px
            font-family: "Open Sans", sans-serif
            color: $white-1
            margin-top: 50px

        h1
            font-family: "Open Sans", sans-serif
            font-weight: 500
            font-size: 36px
            line-height: 49px
            color: $white-1
            text-align: center
            display: flex
            justify-content: center

    &__input
        display: flex
        flex-direction: column
        justify-content: center
        align-items: center
        border-bottom: 2px solid rgba(255, 255, 255, 0.15)!important
        padding: 20px 0px
        margin-top: 20px
        width: 500px
    &__button
        outline: none
        background: transparent
        border: none
        cursor: pointer
        margin-top: 40px
        font-weight: 300
        font-size: 20px
        line-height: 27.24px
        letter-spacing: 8px
        color: $yellow-1
        display: flex
        justify-content: space-between
        width: 500px
        text-transform: uppercase
        svg
            margin-left: 10px
input
    border: none!important
    outline: none!important
    background: none!important
    color: $white-1
    &::placeholder
        color: $white-1




</style>
