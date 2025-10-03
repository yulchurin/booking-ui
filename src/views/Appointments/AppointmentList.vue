<script setup>
    import api from "~/api/axiosHttpClient.js"
    import { ref, reactive, onMounted } from "vue"
    import MainGrid from "~/layout/MainGrid.vue"
    import { useI18n } from 'vue-i18n'
    import { Status } from "~/scripts/Status.js"
    import { useApplicationStore } from "~/stores/application.js"
    import PageTitle from "~/layout/PageTitle.vue"

    const lang = navigator.language.substring(0, 2)
    const { t } = useI18n()

    const app = useApplicationStore()
    const dialog = ref(false)
    const comment = ref('')
    const id = ref(null)
    const action = ref('none')

    const params = reactive({
        page: 1,
    })

    const appointments = ref([])
    const meta = ref(null)

    function list() {
        app.processing = true
        api
            .get('appointments', {
                params: params
            })
            .then(response => {
                const r = response.data
                appointments.value = r.data
                meta.value = r.meta
            })
            .finally(() => {
                app.processing = false
            })
    }

    onMounted(() => {
        list()
    })

    function selectPage(page) {
        params.page = page
        list()
    }

    function confirm(aid) {
        action.value = 'confirm'
        dialog.value = true
        id.value = aid
    }

    function decline(aid) {
        action.value = 'decline'
        dialog.value = true
        id.value = aid
    }

    function changeStatusAsVendor(status, appointmentId, comment) {
        app.processing = true

        api
            .put(`/appointments/status/${appointmentId}`, {
                status: status,
                comment: comment
            })
            .then(r => {
                const row = r.data.data
                replaceRow(row.id, row)
                resetAction()
            })
            .finally(() => {
                app.processing = false
            })
    }

    function replaceRow(aid, newData) {
        const index = appointments.value.findIndex(obj => obj.id === aid)
        if (index !== -1) {
            appointments.value[index] = newData
        }
    }

    function declineBooking() {
        if (comment.value === '') {
            alert(t('pleaseComment'))
            return
        }

        changeStatusAsVendor(Status.DECLINED, id.value, comment.value)
    }

    function confirmBooking() {
        changeStatusAsVendor(Status.CONFIRMED, id.value, comment.value)
    }

    function confirmedAction() {
        if (action.value === 'confirm') {
            confirmBooking()
        }

        if (action.value === 'decline') {
            declineBooking()
        }
    }

    function resetAction() {
        action.value = 'none'
        dialog.value = false
        comment.value = ''
        id.value = null
    }

    function toWhatsAppLink(e164Number) {
        if (!e164Number) return ''
        const phone = e164Number.replace(/^\+/, '')
        return `https://wa.me/${phone}`
    }

    function toPhoneLink(e164Number) {
        return `tel:${e164Number}`
    }
</script>

<template>
    <MainGrid>
        <template #header>
            <PageTitle :title='t("myAppointments")' />
        </template>
        <div class="centered_butt">
            <el-text class="mx-1" size="small"></el-text>
            <el-table
                :data="appointments"
                stripe
                style="width: 100%"
                :preserve-expanded-content="true"
            >
                <el-table-column type="expand">
                    <template #default="props">
                        <div m="4">
                            <h3>{{ t('bookings.client') }}</h3>
                            <p m="t-0 b-2">{{ props.row.client.name }}</p>
                            <p m="t-0 b-2" v-if="props.row.phone">{{ t('phone') }}: <a :href="toPhoneLink(props.row.phone)">{{ props.row.phone }}</a> | <a :href="toWhatsAppLink(props.row.phone)" target="_blank">WhatsApp</a></p>
                            <p v-if="props.row.comment" m="t-0 b-2">{{ t('comment') }}: {{ props.row.comment ?? '-' }}</p>
                            <h3>{{ t('bookings.service') }}</h3>
                            <p m="t-0 b-2"><strong>{{ props.row.service.name }}</strong></p>
                            <p m="t-0 b-2">{{ t('bookings.duration') }}: {{ props.row.service.duration }} min</p>
                            <p m="t-0 b-2">{{ t('bookings.eet') }}: {{ props.row.end }}</p>
                            <p m="t-0 b-2">{{ t('bookings.price') }}: {{ props.row.service.price }}</p>

                            <h3 v-if="lang === 'ru'">{{ t('bookings.statusIs') }}: {{ props.row.statusRuLabel }}</h3>
                            <h3 v-if="lang !== 'ru'">{{ t('bookings.statusIs') }}: {{ props.row.status }}</h3>

                            <p v-if="props.row.vendorComment" m="t-0 b-2">{{ t('vendorComment') }}: {{ props.row.vendorComment ?? '-' }}</p>
                            <el-button
                                v-if="props.row.status === Status.PENDING || props.row.status === Status.DECLINED "
                                @click="confirm(props.row.id)"
                            >{{ t('confirm') }}
                            </el-button>

                            <el-button
                                v-if="props.row.status === Status.PENDING || props.row.status === Status.CONFIRMED"
                                @click="decline(props.row.id)"
                            >{{ t('decline') }}
                            </el-button>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="date" fixed :label="t('date')" :width="110" />
                <el-table-column prop="start" :label="t('start')" :width="70" />

                <el-table-column prop="statusRuLabel" v-if="lang === 'ru'" :label="t('status')" />
                <el-table-column prop="status" v-if="lang !== 'ru'" :label="t('status')" />
            </el-table>
        </div>
        <div class="centered_butt" style="margin-top: 1em;">
            <el-pagination
                @change="selectPage"
                background
                layout="prev, pager, next"
                :total="meta?.total ?? 0"
                :page-count="meta?.last_page"
                hide-on-single-page
            />
        </div>
    </MainGrid>

    <el-dialog
        v-model="dialog"
        fullscreen
        top="40vh"
        width="70%"
        draggable
    >
        <el-input
            v-model="comment"
            style="width: 100%; margin-top: 0.5em;"
            :autosize="{ minRows: 2, maxRows: 4 }"
            type="textarea"
            :placeholder="t('pleaseComment')"
        />

        <template #footer>
            <div class="dialog-footer">
                <el-button @click="resetAction">{{ t('cancel') }}</el-button>
                <el-button
                    :type="action === 'confirm' ? 'success' : 'danger'"
                    @click="confirmedAction"
                >{{ t('confirm') }}</el-button>
            </div>
        </template>
    </el-dialog>
</template>
