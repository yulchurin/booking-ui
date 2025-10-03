<script setup>
    import { useRouter } from "vue-router"
    import { useI18n } from 'vue-i18n'
    import CenteredGrid from "~/layout/CenteredGrid.vue"
    const locale = navigator.language
    const { t } = useI18n()
    const router = useRouter()

    function goHome() {
        router.push('/')
    }
</script>

<template>
    <el-row>
        <el-col :sm="12" :lg="6">
            <el-result
                icon="warning"
                title="Warning Tip"
                sub-title="Please follow the instructions"
            >
                <template #extra>
                    <el-button type="primary">Back</el-button>
                </template>
            </el-result>
        </el-col>
    </el-row>
</template>
