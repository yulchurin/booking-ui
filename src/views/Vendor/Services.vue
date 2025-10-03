<script setup>
    // MY SERVICES
    import { EditPen,Clock,Money,Plus } from '@element-plus/icons-vue'
    import { useApplicationStore } from "~/stores/application.js"
    import { useVendorStore } from "~/stores/vendor.js"
    import { onMounted, ref } from "vue"
    import { goToRoute } from "~/scripts/Tools.js"
    import PageTitle from "~/layout/PageTitle.vue"
    import { useI18n } from "vue-i18n"

    const { t } = useI18n()

    const app = useApplicationStore()
    const vendor = useVendorStore()

    const title = 'Мои услуги'

    vendor.$subscribe((mutation, state) => {
        set()
    })

    const myServices = ref([])

    function set() {
        myServices.value = Object.values(vendor
            .services
            .reduce((acc, item) => {
                if (! acc[item.category.id]) {
                    acc[item.category.id] = {
                        id: item.category.id,
                        name: item.category.name,
                        sort: item.category.sort,
                        code: item.category.code,
                        services: [],
                    }
                }

                acc[item.category.id].services.push(item)

                return acc
            }, {}))
    }

    onMounted(() => {
        if (vendor.services.length === 0) {
            vendor.getServices()
        }
        set()
    })

</script>

<template>
    <div class="main-container">
        <div v-if="myServices.length > 0">
            <div class="services-item" v-for="category in myServices">
                <h3 :id="category.code">
                    <el-icon style="vertical-align: middle">
                        <span class="circle-icon" :class="category.code">
                            <img width="16" :src="`/icons/${category.code}.svg`" alt="">
                        </span>
                    </el-icon>
                    {{ category.name }}
                </h3>
                <table v-for="service in category.services">
                    <tbody>
                        <tr>
                            <td class="colored" :class="`colored-${category.code}`"></td>
                            <td class="name">
                                <div>{{ service.name }}</div>
                                <div class="time">
                                    <span>
                                        <el-icon style="vertical-align: middle">
                                            <Clock style="color:rgb(92 178 217);"/>
                                        </el-icon>
                                        <span style="vertical-align: middle"> {{ service.duration }} </span>
                                    </span>
                                    <span style="margin-left:15px">
                                        <el-icon style="vertical-align: middle ">
                                            <Money style="color:rgb(92 178 217);"/>
                                        </el-icon>
                                        <span style="vertical-align: middle"> {{ service.price }} </span>
                                    </span>
                                </div>
                            </td>
                            <td class="price">
                                <el-button size="small" type="info" @click="goToRoute(`/my/service/${service.id}`)">
                                    <el-icon><EditPen /></el-icon>
                                </el-button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div class="centered_butt" v-if="vendor.services.length < 10">
            <el-button
                @click="goToRoute('/my/service/')"
                type="success"
            >
                <el-icon><Plus /></el-icon> {{ t('services.add') }}
            </el-button>
        </div>
        <div v-else class="centered_butt mt1e">
            <el-text size="large">{{ t('services.limited') }}</el-text>
        </div>
    </div>
</template>
