<script setup>
    import { useApplicationStore } from "~/stores/application.js"
    import {reactive} from "vue"
    import {ElNotification} from "element-plus"
    const app = useApplicationStore()

    const location = reactive({
        latitude: null,
        longitude: null,
    })

    function locate() {
        if ("geolocation" in navigator) {
            app.processing = true
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    location.latitude = position.coords.latitude
                    location.longitude = position.coords.longitude
                    app.getVendorsByLocation(location)
                },
                (error) => {
                    app.processing = false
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

    function handleCity() {
        if (app.city === 0) {
            locate()
        } else {
            app.getVendorsByCity()
        }
    }
</script>

<template>
    <el-select
        v-model="app.city"
        placeholder="Select"
        value-key="id"
        size="large"
        style="width: 100%; margin-bottom: 1em;"
        @change="handleCity"
    >
        <el-option
            v-for="item in app.cities"
            :key="item.id"
            :label="item.name"
            :value="item.id"
        />
    </el-select>
</template>
