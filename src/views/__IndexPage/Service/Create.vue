<script setup>
import {onMounted, reactive, ref} from 'vue';
import {useRouter} from 'vue-router';
import {ElNotification} from 'element-plus';

const router = useRouter();
const id = router.currentRoute.value.params.id;
var btnLabel = id ? 'Обновить' : 'Создать';
console.log(id);
const form = reactive({
  name: '',
  price: '',
  duration: '',
  description: '',
  city_id: '',
  city: '',
});
const processing = ref(false);
// Функция для получения данных из API
const fetchData = async () => {
  try {
    // loading.value = true;
    const response = await httpClient.get(`/service/` + id);
    console.log(response);
    let value = response.data;
    form.name = value.name;
    form.price = value.price;
    form.duration = value.duration;
    form.description = value.description;
    form.city_id = value.city_id;
    form.city = value.city;
  }
  catch (err) {
    error.value = err.message;
  }
  finally {
    //  loading.value = false;
  }
};

onMounted(fetchData);


function submit() {
  processing.value = true;
  let client = null;
  if (id) {
    client = httpClient.put('/service/' + id, form);
  }
  else {
    client = httpClient.post('/service', form);
  }
  console.log(form);
  client.then(response => {
    console.log(response);
    //router.back()
  }).finally(() => {
    processing.value = false;
  });
}

const deleteItem = function() {
  let isDelete = confirm("Подтвердите действие!");
if(isDelete){
  httpClient.delete('/service/' + id).then(response => {
    ElNotification({
      title: 'Запсись удалена',
      message: '',
      type: 'success',
    })
    console.log(response);
    router.back()
  }).finally(() => {
    processing.value = false;
  })
}
};
</script>

<template>
  <div  class="main-container">

      <el-form :model="form" label-width="auto" style="max-width: 600px">
        <el-form-item >
          <label>Название услуги</label>
          <el-input type="textarea" v-model="form.name"/>
        </el-form-item>
        <el-form-item>
          <label>Цена за услугу</label>
          <el-input v-model="form.price"/>
        </el-form-item>

        <el-form-item>
          <label>Продолжительность</label>
          <el-input v-model="form.duration"/>
        </el-form-item>

        <el-form-item>
          <label>Ваш адрес. Город + улица</label>
          <el-input v-model="form.city.name"/>
          <el-input v-model="form.city_id"/>
        </el-form-item>

        <el-form-item>
          <label>Описание</label>
          <el-input v-model="form.description" type="textarea"/>
        </el-form-item>


        <el-button @click="submit" type="primary" size="large">{{ btnLabel }}</el-button>
        <el-button @click="deleteItem" type="danger" size="large">Удалить</el-button>
      </el-form>


  </div>
</template>
