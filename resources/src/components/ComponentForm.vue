<template>
    <div class="input__form" v-if="!orderSuccess">
        <div class="input" :style="inputStyleComponent">
            <div class="input__form">
                <div class="input__form-field">
                    <input :type="typeName" :style="inputStyle" :placeholder="placeholderName" v-model="name">
                </div>
                <div class="input__phone">
                    <div class="input__code">
                        <button type="button" class="input__code-btn" @click="codeOpen = !codeOpen">
                            {{ current.flag }} {{ countryCode }}
                        </button>
                        <ul v-if="codeOpen" class="input__code-list">
                            <li v-for="country in countries" :key="country.code" @click="pickCountry(country.code)">
                                {{ country.flag }} {{ country.code }}
                            </li>
                        </ul>
                    </div>
                    <input
                        :placeholder="current.placeholder"
                        :value="phone"
                        inputmode="tel"
                        @keydown="onPhoneKeydown"
                        @input="onPhone"
                    >
                </div>
                <p v-if="error" class="input__error">{{ error }}</p>
                <div class="input__form-variant__response" @click="sendForm">
                    <div class="input__form-send">
                        <span>Обсудить проект</span>
                        <icon-arrow :width="135" :height="21" stroke="#FFAC30" class="input__form-send__svg"/>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <teleport to="body">
        <div class="input__success" v-if="orderSuccess">
                <h1>Спасибо  за вашу заявку!</h1>
            <span>Наш менеджер свяжеться с вами в ближайшее время.</span>
            <button class="input__button" type="button" @click="goHome">
                вернуться на главную
                <IconArrowCustom stroke="rgba(255, 172, 48, 1)" />
            </button>
        </div>
    </teleport>

</template>

<script>
import IconArrow from "../assets/icons/IconArrowCustom.vue";
import {computed, onBeforeUnmount, onMounted, ref, watch} from "vue";
import IconArrowCustom from "../assets/icons/IconArrowCustom.vue";
export default {
    name: "ComponentForm",
    components: {IconArrowCustom, IconArrow},
    props: {
        inputStyleComponent: {
          type: String,
          default: ''
        },
        inputName: {
            type: String,
            default: '',
            require: true
        },
        inputPhone: {
            type: String,
            default: '',
            require: true
        },
        inputStyle: {
            type: String,
            default: ''
        },
        typeName: {
            type: String,
            default: 'text'
        },
        typePhone: {
            type: String,
            default: 'text'
        },
        placeholderName: {
            type: String,
            default: '',
        },
        placeholderPhone: {
            type: String,
            default: '',
        }

    },
    emits: ["close"],

    setup(props, { emit }) {


        const codeOpen = ref(false)

        const pickCountry = (code) => {
            countryCode.value = code
            codeOpen.value = false
        }
        const countries = [
            { code: "+380", flag: "🇺🇦", length: 9, placeholder: "__ ___ __ __" },
            { code: "+48",  flag: "🇵🇱", length: 9, placeholder: "___ ___ ___" },
            { code: "+1",   flag: "🇺🇸", length: 10, placeholder: "___ ___ ____" },
            { code: "+49",  flag: "🇩🇪", length: 11, placeholder: "___ ________" },
            { code: "+44",  flag: "🇬🇧", length: 10, placeholder: "____ ___ ___" },
        ]
        const orderSuccess = ref(false)
        const name = ref("")
        const phone = ref("")
        const error = ref("")
        const countryCode = ref("+380")
        const current = computed(() => countries.find((item) => item.code === countryCode.value))
        const formatPhone = (digits) => digits.replace(/(\d{3})(?=\d)/g, "$1 ").trim()

        const onPhoneKeydown = (event) => {
            const digits = phone.value.replace(/\D/g, "")
            const selected = event.target.selectionStart !== event.target.selectionEnd
            if (/^\d$/.test(event.key) && digits.length >= current.value.length && !selected) {
                event.preventDefault()
            }
        }
        const onKeydown = (event) => {
            if (event.key === "Escape" && orderSuccess.value) resetForm()
        }
        const onPhone = (event) => {
            const raw = event.target.value.replace(/\D/g, "").slice(0, current.value.length)
            phone.value = formatPhone(raw)
            event.target.value = phone.value
        }

        const goHome = () => {
            orderSuccess.value = false
            emit("close")
        }

        const sendForm = () => {
            const nameValue = name.value.trim()
            const digits = phone.value.replace(/\D/g, "")

            if (nameValue.length <= 3) {
                error.value = "Имя должно быть длиннее 3 символов"
                return
            }
            if (/\d/.test(nameValue)) {
                error.value = "Имя не должно содержать цифры"
                return
            }
            if (digits.length !== current.value.length) {
                error.value = `Для ${countryCode.value} нужно ${current.value.length} цифр, сейчас ${digits.length}`
                return
            }

            error.value = ""
            orderSuccess.value = true
        }
        const resetForm = () => {
            name.value = ""
            phone.value = ""
            error.value = ""
            countryCode.value = "+380"
            orderSuccess.value = false
        }
        watch(countryCode, () => {
            phone.value = ""
            error.value = ""
        })
        onMounted(() => window.addEventListener("keydown", onKeydown))
        onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown))

        return { countries, countryCode, current, name, phone, error, onPhone, onPhoneKeydown, sendForm, resetForm, orderSuccess, goHome, pickCountry, codeOpen }
    }
}
</script>

<style lang="sass" scoped>
@import "../css/src/partials/colors"
.input
    position: relative
    background: $white-1
    height: 340px
    width: 740px
    display: flex
    flex-direction: column
    align-items: center
    justify-content: center
    @media (max-width: 1024px)
        width: 80%!important
        padding-left: 20px
        padding-right: 20px
    input
        border: none
        outline: none
        border-bottom: 1px solid rgba(0, 0, 0, 0.15)
        width: 500px
        padding-bottom: 20px
        margin-bottom: 40px
        @media (max-width: 1024px)
            width: 97%

        &::placeholder
            color: rgba(0, 0, 0, 1)
    &__form
        display: flex
        flex-direction: column
        @media (max-width: 1024px)
            width: 100%!important
        &-field
            @media (max-width: 1024px)
                width: 100%!important
    &__phone
        @media (max-width: 1024px)
            width: 100%!important
            input
                width: 70%

        &-variant__response
            text-align: left
            span
                font-family: 'Open Sans', sans-serif
                font-weight: 600
                font-size: 20px
                line-height: 27.24px
                letter-spacing: 12px
                color: $yellow-1
                @media (max-width: 1024px)
                    font-size: 14px
                    letter-spacing: 3px

        &-send
            display: flex
            align-items: center
            justify-content: space-between
            &__svg
                cursor: pointer
    &__code
        margin-top: 17px
        //appearance: none
        //-webkit-appearance: none
        background: transparent
        border: none
        outline: none
        color: #000
        font-family: "Open Sans", sans-serif
        font-size: 16px
        cursor: pointer

        option
            color: #111
            background: #fff
    &__success
        display: flex
        flex-direction: column
        align-items: center
        justify-content: center
        position: fixed
        left: 0
        top: 0
        bottom: 0
        height: 100vh
        width: 100%
        backdrop-filter: blur(35px)
        background: rgba(0, 0, 0, 0.3)
        z-index: 12
        h1, span
            color: $white-1
            margin-bottom: 40px
        span
            margin-top: 16px
            font-family: "Open Sans", sans-serif
            @media (max-width: 1024px)
                font-size: 12px
        &__error
            color: #d14343
            margin: -24px 0 16px
    &__button
        display: flex
        align-items: center
        justify-content: center
        background: transparent
        border: none
        cursor: pointer
        color: $yellow-1
        letter-spacing: 4px
        text-transform: uppercase
        gap: 10px
        svg
            padding-left: 20px
            @media (max-width: 1024px)
                padding: 0
        @media (max-width: 1024px)
            flex-direction: column

@media (max-width: 1024px)
.input
    width: 100% !important
    height: auto
    box-sizing: border-box
    padding: 28px 20px 32px

    .input__form
        width: 100%

    .input__form-field input
        width: 100%
        box-sizing: border-box
        margin-bottom: 28px

    .input__phone
        position: relative
        display: flex
        align-items: center
        gap: 12px
        width: 100%
        border-bottom: 1px solid rgba(0, 0, 0, 0.15)
        margin-bottom: 32px
        padding-bottom: 12px

        input
            flex: 1
            min-width: 0
            width: auto
            margin: 0
            border-bottom: none
            padding: 0

    .input__code
        position: relative
        margin: 0

    .input__code-btn
        border: none
        background: transparent
        padding: 0
        font: inherit
        cursor: pointer
        white-space: nowrap

    .input__code-list
        position: absolute
        top: calc(100% + 6px)
        left: 0
        z-index: 5
        width: 132px
        margin: 0
        padding: 4px 0
        list-style: none
        background: #fff
        border: 1px solid rgba(0, 0, 0, 0.08)
        border-radius: 8px
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08)
        overflow: hidden
        li
            padding: 8px 12px
            font-family: "Open Sans", sans-serif
            font-size: 14px
            line-height: 18px
            color: #111
            cursor: pointer
            &:hover
              background: rgba(0, 0, 0, 0.04)

    .input__form-send
        display: flex
        align-items: center
        justify-content: space-between
        width: 100%
</style>
