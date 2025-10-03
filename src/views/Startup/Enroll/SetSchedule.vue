<script setup>
    import {ArrowLeft, ArrowRight, CircleClose, Coffee} from "@element-plus/icons-vue"
    import { weekdays } from "~/scripts/WeekDays.js"
    import MainGrid from "~/layout/MainGrid.vue"
    import { useEnrollmentStore } from "~/stores/enroll.js"
    import {computed, ref} from "vue"
    import {useI18n} from "vue-i18n"

    const locale = navigator.language.substring(0, 2)
    const enroll = useEnrollmentStore()

    const { t } = useI18n()
    const tour = ref(true)
    const hasBreak = ref(false)
    const checkAllDays = ref(false)
    const isIndeterminate = ref(false)

    function isDateLessThanToday() {
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        const picked = new Date(enroll.schedule.startDate)
        picked.setHours(0, 0, 0, 0)

        return enroll.schedule.startDate < today || enroll.schedule.endDate < today
    }

    function breakIncorrect() {
        if (hasBreak.value === false) {
            return false
        }

        if (hasBreak.value === true && (enroll.schedule.breakStart === null || enroll.schedule.breakEnd === null)) {
            return true
        }

        return enroll.schedule.startTime > enroll.schedule.breakStart || enroll.schedule.breakEnd > enroll.schedule.endTime
    }

    const disableSubmit = computed(() => {
        if (enroll.schedule.startDate === null || enroll.schedule.endDate === null || enroll.schedule.startTime === null || enroll.schedule.endTime === null) {
            return true
        }

        if (enroll.schedule.startDate.length === 0 || enroll.schedule.endDate.length === 0 || enroll.schedule.startTime.length === 0 || enroll.schedule.endTime.length === 0) {
            return true
        }

        if (isDateLessThanToday()) {
            return true
        }

        if (breakIncorrect()) {
            return true
        }

        return enroll.schedule.daysOfWeek.length === 0
    })

    function handleCheckAllChange() {
        enroll.schedule.daysOfWeek = enroll.schedule.daysOfWeek.length > 0 ? [] : weekdays
        isIndeterminate.value = enroll.schedule.daysOfWeek.length > 0 && enroll.schedule.daysOfWeek.length < weekdays.length
    }

    function handleCheckedWeekdaysChange() {
        const checkedCount = enroll.schedule.daysOfWeek.length
        checkAllDays.value = checkedCount === enroll.schedule.daysOfWeek.length
        isIndeterminate.value = enroll.schedule.daysOfWeek.length > 0 && enroll.schedule.daysOfWeek.length < weekdays.length
    }

    const disabledDate = (time) => {
        return time.getTime() < Date.now() - 86400000
    }

    function addBreak() {
        hasBreak.value = true
        enroll.schedule.breakStart = "14:00"
        enroll.schedule.breakEnd = "15:00"
    }

    function removeBreak() {
        hasBreak.value = false
        enroll.schedule.breakStart = null
        enroll.schedule.breakEnd = null
    }
</script>

<template>
    <MainGrid>
        <div class="centered_butt">
            <el-space direction="vertical" size="large">
                <el-date-picker
                    id="set__start__date"
                    v-model="enroll.schedule.startDate"
                    type="date"
                    format="DD MMM YYYY"
                    value-format="YYYY-MM-DD"
                    :placeholder="t('slots.startDate')"
                    size="large"
                    :disabled-date="disabledDate"
                />
                <el-date-picker
                    id="set__end__date"
                    v-model="enroll.schedule.endDate"
                    type="date"
                    format="DD MMM YYYY"
                    value-format="YYYY-MM-DD"
                    :placeholder="t('slots.endDate')"
                    size="large"
                    :disabled-date="disabledDate"
                />
                <el-time-picker
                    id="set__start__time"
                    v-model="enroll.schedule.startTime"
                    :placeholder="t('slots.selectTime')"
                    format="HH:mm"
                    value-format="HH:mm"
                    size="large"
                />
                <el-time-picker
                    id="set__end__time"
                    v-model="enroll.schedule.endTime"
                    :placeholder="t('slots.selectTime')"
                    format="HH:mm"
                    value-format="HH:mm"
                    size="large"
                />
                <el-input-number
                    id="set__slots__quant"
                    v-model="enroll.schedule.quant"
                    :placeholder="t('slots.quant')"
                />
            </el-space>
        </div>

        <el-divider />

        <div style="margin-top: 2em; margin-bottom: 1em;" class="centered_butt" v-if="hasBreak">
            <el-space direction="vertical" size="large">
                <el-time-picker
                    v-model="enroll.schedule.breakStart"
                    :placeholder="t('slots.selectBreakTimeStart')"
                    format="HH:mm"
                    value-format="HH:mm"
                    size="large"
                />
                <el-time-picker
                    v-model="enroll.schedule.breakEnd"
                    :placeholder="t('slots.selectBreakTimeEnd')"
                    format="HH:mm"
                    value-format="HH:mm"
                    size="large"
                />
            </el-space>
        </div>

        <div class="centered_butt">
            <el-button
                id="set__add__break"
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
                v-model="enroll.schedule.daysOfWeek"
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
            <el-checkbox v-model="enroll.schedule.autoConfirm" :label="t('slots.autoConfirm')" size="large" />
            <el-checkbox v-model="enroll.schedule.excludeDaysOff" :label="t('slots.excludeDaysOff')" size="large" />
        </div>

        <el-divider />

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
                    :disabled="disableSubmit"
                >{{ t('next') }}<el-icon class="el-icon--right"><ArrowRight /></el-icon></el-button>
            </el-button-group>
        </div>
    </MainGrid>

    <el-tour v-model="tour">
        <el-tour-step
            target="#set__start__date"
            title="Дата начала"
            description="Дата начала работы. На основе этих данных будут строиться свободные слоты для бронирования. Вы сможете отредактировать их позже,а также добавить исключения в рабочий график"
        />

        <el-tour-step
            target="#set__end__date"
            title="Дата окончания"
            description="Дата окончания работы. На основе этих данных будут строиться свободные слоты для бронирования. Вы сможете отредактировать их позже,а также добавить исключения в рабочий график"
        />

        <el-tour-step
            target="#set__start__time"
            title="Время начала работы"
            description="Время когда вы начинаете принимать клиентов, к примеру с 10 утра"
        />
        <el-tour-step
            target="#set__end__time"
            title="Время окончания работы"
            description="Время когда вы заканчиваете приём клиентов"
        />
        <el-tour-step
            target="#set__add__break"
            title="Перерыв"
            description="Здесь вы можете добавить перерыв, к примеру, на обед"
        />

        <el-tour-step
            target="#set__slots__quant"
            title="Квантование слотов"
            description="Промежуток времени для созания слотов, к примеру, если ваше рабочее время с 10:00, а квантование равно 15 минут, слоты для клиента будут предложены таким образом: 10:00, 10:15, 10:30 и т д"
        />
    </el-tour>
</template>
