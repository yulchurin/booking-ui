<script setup>
    import MainGrid from "~/layout/MainGrid.vue"
    import { reactive } from "vue"
    import { useI18n } from "vue-i18n"
    import { useAuthenticationStore } from "~/stores/auth.js"
    import { goToRoute, isValidEmail } from "~/scripts/Tools.js"

    const { t } = useI18n()
    const auth = useAuthenticationStore()

    const form = reactive({
        email: "",
        password: "",
        password_confirmation: "",
        agreement: false,
    })

    function login() {
        goToRoute('/login')
    }

    function register() {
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
        if (! form.agreement) {
            alert(t('auth.confirm.agreement'))
            return
        }
        if (form.password !== form.password_confirmation) {
            alert(t('auth.confirm.pass'))
            return
        }

        auth.register(form)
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
            /><br>
            <el-input
                size="large"
                v-model="form.password_confirmation"
                class="mt1e"
                :placeholder="t('auth.confirm.pass')"
            /><br>

            <el-checkbox size="large" v-model="form.agreement" class="mt1e">
                {{ t('setup.iAgree') }}
                <el-link type="primary" href="/agreement">{{ t('setup.withTheRules') }}</el-link>
                {{ t('setup.ofUsing') }}
            </el-checkbox>

            <br>
            <el-button size="large" class="mt1e" @click="register" type="primary">{{ t('auth.sign') }}</el-button><br>
        </div>

        <el-divider>
            <el-text> {{ t('setup.or') }} </el-text>
        </el-divider>
        <div class="centered_butt">
            <el-button
                @click="login"
                size="large"
                class="mt1e"
            >{{ t('auth.login') }}</el-button>
        </div>
    </MainGrid>
</template>
