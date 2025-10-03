<script setup>
import { useEnrollmentStore } from "~/stores/enroll.js"
import SelectServiceCategory from "~/views/Startup/Enroll/SelectServiceCategory.vue"
import SetDescription from "~/views/Startup/Enroll/SetDescription.vue"
import SetLocation from "~/views/Startup/Enroll/SetLocation.vue"
import Submit from "~/views/Startup/Enroll/Submit.vue"
import CopyMyLink from "~/views/Startup/Enroll/CopyMyLink.vue"
import SetSchedule from "~/views/Startup/Enroll/SetSchedule.vue"

const enroll = useEnrollmentStore()


</script>

<template>
    <SelectServiceCategory v-if="enroll.step === 1" />
    <SetDescription  v-if="enroll.step === 2" />
    <SetLocation v-if="enroll.step === 3" />
    <SetSchedule v-if="enroll.step === 4" />
    <Submit v-if="enroll.step === 5" />
    <CopyMyLink v-if="enroll.step === 6" />
</template>
