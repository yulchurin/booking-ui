<script setup>
    import { useRouter } from "vue-router"
    import { useI18n } from 'vue-i18n'
    import CenteredGrid from "~/layout/CenteredGrid.vue"
    const locale = navigator.language
    const { t } = useI18n()
    const router = useRouter()

    const whereToGo = router.currentRoute.value.params.where

    function goHome() {
        router.push('/')
    }

    function goToBookings() {
        router.push('/bookings')
    }

    function goToSchedule() {
        router.push('/schedule')
    }
</script>

<template>
    <CenteredGrid>
        <el-row>
            <el-col :sm="12" :lg="6">
                <el-result
                    icon="success"
                    :title="t('result.success')"
                    :sub-title="t('result.successSubTitle')"
                >
                    <template #extra>
                        <el-button type="primary" @click="goHome">{{ t('result.goHome') }}</el-button>

                        <el-button
                            type="primary"
                            @click="goToBookings"
                            v-if="whereToGo === 'bookings'"
                        >{{ t('result.goToBookings') }}</el-button>

                        <el-button
                            type="primary"
                            @click="goToSchedule"
                            v-if="whereToGo === 'schedule'"
                        >{{ t('result.goToSchedule') }}</el-button>
                    </template>
                </el-result>
            </el-col>
        </el-row>
    </CenteredGrid>
</template>
