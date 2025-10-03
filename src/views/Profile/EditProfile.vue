<script setup>
    import MainGrid from "~/layout/MainGrid.vue"
    import { useI18n } from "vue-i18n"
    import { useApplicationStore } from "~/stores/application.js"
    import { useAuthenticationStore } from "~/stores/auth.js"
    import { isValidEmail } from "~/scripts/Tools.js"
    import { reactive } from "vue"
    import { vMask } from "@opentf/vue-input-mask"

    const { t } = useI18n()
    const app = useApplicationStore()
    const auth = useAuthenticationStore()

    const form = reactive({
        password: "",
        password_confirmation: "",
    })

    function submit() {
        if (auth.user.email && !isValidEmail(auth.user.email)) {
            alert(t('auth.input.correctEmail'))
            return
        }

        alert('good')
        auth.store()
    }
</script>

<template>
    <MainGrid>
        <div class="centered_butt">
            <el-input
                size="large"
                v-model="auth.user.email"
                :placeholder="t('auth.input.email')"
            /><br>
            <el-input
                size="large"
                class="mt1e"
                v-model="auth.user.phone"
                v-mask="{ mask: '+7 (###) ###-##-##' }"
                clearable
                :placeholder="t('auth.input.phone')"
            /><br>
            <el-input
                size="large"
                class="mt1e"
                v-model="auth.user.name"
                :placeholder="t('auth.input.name')"
            /><br>
            <el-input
                size="large"
                class="mt1e"
                v-model="auth.user.nickname"
                :placeholder="t('auth.input.nickname')"
            /><br>

            <el-divider />
            reset password...
            <el-input
                size="large"
                v-model="form.password"
                class="mt1e"
                :placeholder="t('auth.input.pass')"
            /><br>

            <el-divider />

            <el-button
                @click="submit"
                type="primary"
                size="large" class="mt1e"
            >{{ t('submit') }}</el-button><br>
        </div>
    </MainGrid>
</template>
