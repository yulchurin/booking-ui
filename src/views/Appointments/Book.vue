<script setup>
    import { useRouter } from "vue-router"
    import api from "~/api/axiosHttpClient.js"
    import { computed, onBeforeMount, reactive, ref } from "vue"
    import MainGrid from "~/layout/MainGrid.vue"
    import { useI18n } from "vue-i18n"
    import {
        dateOnlyShortOptions,
        dayOfWeekOnlyShortOptions,
        localDateTimeOptions,
        monthShortOptions,
        timeOptions,
    } from "~/scripts/localDateTime.js"
    import { Status } from "~/scripts/Status.js"
    import { findScheduleForDate, getAvailableSlots, hasSlots } from "~/scripts/getSlots.js"
    import { useApplicationStore } from "~/stores/application.js"
    import { useFavoritesStore } from "~/stores/favs.js"
    import { useAuthenticationStore } from "~/stores/auth.js"
    import dayjs from "dayjs"
    import timezone from "dayjs/plugin/timezone"
    import VueDatePicker from "@vuepic/vue-datepicker"
    import { vMask } from "@opentf/vue-input-mask"
    import "@vuepic/vue-datepicker/dist/main.css"
    import { ElMessage } from "element-plus"
    import {goToRoute} from "~/scripts/Tools.js"
    import PrivacyPolicy from "~/views/Startup/Legal/PrivacyPolicy.vue"

    dayjs.extend(timezone)

    const locale = navigator.language
    const lang = locale.substring(0, 2)
    const app = useApplicationStore()
    const auth = useAuthenticationStore()

    const disabledDates = computed(() => {
        return []
    })

    const disabledWeekDays = computed(() => {
        if (! schedules.value) return []
        if (schedules.value[0].length === 0) return []
        if (! schedules.value[0].daysOfWeek) return []
        if (schedules.value[0].daysOfWeek.length === 0) return []
        if (schedules.value[0]?.excludeDaysOff === true) return [6,0]

        const existing = schedules.value[0].daysOfWeek.map(d => d.index)
        const allDays = schedules.value[0]?.excludeDaysOff === true ? [1,2,3,4,5] : [1,2,3,4,5,6,7]
        const missing = allDays.filter(day => !existing.includes(day))
        return missing.map(day => (day === 7 ? 0 : day))
    })

    const maxDate = computed(() => {
        return schedules.value ? schedules.value[schedules.value.length - 1].endDate : new Date
    })

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone

    const days = Array.from({ length: 7 }, (_, i) =>
        new Date(dayjs().tz(tz).add(i, 'day').startOf('day'))
    )

    const { t } = useI18n()
    const router = useRouter()
    const serviceId = parseInt(router.currentRoute.value.params.service)

    const form = reactive({
        phone: '',
        agree: false,
        slot: '',
        date: new Date,
        comment: '',
    })

    const service = ref(null)
    const slots = ref([])
    const myBookings = ref([])
    const schedules = ref([])
    const daysOff = ref('')
    const more = ref(false)
    const showAgreement = ref(false)

    const calendarRange = reactive({
        start: new Date,
        end: new Date,
        realEnd: new Date,
    })

    const telegramMainButton = window.Telegram.WebApp.MainButton
    const telegramBackButton = window.Telegram.WebApp.BackButton
    const telegramCancelButton = window.Telegram.WebApp.SecondaryButton

    function validate() {
        if (auth.user.id === null && (form.phone === '' || form.phone === '+7 (___) ___-__-__')) {
            return t("auth.input.phone")
        }

        if (form.agree === false) {
            return t("pleaseAgree")
        }

        return true
    }

    function book() {
        let msg = validate()

        if (msg !== true) {
            ElMessage.error(msg)
            return
        }

        const existingAppointment = checkClientAlreadyHasAnAppointmentAtThisTime(form.slot)

        if (existingAppointment) {
            let status = lang === 'ru' ? existingAppointment.statusRuLabel : existingAppointment.status

            let message = `
${t('start')}: ${existingAppointment.start}
${t('end')}: ${existingAppointment.end}
${t('bookings.service')}: ${existingAppointment.service?.name}
${t('bookings.price')}: ${existingAppointment.service?.price}
${t('bookings.vendor')}: ${existingAppointment.service?.user?.name}
${t('bookings.statusIs')}: ${status}
${t('appointments.areYouSure')}
`
            if (! confirm(t('appointments.youAlreadyHaveThisTime') + " " + message)) {
                return
            }
        }

        let message = new Date(form.slot).toLocaleDateString(locale, localDateTimeOptions) + ' ' + t('bookings.price') + ': ' + service.value?.price

        if (! confirm(t('slots.uChoose') + ' ' + message)) {
            return
        }

        app.processing = true
        telegramMainButton.showProgress(true)
        api
            .post('booking', {
                serviceId: parseInt(serviceId),
                slot: form.slot,
                comment: form.comment,
                phone: form.phone,
                agree: form.agree,
            })
            .then(response => {
                if (auth.user.id === null) {
                    const favs = useFavoritesStore()
                    favs.addAppointment(response.data.data)
                }
                app.showMenu = true
                router.push('/result/success/bookings')
            })
            .finally(() => {
                telegramMainButton.hideProgress()
                app.processing = false
            })
    }

    if (window.Telegram?.WebApp?.initData !== '') {
        telegramBackButton.show()
        app.showMenu = false
        telegramCancelButton.show()
        telegramMainButton.text = t('slots.book')
        telegramMainButton.disable()
    }

    function getVendorSchedule() {
        app.processing = true
        api
            .get(`booking/schedule/${serviceId}`)
            .then(r => {
                const data = r.data
                daysOff.value = data.daysOff
                schedules.value = data.data
                calendarRange.realEnd = data.data[data.data.length - 1]?.endDate
                getSlots(new Date)
            })
            .finally(() => {
                app.processing = false
            })
    }

    onBeforeMount(() => {
        if (app.services.length === 0) {
            app.getServicesOfVendorByServiceId(serviceId)
        }
        set()
        getVendorSchedule()
    })

    function set() {
        service.value = app.services.find(item => item.id === serviceId)
    }

    function setDate(d)
    {
        const resetTime = new Date(d)
        resetTime.setHours(0, 0, 0, 0)
        form.date = resetTime
        getSlots(d)
    }

    function getSlots(date) {
        if (! service.value?.duration) {
            return
        }

        slots.value = getAvailableSlots(service.value?.duration, date, findScheduleForDate(schedules.value, date), daysOff.value)
    }

    const disableSubmit = computed(() => {
        if (auth.user.id === null && (form.phone === '' || form.phone === '+7 (___) ___-__-__')) {
            return true
        }

        return form.agree === false
    })

    const hideSubmit = computed(() => {
        return form.slot === '' || window.Telegram?.WebApp?.initData !== ''
    })

    app.$subscribe((mutation, state) => {
        set()
    })

    function selectSlot(slot) {
        form.slot = slot
        if (window.Telegram?.WebApp?.initData !== '') {
            telegramMainButton.enable()
            telegramMainButton.show()
        }
    }

    function showMore() {
        more.value = ! more.value
    }

    function checkClientAlreadyHasAnAppointmentAtThisTime(dt) {
        const date = new Date(dt)
        const hours = date.getHours().toString().padStart(2, '0')
        const minutes = date.getMinutes().toString().padStart(2, '0')
        const time = `${hours}:${minutes}`

        const confirmed = myBookings.value.find(appointment => time >= appointment.start && time <= appointment.end && appointment.status === Status.CONFIRMED)

        if (confirmed) {
            return confirmed
        }

        return myBookings.value.find(appointment => time >= appointment.start && time <= appointment.end)
    }

    /// Telegram specified stuff
    telegramCancelButton.onClick(() => {
        handleCancelButton()
    })

    telegramMainButton.onClick(() => {
        book()
    })

    telegramBackButton.onClick(() => {
        router.go(-1)
    })

    function handleCancelButton () {
        if (! form.slot) {
            router.go(-1)
        } else {
            form.slot = ''
            telegramMainButton.disable()
            telegramMainButton.hide()
        }
    }
</script>

<template>
    <MainGrid>
        <template #header>
            <div class="centered_butt" v-if="service">
                <p><el-text size="large">{{ service.name }}</el-text></p>
                <el-text>{{ t('bookings.address') }}: {{ service.city?.name }}</el-text>
            </div>
        </template>
        <el-divider />
        <div class="centered_butt" v-if="service">
            <el-text size="small" v-if="service.description">{{ service.description }}</el-text>
        </div>
        <div class="centered_butt" v-if="service">
            <el-space>
                <el-text>{{ t('bookings.price') }}: {{ service.price }}</el-text>
                <el-text>{{ t('bookings.vendor') }}: {{ service.user.name }}</el-text>
                <el-text>{{ t('bookings.duration') }}: {{ service.duration }}</el-text>
            </el-space>
        </div>
        <el-divider />

        <div class="centered_butt" v-if="schedules.length > 0 && daysOff.length > 0">
            <div v-if="!more" style="display: grid; grid-auto-flow: column; gap: 5px;">
                <div v-for="day in days" style="display: flex; flex-direction: column; align-items: start;">
                    <el-text>{{ day.toLocaleDateString(locale, dayOfWeekOnlyShortOptions) }}</el-text>
                    <el-button
                        style="width: 3em; margin-top: 0.5em; font-weight: bold"
                        :class="day.getTime() === form.date.getTime() ? 'is-selected' : ''"
                        @click="setDate(day)"
                        :disabled="!hasSlots(day, findScheduleForDate(schedules, day), daysOff)"
                    >
                        {{ day.toLocaleDateString(locale, dateOnlyShortOptions) }}
                    </el-button>
                    <el-text size="small" type="info">{{ day.toLocaleDateString(locale, monthShortOptions) }}</el-text>
                </div>
                <el-divider />
            </div>
            <div v-if="more">
                <VueDatePicker
                    v-model="form.date"
                    inline
                    :min-date="new Date()"
                    :max-date="maxDate"
                    :enable-time-picker="false"
                    :month-change-on-scroll="false"
                    auto-apply
                    :disabled-dates="disabledDates"
                    :disabled-week-days="disabledWeekDays"
                    @update:model-value="setDate"
                />
            </div>

            <el-button @click="showMore" size="small" class="mt2e">{{ more ? t('showLess') : t('showMore') }}</el-button>
        </div>

        <div class="centered_butt mt2e" v-if="slots.length > 0">
            <div>
                <el-button
                    v-for="slot in slots"
                    :key="slot"
                    plain
                    :class="form.slot === slot ? 'is-selected' : ''"
                    style="margin: 0.2em; width: 7em;"
                    @click="selectSlot(slot)"
                >{{ new Date(slot)?.toLocaleTimeString(locale, timeOptions) }}
                </el-button>
            </div>
        </div>
        <div v-else class="centered_butt mt2e">
            {{ t('slots.noFree') }}
        </div>

        <el-input
            v-model="form.comment"
            class="mt1e"
            style="width: 100%;"
            :autosize="{ minRows: 2, maxRows: 4 }"
            type="textarea"
            :placeholder="t('pleaseCommentOptional')"
        />

        <div class="centered_butt mt1e">

            <el-text type="warning" v-if="auth.user.id === null">
                {{ t('auth.input.phone') }}
            </el-text>
            <el-input
                size="large"
                class="mt1e"
                v-model="form.phone"
                v-mask="{ mask: '+7 (###) ###-##-##' }"
                clearable
                :placeholder="t('auth.input.phone')"
            /><br>

            <el-checkbox v-model="form.agree" size="large" class="mt1e">
                <el-text size="small">
                    Я предоставляю согласие<br>
                    на обработку персональных данных<br>
                    и согласен с условиями сервиса
                </el-text>
            </el-checkbox>
            <br>

            <el-link @click="showAgreement = true">
                <el-text size="small" type="primary">подробнее</el-text>
            </el-link>
            <br>

            <el-button
                v-if="!hideSubmit"
                class="mt2e"
                @click="book"
                :disabled="disableSubmit"
                type="primary"
                size="large"
                round
            >{{ t('slots.book') }}</el-button>
        </div>
    </MainGrid>


    <el-dialog
        v-model="showAgreement"
        fullscreen
        top="40vh"
        width="70%"
        draggable
    >
        <PrivacyPolicy />
        <template #footer>
            <div class="dialog-footer">
                <el-button type="primary" @click="showAgreement = false">
                    Ok
                </el-button>
            </div>
        </template>
    </el-dialog>
</template>

<style scoped>
    .is-selected {
        color: var(--el-color-info-light-9);
        background: #474747;
        border: #474747 1px solid;
    }
</style>

