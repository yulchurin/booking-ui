<script setup>
    import {Clock} from '@element-plus/icons-vue'
    import userClass from "~/scripts/User.js"
    import {ref,onMounted} from "vue"
    import { useRouter } from "vue-router"
    import { goToRoute } from "~/scripts/Tools.js"

    const router = useRouter()
    const id = router.currentRoute.value.params.id

    const user = ref(null);
    const _user = new userClass();

    const fetchData = async () => {
        user.value  = await _user.get(id);
    };

    // Выполняем запрос при монтировании компонента
    onMounted(() => {
        console.log('====== User.vue onMounted =====================');
        fetchData();
    });
</script>

<template>
    <div  class="main-container">

        <div  class="user-page-header">

        </div>
        <div class="user-page-content">
            <h1>{{ user?.name }}</h1>
            <div v-if="user">
                <div class="services-item" v-for="(serviceCategory,index) in user.grouped_services">
                    <h3 :id="serviceCategory.category.code"><el-icon style="vertical-align: middle">
                        <span class="circle-icon" :class="serviceCategory.category.code"><img width="16" :src="'/icons/'+serviceCategory.category.code+'.svg'"> </span> </el-icon>
                        {{serviceCategory.category.name}}
                    </h3>
                    <table v-for="(service, index) in serviceCategory.services">
                        <tbody>
                        <tr @click="goToRoute(`/book/${service.id}`)">
                            <td class="colored" :class="'colored-'+serviceCategory.category.code"></td>
                            <td class="name">
                                <div>{{service.name}}</div>
                                <div class="time">
                                    <el-icon style="vertical-align: middle"><Clock style="color:rgb(92 178 217);"/>  </el-icon>  <span style="vertical-align: middle"> {{service.duration}} </span>
                                </div>
                            </td>
                            <td class="price">{{service.price}} &#8381;</td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    </div>
</template>
<style>
    .user-page-header {

    }
    .user-page-content {

    }
    .services-item {}
    .services-item h3{color:#424242}
    .services-item table{border-spacing: 0 8px;width: 100%;font-size: 14px;}
    .services-item table tr{}
    .services-item table td{ padding-top: 5px; padding-bottom: 5px}
    .colored {width: 5px;

        border-radius: 5px 0px 0 5px; padding: 0}
    .price {text-align: right;padding-left: 8px;    color: #474747;white-space: nowrap;vertical-align: top;
    }
    .name {padding-left: 10px; text-align: left}
    .time {margin-top:5px}
    .time span {}
    .circle-icon {    display: block;
        width: 16px;
        height: 16px;
        border-radius: 50%;    border: 3px solid #ccc;}
    .circle-icon.hairdresser {background: #9575cd;border: 3px solid #b7a8d3;}
    .circle-icon.beauty {background: #f06292;border: 3px solid #f7acc5;}
    .circle-icon.health {background: #AED581;border: 3px solid #bfdf99;}
    .circle-icon.others {background:#90a4ae;border: 3px solid #ccc;}

    .colored-hairdresser {background: #c3b8d7}
    .colored-beauty {background: #fdafca}
    .colored-health {background: #e2fbc6}
    .colored-others {background: #e1e1e1}

</style>
