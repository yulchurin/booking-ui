<script setup>
    import {computed, onMounted, reactive, ref} from "vue"
    import MainGrid from "~/layout/MainGrid.vue"
    import { useRouter, useRoute } from 'vue-router'
    import api from "~/api/axiosHttpClient.js"
    import { useI18n } from 'vue-i18n'
    import { CircleClose, Coffee } from "@element-plus/icons-vue"
    import { restoreFromApiResponse, weekdays} from "~/scripts/WeekDays.js"
    import { useApplicationStore } from "~/stores/application.js"

    const router = useRouter()
    const scheduleId = router.currentRoute.value.params.id
    const locale = navigator.language.substring(0, 2)
    const dialog = ref(false)
    const hasBreak = ref(false)
    const { t } = useI18n()
    const app = useApplicationStore()

    const frozen = reactive({
        startDate: null,
        endDate: null,
        startTime: null,
        endTime: null,
        quant: 30,
        daysOfWeek: [],
        autoConfirm: null,
        excludeDaysOff: null,
        description: null,
        breakStart: null,
        breakEnd: null,
        declineAffected: false,
    })

    const slots = reactive({
        startDate: null,
        endDate: null,
        startTime: "10:00",
        endTime: "19:00",
        quant: 30,
        daysOfWeek: [],
        autoConfirm: false,
        excludeDaysOff: false,
        description: null,
        breakStart: null,
        breakEnd: null,
        declineAffected: false,
    })

    const checkAllDays = ref(false)
    const isIndeterminate = ref(false)

    function handleCheckAllChange() {
        slots.daysOfWeek = slots.daysOfWeek.length > 0 ? [] : weekdays
        isIndeterminate.value = slots.daysOfWeek.length > 0 && slots.daysOfWeek.length < weekdays.length
    }

    function handleCheckedWeekdaysChange() {
        const checkedCount = slots.daysOfWeek.length
        checkAllDays.value = checkedCount === slots.daysOfWeek.length
        isIndeterminate.value = slots.daysOfWeek.length > 0 && slots.daysOfWeek.length < weekdays.length
    }


    function submit() {
        dialog.value = true
    }

    function hideDialog() {
        dialog.value = false
    }

    function setToAffect() {
        dialog.value = false
        if (JSON.stringify(frozen) === JSON.stringify(slots)) {
            return
        }

        slots.declineAffected = true
        sendToApi()
    }

    function setToNotAffect() {
        dialog.value = false
        if (JSON.stringify(frozen) === JSON.stringify(slots)) {
            return
        }

        slots.declineAffected = false
        sendToApi()
    }

    function sendToApi() {
        app.processing = true
        api
            .put(`/schedule/${scheduleId}`, slots)
            .then(r => {
                router.push('/result/success/schedule')
            })
            .finally(() => {
                app.processing = false
            })
    }

    function getSchedule() {
        app.processing = true
        api
            .get(`schedule/${scheduleId}`)
            .then(r => {
                Object.assign(slots, r.data.data)
                slots.daysOfWeek = restoreFromApiResponse(slots.daysOfWeek)
                handleCheckedWeekdaysChange()
                Object.assign(frozen, r.data.data)
                frozen.daysOfWeek = restoreFromApiResponse(frozen.daysOfWeek)

                if (slots.breakStart !== null || slots.breakEnd !== null) {
                    hasBreak.value = true
                }
            })
            .finally(() => {
                app.processing = false
            })
    }

    const disabledDate = (time) => {
        return time.getTime() < Date.now() - 86400000
    }

    function addBreak() {
        hasBreak.value = true
        slots.breakStart = "14:00"
        slots.breakEnd = "15:00"
    }

    function removeBreak() {
        hasBreak.value = false
        slots.breakStart = null
        slots.breakEnd = null
    }

    function isDateLessThanToday() {
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        const picked = new Date(slots.startDate)
        picked.setHours(0, 0, 0, 0)

        return slots.startDate < today || slots.endDate < today
    }

    function breakIncorrect() {
        if (hasBreak.value === false) {
            return false
        }

        if (hasBreak.value === true && (slots.breakStart === null || slots.breakEnd === null)) {
            return true
        }

        return slots.startTime > slots.breakStart || slots.breakEnd > slots.endTime
    }

    const disableSubmit = computed(() => {
        if (slots.startDate === null || slots.endDate === null || slots.startTime === null || slots.endTime === null) {
            return true
        }

        if (slots.startDate.length === 0 || slots.endDate.length === 0 || slots.startTime.length === 0 || slots.endTime.length === 0) {
            return true
        }

        if (isDateLessThanToday()) {
            return true
        }

        if (breakIncorrect()) {
            return true
        }

        return slots.daysOfWeek.length === 0
    })

    onMounted(() => {
        getSchedule()
    })
</script>

<template>
    <MainGrid>
        <div class="centered_butt">
            <el-space direction="vertical" size="large">
                <el-date-picker
                    v-model="slots.startDate"
                    type="date"
                    format="DD MMM YYYY"
                    value-format="YYYY-MM-DD"
                    :placeholder="t('slots.startDate')"
                    size="large"
                    :disabled-date="disabledDate"
                />
                <el-date-picker
                    v-model="slots.endDate"
                    type="date"
                    format="DD MMM YYYY"
                    value-format="YYYY-MM-DD"
                    :placeholder="t('slots.endDate')"
                    size="large"
                    :disabled-date="disabledDate"
                />
                <el-time-picker
                    v-model="slots.startTime"
                    :placeholder="t('slots.selectTime')"
                    format="HH:mm"
                    value-format="HH:mm"
                    size="large"
                />
                <el-time-picker
                    v-model="slots.endTime"
                    :placeholder="t('slots.selectTime')"
                    format="HH:mm"
                    value-format="HH:mm"
                    size="large"
                />
                <el-input-number
                    size="large"
                    v-model="slots.quant"
                    :placeholder="t('slots.quant')"
                />
            </el-space>
        </div>

        <el-divider />

        <div style="margin-top: 2em; margin-bottom: 1em;" class="centered_butt" v-if="hasBreak">
            <el-space direction="vertical" size="large">
                <el-time-picker
                    v-model="slots.breakStart"
                    :placeholder="t('slots.selectBreakTimeStart')"
                    format="HH:mm"
                    value-format="HH:mm"
                    size="large"
                />
                <el-time-picker
                    v-model="slots.breakEnd"
                    :placeholder="t('slots.selectBreakTimeEnd')"
                    format="HH:mm"
                    value-format="HH:mm"
                    size="large"
                />
            </el-space>
        </div>

        <div class="centered_butt">
            <el-button
                @click="addBreak"
                type="success"
                size="large"
                v-if="! hasBreak"
                :icon="Coffee"
            >{{ t('slots.addBreak') }}</el-button>

            <el-button
                @click="removeBreak"
                type="danger"
                size="large"
                v-if="hasBreak"
                :icon="CircleClose"
            >{{ t('slots.removeBreak') }}</el-button>
        </div>

        <el-divider />

        <div class="centered_butt">
            <el-checkbox
                v-model="checkAllDays"
                :indeterminate="isIndeterminate"
                @change="handleCheckAllChange"
            >
                {{ t('slots.checkAll') }}
            </el-checkbox>
            <el-checkbox-group
                v-model="slots.daysOfWeek"
                @change="handleCheckedWeekdaysChange"
                size="small"
            >
                <el-checkbox-button v-for="weekday in weekdays" :key="weekday" :label="weekday" :value="weekday">
                    {{ weekday[locale] }}
                </el-checkbox-button>
            </el-checkbox-group>
        </div>

        <el-divider />

        <div class="centered_butt">
            <el-checkbox v-model="slots.autoConfirm" :label="t('slots.autoConfirm')" size="large" />
            <el-checkbox v-model="slots.excludeDaysOff" :label="t('slots.excludeDaysOff')" size="large" />
        </div>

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
