<script setup>
    import api from "~/api/axiosHttpClient.js"
    import { ref, reactive, onMounted } from "vue"
    import MainGrid from "~/layout/MainGrid.vue"
    import { useI18n } from 'vue-i18n'
    import { weekdays } from "~/scripts/WeekDays.js"
    import { dateShortOptions } from "~/scripts/localDateTime.js"
    import { Calendar } from "@element-plus/icons-vue"
    import { useRouter } from "vue-router"
    import { useApplicationStore } from "~/stores/application.js"
    import { goToRoute } from "~/scripts/Tools.js"

    const router = useRouter()
    const lang = navigator.language.substring(0, 2)
    const locale = navigator.language
    const { t } = useI18n()
    const app = useApplicationStore()

    const dialog = ref(false)
    const scheduleId = ref(null)
    const affect = ref(false)

    const params = reactive({
        page: 1,
    })

    function hideDialog() {
        scheduleId.value = null
        affect.value = false
        dialog.value = false
    }

    function setToAffect() {
        dialog.value = false
        affect.value = true
        confirmedRemove()
    }

    function setToNotAffect() {
        dialog.value = false
        affect.value = false
        confirmedRemove()
    }

    const schedules = ref([])
    const meta = ref(null)

    function list() {
        app.processing = true
        api
            .get('schedule', {
                params: params
            })
            .then(response => {
                const r = response.data
                schedules.value = r.data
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

    function setToRemove(id) {
        scheduleId.value = id
        dialog.value = true
    }

    function confirmedRemove() {
        if (! confirm(t('appointments.areYouSure'))) {
            return
        }

        app.processing = true
        api
            .delete(`/schedule/${scheduleId.value}/${affect.value}`)
            .then(r => {
                schedules.value = r.data.data
                meta.value = r.data.meta
                scheduleId.value = null
                affect.value = false
            })
            .finally(() => {
                app.processing = false
            })
    }

    function edit(scheduleId) {
        router.push(`/schedule/edit/${scheduleId}`)
    }

    function exception(scheduleId) {
        router.push(`/schedule/exception/${scheduleId}`)
    }

    function exclude(excludeDaysOff, index) {
        if (excludeDaysOff === false) {
            return true
        }

        return ! (index === 6 || index === 7)
    }
</script>

<template>
    <MainGrid>
        <div class="centered_butt">
            <el-table
                :data="schedules"
                stripe
                style="width: 100%"
                :preserve-expanded-content="true"
            >
                <el-table-column type="expand">
                    <template #default="props">
                        <div m="4">
                            <h3>{{ t('slots.mySchedule') }}</h3>
                            <p m="t-0 b-2">{{ t('description') }}: {{ props.row.description }}</p>
                            <p m="t-0 b-2">{{ t('slots.start') }}: {{ props.row.startTime }}</p>
                            <p m="t-0 b-2">{{ t('slots.end') }}: {{ props.row.endTime }}</p>
                            <p m="t-0 b-2">{{ t('slots.quant') }}: {{ props.row.quant }}</p>
                            <h3>{{ t('slots.break') }}</h3>
                            <p m="t-0 b-2">{{ t('slots.breakStart') }}: {{ props.row.breakStart }}</p>
                            <p m="t-0 b-2">{{ t('slots.breakEnd') }}: {{ props.row.breakEnd }}</p>
                            <h3>{{ t('slots.weekdays') }}</h3>

                            <div class="centered_butt">
                                <div class="flex gap-2">
                                    <div v-for="wee in props.row.daysOfWeek">
                                        <el-tag
                                            v-if="exclude(props.row.excludeDaysOff, wee.index)"
                                            :type="wee.index === 6 || wee.index === 7 ? 'danger' : 'primary'"
                                            effect="plain"
                                        >{{ weekdays[wee.index - 1][lang] }}
                                        </el-tag>
                                    </div>
                                </div>
                            </div>

                            <div v-if="props.row.exceptions?.length > 0">
                                <h3>{{ t('slots.exceptions') }}</h3>
                                <el-table :data="props.row.exceptions">
                                    <el-table-column :label="t('slots.startDate')" prop="startDate" />
                                    <el-table-column :label="t('slots.endDate')" prop="endDate" />
                                    <el-table-column :label="t('slots.startTime')" prop="startTime" />
                                    <el-table-column :label="t('slots.endTime')" prop="endTime" />
                                </el-table>
                            </div>

                            <p m="t-2 b-2"><el-checkbox v-model="props.row.autoConfirm" disabled>{{ t('slots.autoConfirm') }}</el-checkbox></p>
                            <p m="t-0 b-2"><el-checkbox v-model="props.row.excludeDaysOff" disabled>{{ t('slots.excludeDaysOff') }}</el-checkbox></p>

                            <el-button
                                size="small"
                                @click="edit(props.row.id)"
                            >{{ t('edit') }}
                            </el-button>

                            <el-button
                                size="small"
                                @click="exception(props.row.id)"
                            >{{ t('slots.addException') }}
                            </el-button>

                            <el-button
                                size="small"
                                @click="setToRemove(props.row.id)"
                                type="danger"
                                plain
                            >{{ t('delete') }}
                            </el-button>
                        </div>
                    </template>
                </el-table-column>

                <el-table-column prop="startDate" :label="t('slots.startDate')">
                    <template #default="scope">
                        <div style="display: flex; align-items: center">
                            <el-icon><calendar /></el-icon>
                            <span style="margin-left: 10px">{{ new Date(scope.row.startDate).toLocaleDateString(locale, dateShortOptions) }}</span>
                        </div>
                    </template>
                </el-table-column>

                <el-table-column prop="endDate" :label="t('slots.endDate')">
                    <template #default="scope">
                        <div style="display: flex; align-items: center">
                            <el-icon><calendar /></el-icon>
                            <span style="margin-left: 10px">{{ new Date(scope.row.endDate).toLocaleDateString(locale, dateShortOptions) }}</span>
                        </div>
                    </template>
                </el-table-column>
            </el-table>
        </div>
        <div class="centered_butt" style="margin-top: 1em;">
            <el-pagination
                hide-on-single-page
                @change="selectPage"
                background
                layout="prev, pager, next"
                :total="meta?.total ?? 0"
                :page-count="meta?.last_page"
            />
        </div>
        <div class="centered_butt">
            <el-button size="large" type="primary" @click="goToRoute('schedule/create')" style="width: 100%; margin-top: 1em;">{{ t('slots.addSchedule') }}</el-button>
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
