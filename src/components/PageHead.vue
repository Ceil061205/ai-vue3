<template>
    <div class="page-header">
        <p class="page-title">{{ props.title }}</p>
        <div class="action-btn">
            <slot name="buttons"></slot>
        </div>
    </div>
</template>
<script setup>
const props = defineProps({
    title: {
        type: String,
        default: '页面标题'
    }
})
</script>
<style lang="scss" scoped>
.page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    background-color: #f5f7fa;
    border-bottom: 1px solid #e4e7ed;
    margin-bottom: 20px;
    .page-title {
        font-size: 20px;
        font-weight: bold;
        color: #303133;
    }
}
</style>
