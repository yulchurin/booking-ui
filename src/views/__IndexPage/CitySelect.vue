<script setup>
    import {reactive, ref, computed, watch, onMounted} from 'vue';
    import {Location,Search} from '@element-plus/icons-vue'
    import api from "~/api/axiosHttpClient.js"
    import {useProfileStore} from '~/stores/profile';

    const form = reactive({location_name: ''});
    const loading = ref(false)
    const location = reactive({latitude: null, longitude: null,})
    const error = ref(null)
    const response = ref(null)
    const blocks = reactive({showSearchBlock: false});

    const profileStore = useProfileStore();
    profileStore.fetch();
    form.location_name = profileStore.data?.city?.name

    function startTracking() {
        if ("geolocation" in navigator) {
            console.log('abbababa')
            loading.value = true
            form.location_name = ''
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    location.latitude = position.coords.latitude
                    location.longitude = position.coords.longitude
                    loading.value = false

                    api
                        .post('/da/location', location)
                        .then(r => {
                            console.log(r.data);
                            response.value = r.data
                            //  form.location_name = r.data.settlement_with_type + ' '+ r.data.street_with_type
                        })
                },
                (error) => {
                    loading.value = false
                    error.value = `Error: ${error.message}`
                }
            )
        } else {
            error.value = "Geolocation is not supported by your browser."
        }
    }

    function setCity(index){
        let _response = response.value[index];
        let val = {
            "geo_lat": _response.data.geo_lat,
            "geo_lon": _response.data.geo_lon,
            "name": _response.value,
            "fias_id":_response.data.fias_id
        }

        profileStore.locationName =_response.value;
        form.location_name = _response.value;
        blocks.showSearchBlock = false;
        response.value = null;
        saveCity(val);
    }

    function saveCity(val) {
        let client = httpClient.post('/user/setCity', val);
        console.log(val);
        client.
        then(response => {}).
        finally(() => {  });
    }

    function search(){
        api.post('/da/address',{search:form.location_name})
            .then(r => {
                console.log(r);
                response.value = r.data
                //  form.location_name = r.data.settlement_with_type + ' '+ r.data.street_with_type
            })
    }

    watch(
        () => profileStore.data,
        (newVal, oldVal) => {
            console.log('Изменено:', newVal)
            form.location_name = profileStore.data?.city?.name
            console.log(profileStore.locationName);
            if(profileStore.locationName){
                blocks.showSearchBlock = false;
            }else
                blocks.showSearchBlock = true;
        }
    )

    onMounted(() => {
//  console.log('==================onMounted==============');
//  console.log(profileStore);
//  if(!profileStore.locationName){
//    blocks.showSearchBlock = true;
//  }

    });
    function editSearchBlock(){
        blocks.showSearchBlock = true;
    }
</script>


<template>
    <div class="main-search-block">
        <!-- ------------- -->
        <div v-if="profileStore.locationName">
            <div class="loaction-slected" style="font-size: 14px">
                <el-icon class="el-input__icon"><Location style="color: #589ef8"/></el-icon> {{profileStore.locationName}}
                <a class="edit-btn" @click="editSearchBlock()" > изменить </a>
            </div>
        </div>

        <!-- ------------- -->
        <div v-if="blocks.showSearchBlock">
            <div v-if="profileStore.locationName" style="text-align: center">
                <br>
                <a  class="edit-btn" @click="blocks.showSearchBlock = false" > закрыть </a>
            </div>

            <el-button size="large" type="success" @click="startTracking()" style="width: 100%; margin-top: 1em;">
                <el-icon class="el-input__icon"><Location style="color: #fff "/></el-icon>  Определить местоположение</el-button>
            <br>

            <p>Или воспользуйтесь поиском:</p>
            <el-input style="width: 100%" v-model="form.location_name" placeholder="Поиск населенного пункта">

                <template #append><el-button :icon="Search" @click="search()" /></template>
            </el-input>

            <div class="search-items-wrap" v-if="response">
                <ul  v-for="(item, index) in response" class="loc-items">
                    <li @click="setCity(index)">{{item.value}}</li>
                </ul>
            </div>

        </div>

    </div>
</template>

<style>
    .search-items-wrap {
        position: absolute;
        z-index: 100;
        background: #EEEEEE;
        max-width: 386px;
        padding: 6px;
        overflow: hidden;
    }
    .edit-btn {
        color: #0b9afd;
        text-decoration: dotted;
        border-bottom: 1px dashed #0b9afd;
        font-size: 12px;
    }
    .main-search-block {
        margin-top:30px;
        margin-bottom: 30px;
    }
    .loc-items {     list-style: none;font-size: 14px;
        padding: 0;}
    .loc-items li { border-bottom: 1px solid #ccc;
        padding-bottom: 12px;}
</style>
