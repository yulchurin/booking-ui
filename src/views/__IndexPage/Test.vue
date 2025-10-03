<script setup>
import {useI18n} from 'vue-i18n'
import {useRouter} from 'vue-router'
import { goToRoute } from "~/scripts/Tools.js"
const { t } = useI18n()


</script>

<template>


  <!-- ------------------------------- -->
  <br/> <br/> <br/> <br/> <br/>
  <el-collapse  accordion>
    <el-collapse-item title="Тестовы кнопки тут" name="4">
      <div>
        <el-space direction="vertical" size="large" style="margin-top: 1em;" class="content-card">
          <el-row>
            <el-col :span="24">
              <el-button size="large" type="primary" @click="goToRoute('service')" style="width: 100%; margin-top: 1em;">Создать свою услугу</el-button>
            </el-col>
            <el-col>
              <el-button size="large" type="primary" @click="goToRoute('user')" style="width: 100%; margin-top: 1em;">Моя страница</el-button>
            </el-col>
            <el-col>
              <el-button size="large" type="primary" @click="goToRoute('schedule/create')" style="width: 100%; margin-top: 1em;">Add slots</el-button>
            </el-col>
              <el-col>
                  <el-button size="large" type="primary" @click="goToRoute('appointments')" style="width: 100%; margin-top: 1em;">Appointments</el-button>
              </el-col>
            <el-col>
              <el-button
                  size="large"
                  type="primary"
                  @click="goToRoute('agreement')"
                  style="width: 100%; margin-top: 1em;"
              >{{ t('agreement') }}
              </el-button>
            </el-col>

            <el-col>
              <el-button size="large" type="info" @click="goToRoute('test')" style="width: 100%; margin-top: 1em;">Test</el-button>
            </el-col>
          </el-row>

        </el-space>
      </div>
    </el-collapse-item>
  </el-collapse>
</template>
<style>
.main-header {
  text-align: center;
}
</style>
