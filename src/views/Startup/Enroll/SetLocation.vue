<script setup>
    import {useOptionsStore} from "~/stores/options.js"
    import {useEnrollmentStore} from "~/stores/enroll.js"
    import MainGrid from "~/layout/MainGrid.vue"
    import {useI18n} from "vue-i18n"
    import {ref} from "vue"
    import {ArrowLeft, ArrowRight, Money, Timer} from "@element-plus/icons-vue"

    const { t } = useI18n()
    const tour = ref(true)
    const enroll = useEnrollmentStore()
    const options = useOptionsStore()
    options.getCategoryOptions()
</script>

<template>
    <MainGrid>
        <div style="margin-top: 2em;" class="centered_butt">
            <el-button-group>
                <el-button
                    @click="enroll.previous()"
                    type="primary"
                    size="large"
                    :icon="ArrowLeft"
                >{{ t('previous') }}</el-button>
                <el-button
                    id="button__next"
                    @click="enroll.next()"
                    type="primary"
                    size="large"
                    :disabled="enroll.service.category === null"
                >{{ t('next') }}<el-icon class="el-icon--right"><ArrowRight /></el-icon></el-button>
            </el-button-group>
        </div>
    </MainGrid>
    <el-tour v-model="tour">
        <el-tour-step
            target="#button__next"
            title="Следующее"
            description="После заполнения формы нажмите на кнопку"
        />
    </el-tour>
</template>
