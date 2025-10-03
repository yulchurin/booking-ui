<script setup>
    import { computed, reactive, ref } from "vue"
    import { useRouter } from "vue-router"
    import MainGrid from "~/layout/MainGrid.vue"
    import { useI18n } from "vue-i18n"
    import api from "~/api/axiosHttpClient.js"
    import { useApplicationStore } from "~/stores/application.js"

    const router = useRouter()
    const { t } = useI18n()
    const scheduleId = router.currentRoute.value.params.id
    const dialog = ref(false)
    const app = useApplicationStore()

    const exception = reactive({
        startDate: null,
        endDate: null,
        startTime: "00:00",
        endTime: "23:59",
        description: null,
        declineAffected: false,
    })

    function submit() {
        dialog.value = true
    }

    function hideDialog() {
        dialog.value = false
    }

    function setToAffect() {
        dialog.value = false
        exception.declineAffected = true
        sendToApi()
    }

    function setToNotAffect() {
        dialog.value = false
        exception.declineAffected = false
        sendToApi()
    }

    function sendToApi() {
        app.processing = true
        api
            .patch(`/schedule/${scheduleId}`, exception)
            .then(r => {
                router.push('/result/success/exception')
            })
            .finally(() => {
                app.processing = false
            })
    }

    const disabledDate = (time) => {
        return time.getTime() < Date.now() - 86400000
    }

    function isDateLessThanToday() {
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        const picked = new Date(exception.startDate)
        picked.setHours(0, 0, 0, 0)

        return exception.startDate < today || exception.endDate < today
    }

    const disableSubmit = computed(() => {
        if (exception.startDate === null || exception.endDate === null || exception.startTime === null || exception.endTime === null) {
            return true
        }

        if (exception.startDate.length === 0 || exception.endDate.length === 0 || exception.startTime.length === 0 || exception.endTime.length === 0) {
            return true
        }

        return !!isDateLessThanToday()
    })
</script>

<template>
    <MainGrid>
        <div class="centered_butt">
            <el-space direction="vertical" size="large">
                <el-date-picker
                    v-model="exception.startDate"
                    type="date"
                    format="DD MMM YYYY"
                    value-format="YYYY-MM-DD"
                    :placeholder="t('slots.startDate')"
                    size="large"
                    :disabled-date="disabledDate"
                />
                <el-date-picker
                    v-model="exception.endDate"
                    type="date"
                    format="DD MMM YYYY"
                    value-format="YYYY-MM-DD"
                    :placeholder="t('slots.endDate')"
                    size="large"
                    :disabled-date="disabledDate"
                />
                <el-time-picker
                    v-model="exception.startTime"
                    :placeholder="t('slots.selectTime')"
                    format="HH:mm"
                    value-format="HH:mm"
                    size="large"
                />
                <el-time-picker
                    v-model="exception.endTime"
                    :placeholder="t('slots.selectTime')"
                    format="HH:mm"
                    value-format="HH:mm"
                    size="large"
                />
            </el-space>
        </div>

        <el-divider />

        <el-input
            v-model="exception.description"
            style="width: 100%; margin-top: 0.5em;"
            :autosize="{ minRows: 2, maxRows: 4 }"
            type="textarea"
            :placeholder="t('description')"
        />

        <el-divider />

        <div style="margin-top: 2em;" class="centered_butt">
            <el-button
                @click="submit"
                :disabled="disableSubmit"
                type="primary"
                size="large"
                round
            >{{ t('submit') }}</el-button>
        </div>
    </MainGrid>

    <el-dialog
        v-model="dialog"
        fullscreen
        top="40vh"
        width="70%"
        draggable
    >
        <MainGrid>
            <div class="centered_butt">
                <el-text size="large">{{ t('slots.affected') }}</el-text>
            </div>
        </MainGrid>
        <template #footer>
            <div class="dialog-footer centered_butt">
                <el-button type="danger" size="large" @click="setToAffect">
                    {{ t('slots.declineAffected') }}
                </el-button>
                <el-button type="success" size="large" @click="setToNotAffect">
                    {{ t('slots.doNotDeclineAffected') }}
                </el-button>
            </div>
            <el-divider />
            <div class="dialog-footer centered_butt">
                <el-button type="primary" size="large" @click="hideDialog">
                    {{ t('cancelAction') }}
                </el-button>
            </div>
        </template>
    </el-dialog>
</template>
