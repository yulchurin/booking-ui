<script setup>
    import MainGrid from "~/layout/MainGrid.vue"
    import { reactive } from "vue"
    import { useI18n } from "vue-i18n"
    import { telegramLoginTemp } from 'vue3-telegram-login'
    import { ref } from 'vue'
    import { useApplicationStore } from "~/stores/application.js"
    import { useAuthenticationStore } from "~/stores/auth.js"
    import { goToRoute, isValidEmail } from "~/scripts/Tools.js"

    const { t } = useI18n()
    const app = useApplicationStore()
    const auth = useAuthenticationStore()

    const form = reactive({
        email: "",
        password: "",
    })

    const isLoaded = ref(false)

    function telegramLoadedCallbackFunc () {
        isLoaded.value = true
    }

    function yourCallbackFunction (user) {
        auth.loginByTg(user)
    }

    function login() {
        if (! form.email) {
            alert(t('auth.input.email'))
            return
        }
        if (! isValidEmail(form.email)) {
            alert(t('auth.input.correctEmail'))
            return
        }
        if (! form.password) {
            alert(t('auth.input.pass'))
            return
        }

        auth.login(form)
    }

    function register() {
        goToRoute('/register')
    }
</script>

<template>
    <MainGrid>
        <div class="centered_butt">
            <el-input
                size="large"
                v-model="form.email"
                :placeholder="t('auth.input.email')"
            /><br>
            <el-input
                size="large"
                v-model="form.password"
                class="mt1e"
                :placeholder="t('auth.input.pass')"
            /><br><br>
            <el-button
                @click="login"
                type="primary"
                size="large" class="mt1e"
            >{{ t('auth.login') }}</el-button><br>
        </div>
        <el-divider>
            <el-text> {{ t('setup.or') }} </el-text>
        </el-divider>
        <div class="centered_butt">
            <telegram-login-temp
                mode="callback"
                telegram-login="bookingmates_bot"
                @loaded="telegramLoadedCallbackFunc"
                @callback="yourCallbackFunction"
            />
        </div>
        <el-divider>
            <el-text> {{ t('setup.or') }} </el-text>
        </el-divider>
        <div class="centered_butt">
            <el-button
                @click="register"
                size="large"
                class="mt1e"
            >{{ t('auth.register') }}</el-button>
        </div>
    </MainGrid>
</template>
