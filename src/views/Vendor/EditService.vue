<script setup>
    import { nextTick, onMounted, reactive, ref } from "vue"
    import { useRouter } from "vue-router"
    import { useVendorStore } from "~/stores/vendor.js"
    import api from "~/api/axiosHttpClient.js"
    import { useApplicationStore } from "~/stores/application.js"
    import { useOptionsStore } from "~/stores/options.js"
    import MainGrid from "~/layout/MainGrid.vue"
    import { useI18n } from "vue-i18n"
    import { Money, Position, Timer, CircleCloseFilled } from "@element-plus/icons-vue"
    import { ElNotification } from "element-plus"

    const { t } = useI18n()
    const app = useApplicationStore()
    const vendor = useVendorStore()
    const options = useOptionsStore()

    const router = useRouter()
    const id = parseInt(router.currentRoute.value.params.id)

    const results = ref([])
    const check= ref(false)
    let timeout = null

    const remoteSearch = async (queryString, cb) => {
        if (!queryString || queryString.length < 3) return cb([])

        clearTimeout(timeout)
        timeout = setTimeout(async () => {
            try {
                const { data } = await api.post("/da/address", { search: queryString })
                results.value = data.map(item => ({ value: item.address, ...item }))
                cb(results.value)
            } catch (error) {
                console.error("Error fetching addresses:", error)
                cb([])
            }
        }, 1000)
    }

    const handleSelect = (item) => {
        form.useCurrentLocation = false
        form.locationWasChanged = true
        form.data = item
        nextTick(() => {
            const popper = document.querySelector('.address-autocomplete')
            if (popper) {
                popper.style.left = '0'
                popper.style.transform = 'none'
            }
        })
    }

    const location = reactive({
        latitude: null,
        longitude: null,
    })

    function locate() {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    location.latitude = position.coords.latitude
                    location.longitude = position.coords.longitude
                    form.useCurrentLocation = true
                    form.locationWasChanged = true

                    api
                        .post('/da/location', location)
                        .then(r => {
                            form.city = r.data[0]?.value
                        })
                },
                (error) => {
                    ElNotification({
                        title: "ERROR",
                        message: `Error: ${error.message}`,
                        type: 'error',
                    })
                }
            )
        } else {
            ElNotification({
                title: "ERROR",
                message: "Geolocation is not supported by your browser",
                type: 'error',
            })
        }
    }

    const form = reactive({
        name: '',
        price: '',
        duration: '',
        description: '',
        city: '',
        category: null,
        data: null,
        useCurrentLocation: false,
        cityId: null,
        cityComplete: null,
        locationWasChanged: false,
    })

    const service = ref(null)

    function submit() {
        if (! id) {
            createService()
        } else {
            updateService()
        }
    }

    function escapeCityEdit() {
        form.useCurrentLocation = false
        form.city = service.value?.city?.address
        form.locationWasChanged = false
    }

    function set() {
        if (! id) {
            return
        }

        service.value = vendor.services.find(s => s.id === id)
        assign()
    }

    function assign() {
        form.city = service.value?.address ?? service.value?.city?.address
        form.name = service.value?.name
        form.price = service.value?.price
        form.duration = service.value?.duration
        form.description = service.value?.description
        form.category = service.value?.category?.id
        form.cityId = service.value?.city?.id
    }

    vendor.$subscribe((mutation, state) => {
        set()
    })

    onMounted(() => {
        if (vendor.meta === null) {
            vendor.getServices()
        }
        if (options.categories.length === 0) {
            options.getCategoryOptions()
        }
        set()
    })

    function createService() {
        app.processing = true
        api
            .post('vendor/service/', Object.assign({}, form, location))
            .then(r => {
                vendor.services.unshift(r.data.data)
                window.router.push('/my/services')
            })
            .finally(() => {
                app.processing = false
            })
    }

    function updateService() {
        app.processing = true
        api
            .put(`vendor/service/${id}`, Object.assign({}, form, location))
            .then(r => {
                replace(id, r.data.data)
                window.router.push('/my/services')
            })
            .finally(() => {
                app.processing = false
            })
    }

    function removeService(id) {
        if (! confirm(t('appointments.areYouSure'))) {
            return
        }
        app.processing = true
        api
            .delete(`vendor/services/${id}`)
            .then(r => {
                vendor.services = vendor.services.filter(item => item.id !== id)
                window.router.push('/my/services')
            })
            .finally(() => {
                app.processing = false
            })
    }

    function replace(id, service) {
        const index = vendor.services.findIndex(item => item.id === id)
        if (index !== -1) {
            vendor.services[index] = service
        }
    }
</script>

<template>
    <MainGrid>
        <div v-if="form.city" class="centered_butt">
            <el-text size="small" type="info">{{ form.city }}</el-text><br>
            <el-button size="small" @click="form.city = ''" class="mt1e">
                {{ t('change') }}
            </el-button>
        </div>
        <el-tabs type="card" v-if="!form.city" style="min-height: 240px">
            <el-tab-pane :label="t('setup.useCurrentLocation')">
                <div class="centered_butt">
                    <el-button
                        size="large"
                        :icon="Position"
                        @click="locate"
                        style="width: 100%;"
                    >{{ t('setup.useCurrentLocation') }}</el-button>
                    <br>
                    <el-button
                        size="large"
                        :icon="CircleCloseFilled"
                        @click="escapeCityEdit"
                        class="mt1e"
                        style="width: 100%;"
                    >{{ t('doNotChange') }}</el-button>
                </div>
            </el-tab-pane>
            <el-tab-pane :label="t('setup.inputManually')">
                <el-autocomplete
                    size="large"
                    clearable
                    v-model="form.cityComplete"
                    :fetch-suggestions="remoteSearch"
                    placeholder="Enter address"
                    @select="handleSelect"
                    popper-class="address-autocomplete"
                    :popper-append-to-body="false"
                    placement="bottom-start"
                    :teleported="false"
                />
                <el-button
                    size="large"
                    :icon="CircleCloseFilled"
                    @click="escapeCityEdit"
                    class="mt1e"
                    style="width: 100%;"
                >{{ t('doNotChange') }}</el-button>
            </el-tab-pane>
        </el-tabs>

        <el-select
            size="large"
            clearable
            v-model="form.category"
            :placeholder="t('services.category')"
            class="mt1e"
        >
            <el-option
                v-for="item in options.categories"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            />
        </el-select>

        <el-input
            size="large"
            class="mt1e"
            v-model="form.name"
            :placeholder="t('services.name')"
        />

        <el-input
            size="large"
            class="mt1e"
            v-model="form.description"
            :placeholder="t('services.description')"
        />

        <el-row :gutter="10" align="middle">
            <el-col :span="12">
                <el-input-number
                    size="large"
                    class="centered_butt mt1e"
                    v-model="form.price"
                    :placeholder="t('bookings.price')"
                />
            </el-col>
            <el-col :span="12" class="flex-center">
                <el-text style="margin-left: 0.5em;">
                    <el-icon><Money /></el-icon>
                    {{ t('bookings.price') }}
                </el-text>
            </el-col>
        </el-row>

<!--        :formatter="value => `₽ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"-->
<!--        :parser="value => value.replace(/[^\d]/g, '')"-->

        <el-row :gutter="10" align="middle">
            <el-col :span="12">
                <el-input-number
                    size="large"
                    class="centered_butt mt1e"
                    v-model="form.duration"
                    :placeholder="t('bookings.duration')"
                    type="number"
                />
            </el-col>
            <el-col :span="12" class="flex-center">
                <el-text style="margin-left: 0.5em;">
                    <el-icon><Timer /></el-icon>
                    {{ t('bookings.duration') + ' (' + t('slots.minutes') + ')'}}
                </el-text>
            </el-col>
        </el-row>

        <el-divider />
        <div class="centered_butt mt2e">
            <el-button
                @click="submit"
                type="primary"
                size="large"
                round
            >{{ t('submit') }}</el-button>
        </div>

        <div v-if="id">
            <el-divider style="margin-top: 4em;" />
            <el-checkbox v-model="check" :label="t('services.remove')" size="large" />
            <div class="centered_butt" style="padding-bottom: 60px;">
                <el-button size="large" type="danger" :disabled="!check" @click="removeService(id)">{{ t('delete') }}</el-button>
            </div>
        </div>
    </MainGrid>
</template>

<style scoped>
    /* Container constraint */
    :deep(.address-autocomplete) {
        max-width: calc(100vw - 40px) !important;
        width: auto !important;
        position: absolute !important;
        left: 0 !important;
        top: unset !important;
        transform: none !important;
    }

    /* Dropdown content */
    :deep(.address-autocomplete .el-autocomplete-suggestion__list) {
        max-width: 100% !important;
        white-space: normal !important;
        word-break: break-word !important;
    }

    /* List items */
    :deep(.address-autocomplete li) {
        white-space: normal !important;
        word-wrap: break-word !important;
        padding: 8px 12px !important;
        line-height: 1.5 !important;
    }

    /* Input width */
    .el-autocomplete {
        width: 100%;
        max-width: 100%;
    }
</style>
