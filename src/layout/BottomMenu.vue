<script setup>
    import { ArrowLeftBold, House, UserFilled, Calendar } from '@element-plus/icons-vue'
    import { goToRoute } from "~/scripts/Tools.js"
    import { useApplicationStore } from "~/stores/application.js"

    const app = useApplicationStore()
    function goToBack() {
        if (window.history.length > 1) {
            router.go(-1)
        } else {
            router.push('/') // Если нет истории - на главную
        }
    }
</script>

<template>
    <div class="bottom-menu-layer">
        <div class="buttons">
            <el-button @click="goToBack()" size="large" class="transparent-button">
                <el-icon ><ArrowLeftBold /></el-icon>
            </el-button>

            <el-button
                v-if="!app.startUpVendorLink"
                @click="goToRoute('/')"
                size="large" class="transparent-button"
            ><el-icon ><House /></el-icon>
            </el-button>

            <el-button @click="goToRoute('/appointments')" size="large" class="transparent-button">
                <el-icon><Calendar /></el-icon>
            </el-button>
<!--            <el-button @click="goToRoute('/bookings')" size="large" class="transparent-button">-->
<!--                <el-icon><Calendar /></el-icon>-->
<!--            </el-button>-->

            <el-button
                v-loading.fullscreen.lock="app.processing"
                @click="goToRoute('/user')"
                size="large" class="transparent-button"
            ><el-icon ><UserFilled /></el-icon>
            </el-button>
        </div>
    </div>

</template>
