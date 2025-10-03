<script setup>
    import {Search,Clock,Location,UserFilled} from '@element-plus/icons-vue'
    import {ref, onMounted, reactive, watch} from 'vue';
    import { useRouter } from "vue-router"
    import api from "~/api/axiosHttpClient.js"


    /**
     *
     *
     *
     */
    const form = reactive({search: ''});
    const router = useRouter();
    const services = ref([]);
    import { goToRoute } from "~/scripts/Tools.js"
    /**
     *
     *
     *
     */
    const props = defineProps({
        profileStore: {
            type: Object,
            required: true,
            default: () => null
        },
    });
    //const { items, loading } = storeToRefs(store);

    const search = (event) => {
        event.preventDefault() // Предотвращаем перезагрузку
        api.get('/service/search',{params:{search:form.search}})
            .then(r => {
                console.log(r);
                services.value = r.data
                ;
            })
    }
</script>

<template>

    <div  class="main-search-block">
        <el-form :model="form" label-width="auto" style="text-align: center;" @submit.prevent="search">
            <el-input
                style="width: 100%"
                v-model="form.search"
                placeholder="Поиск: например маникюр"
            >
                <template #append><el-button :icon="Search" @click="search" /></template>
            </el-input>
        </el-form>
    </div>

    <div v-if="services">
        <div v-if="services.length === 0 && form.search">
            Блин, ничего не найдено!
        </div>

        <div class="services-item" v-for="(serviceCategory,index) in services">
            <h3>
                <el-icon style="vertical-align: middle">
            <span class="circle-icon" :class="serviceCategory.category.code">
              <img width="16" :src="'/icons/'+serviceCategory.category.code+'.svg'">
            </span>
                </el-icon>

                {{serviceCategory.category.name}}
            </h3>


            <el-row :gutter="20" v-for="(service, index) in serviceCategory.services" justify="center">
                <template #default @click="goToRoute(`/user/${service.user.id}`)">
                    <el-col :span="3" class="image" style="display: flex; justify-content: center; align-items: center;">
                        <div class="ava-rounded">
                            <img :src="service.user.tg_photo_url" alt="">
                        </div>
                    </el-col>
                    <el-col :span="15" class="name">
                        <div style="margin-bottom: 0.2em; margin-top: 0.5em;">
                            <el-text size="large" type="primary" style="color: var(--el-color-info-dark-1)">{{ service.name }}</el-text>
                        </div>
                        <div>
                            <el-text>
                                <el-icon style="vertical-align: middle"><UserFilled style="color:rgb(92 178 217);"/></el-icon>
                                @{{ service.user.nickname }}
                            </el-text>
                        </div>
                        <div>
                            <el-text type="info" size="small">
                                <el-icon style="vertical-align: middle"><Location style="color:rgb(92 178 217);"/></el-icon>
                                {{ service.city.name }}
                            </el-text>
                        </div>
                    </el-col>
                    <el-col :span="6" class="price">
                        <el-text>{{ service.price }} ₽</el-text>
                    </el-col>
                </template>
            </el-row>
            <!--            <table v-for="(service, index) in serviceCategory.services">-->
            <!--                <tbody>-->
            <!--                <tr @click="goToRoute(`/user/${service.user.id}`)">-->
            <!--                    <td class="image">-->
            <!--                        <div class="ava-rounded">-->
            <!--                            <img :src="service.user.tg_photo_url" alt="">-->
            <!--                        </div>-->
            <!--                    </td>-->
            <!--                    <td class="name">-->
            <!--                        <div class="service-name">{{service.name}}</div>-->
            <!--                        <div class="user-name">-->
            <!--                            <el-icon style="vertical-align: middle"><UserFilled style="color:rgb(92 178 217);"/>  </el-icon>-->
            <!--                            @{{service.user.nickname}}-->
            <!--                        </div>-->
            <!--                        <div class="city-name">-->
            <!--                            <el-icon style="vertical-align: middle"><Location style="color:rgb(92 178 217);"/>  </el-icon>-->
            <!--                            {{service.city.name}}-->
            <!--                        </div>-->
            <!--                    </td>-->
            <!--                    <td class="price">{{service.price}} &#8381;</td>-->
            <!--                </tr>-->
            <!--                </tbody>-->
            <!--            </table>-->
            <!--            <table>-->
            <!--                <tbody>-->
            <!--                <tr>-->
            <!--                    &lt;!&ndash;              <td class="colored "></td>&ndash;&gt;-->
            <!--                    <td class="image ">-->
            <!--                        <div class="ava-rounded">-->
            <!--                            <img  src="/img/ava-1.jpg">-->
            <!--                        </div>-->

            <!--                    </td>-->
            <!--                    <td class="name"  @click="goToRoute('user/1#health')">-->
            <!--                        <div class="user-name">@Den</div>-->
            <!--                        <div class="user-desc">Мужская,женская, десткая стрижки и тд</div>-->
            <!--                        <div class="time">-->
            <!--                            <el-icon style="vertical-align: middle"><Location style="color:rgb(92 178 217);"/>  </el-icon>-->
            <!--                            <span style="vertical-align: middle"> Шамонино </span>-->
            <!--                        </div>-->
            <!--                    </td>-->
            <!--                    <td class="price">от 1000 &#8381;</td>-->
            <!--                </tr>-->
            <!--                </tbody>-->
            <!--            </table>-->
        </div>
    </div>
</template>
<style>
    .service-name {
        font-size: 15px;
        margin-bottom: 6px;
    }
    .services-item h3{color:#424242}
    .services-item table{border-spacing: 0 8px;width: 100%;font-size: 14px;}
    .services-item table td{ padding-top: 5px; padding-bottom: 5px}
    .colored {
        width: 5px;
        background: #d7f4f7;
        border-radius: 5px 0 0 5px;
        padding: 0;
    }
    .price {text-align: right;padding-left: 8px;    color: #474747;white-space: nowrap;vertical-align: top;
    }
    .name {padding-left: 10px; text-align: left}
    .circle-icon {    display: block;
        width: 16px;
        height: 16px;
        border-radius: 50%;    border: 3px solid #ccc;}
    .circle-icon.hairdresser {background: #9575cd;}
    .circle-icon.beauty {background: #f06292;}
    .circle-icon.health {background: #AED581;}
    .circle-icon.others {background:#90a4ae;}

    .ava-rounded { width:35px; height: 35px; border-radius: 50%; overflow: hidden }
    .ava-rounded img {height: 35px; width: 35px;}
</style>
