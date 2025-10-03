<script setup>
    import MainGrid from "~/layout/MainGrid.vue"
    import { useI18n } from "vue-i18n"
    import { useRouter } from "vue-router"
    const { t } = useI18n()
    const router = useRouter()

    function allowLocation() {
        goToMain()
    }

    function lookAround() {
        goToMain()
    }

    function goToMain() {
        router.push('/home')
    }
</script>

<template>
    <MainGrid>
        <div class="centered_butt">
            <img src="/img/hello.png" alt="" />
        </div>

        <div class="centered_butt cc__">
            <el-text size="large">{{ t('setup.pleaseAllowLocation') }}</el-text>
        </div>

        <div class="centered_butt" style="margin-top: 5em;">
            <el-button size="large" type="primary" @click="allowLocation">{{ t('home.allowLocation') }}</el-button>
        </div>
        <el-divider>
            <el-text> {{ t('setup.or') }} </el-text>
        </el-divider>
        <div class="centered_butt" style="margin-top: 1em;">
            <el-button size="small" type="info" @click="lookAround">{{ t('setup.wantToLookAround') }}</el-button>
        </div>
    </MainGrid>
</template>
