<script setup>
    import {
        Close,
        CollectionTag,
        Calendar,
        SetUp,
        Star,
        Goods, MagicStick,
    } from "@element-plus/icons-vue"
    import { useI18n } from "vue-i18n"
    import { goToRoute } from "~/scripts/Tools.js"
    import { useAuthenticationStore } from "~/stores/auth.js"
    import { ElMessage } from 'element-plus'
    import { useShare } from '@vueuse/core'

    const { t } = useI18n()
    const auth = useAuthenticationStore()
    const webApp = window.Telegram?.WebApp?.initData
    const { share, isSupported } = useShare()

    function startShare() {
        navigator.clipboard
            .writeText(`https://t.me/bookingmates_bot?startapp=${auth.user.link}`)
            .then(() => {
                ElMessage.success(t('result.copied'))
            })
            .catch(err => {
                ElMessage.error('Failed to copy: ' + err)
            })

        share({
            title: 'My link to bookings in telegram',
            text: 'Hi my friend! If you want book my services follow this link',
            url: `https://t.me/bookingmates_bot?startapp=${auth.user.link}`,
        })
    }

    function copyToClipboardAndShare() {
        navigator.clipboard
            .writeText(import.meta.env.VITE_SITE_DOMAIN + '/p/' + auth.user.link)
            .then(() => {
                ElMessage.success(t('result.copied'))
            })
            .catch(err => {
                ElMessage.error('Failed to copy: ' + err)
            })
        share({
            title: 'My link to bookings in web (outside telegram)',
            text: 'Hi my friend! If you want book my services follow this link',
            url: import.meta.env.VITE_SITE_DOMAIN + '/p/' + auth.user.link,
        })
    }
</script>

<template>

    <div v-if="auth.user?.name" class="main-container">
        <h1>{{ auth.user.name }}</h1>
        <div>
            <el-space direction="vertical" size="large" style="margin-top: 1em;" class="content-card">
                <el-row>
<!--                    <el-col>-->
<!--                        <el-button-->
<!--                            size="large"-->
<!--                            type="primary"-->
<!--                            @click="goToRoute('/appointments')"-->
<!--                            class="mt1e w80"-->
<!--                            ref="ref1"-->
<!--                        ><el-icon class="el-icon&#45;&#45;left"><CollectionTag /></el-icon> {{ t('myAppointments') }}-->
<!--                        </el-button>-->
<!--                    </el-col>-->
                    <el-col>
                        <el-button
                            size="large"
                            type="primary"
                            @click="goToRoute('/bookings')"
                            class="mt1e w80"
                            ref="ref1"
                        ><el-icon class="el-icon--left"><CollectionTag /></el-icon> {{ t('myBookings') }}
                        </el-button>
                    </el-col>
                    <el-col>
                        <el-button
                            size="large"
                            type="primary"
                            @click="goToRoute('/my/services')"
                            class="mt1e w80"
                            ref="ref2"
                        ><el-icon class="el-icon--left"><Goods /></el-icon> {{ t('my.services') }}
                        </el-button>
                    </el-col>
                    <el-col>
                        <el-button
                            size="large"
                            type="primary"
                            @click="goToRoute('/favorite')"
                            class="mt1e w80"
                            ref="ref3"
                        ><el-icon class="el-icon--left"><Star /></el-icon> {{ t('favorites') }}
                        </el-button>
                    </el-col>
                    <el-col>
                        <el-button size="large" type="primary" @click="goToRoute('schedule')" class="mt1e w80">
                            <el-icon class="el-icon--left"><Calendar /></el-icon> {{ t('slots.mySchedule') }}
                        </el-button>
                    </el-col>
<!--                    <el-col>-->
<!--                        <el-button size="large" type="primary" @click="goToRoute('/settings')" class="mt1e w80">-->
<!--                            <el-icon class="el-icon&#45;&#45;left"><SetUp /></el-icon> {{ t('settings') }}-->
<!--                        </el-button>-->
<!--                    </el-col>-->
                    <el-col v-if="!webApp">
                        <el-button size="large" type="primary" @click="auth.logout()" class="mt1e w80">
                            <el-icon class="el-icon--left"><Close /></el-icon> {{ t('auth.logout') }}
                        </el-button>
                    </el-col>
                    <el-col v-if="webApp">
                        <el-button :disabled="!isSupported" @click="startShare" size="large" type="primary" class="mt1e w80">
                            {{ t('my.link') }} to tg
                        </el-button>
                    </el-col>
                    <el-col>
                        <el-button size="large" type="primary" @click="copyToClipboardAndShare" class="mt1e w80">
                            {{ t('my.link') }}
                        </el-button>
                    </el-col>

                    <el-col>
                        <el-button size="large" type="primary" @click="goToRoute('/enroll')" class="mt1e w80">
                            <el-icon class="el-icon--left"><MagicStick /></el-icon> ЭНРОЛЛ
                        </el-button>
                    </el-col>
                </el-row>
            </el-space>
        </div>
    </div>
</template>

