<template>
    <div>
        <PageHead title="咨询管理" />
        <el-table :data="tableData" style="width: 100%">
            <el-table-column label="会话ID" width="100" >
                <template #default="scope">
                    <el-avatar>{{ scope.row.userNickname }}</el-avatar>
                </template>
            </el-table-column>
            <el-table-column label="情绪日志" width="auto" >
                <template #default="scope">
                    <div class="session-title">{{ scope.row.sessionTitle }}</div>
                    <div class="session-preview">{{ scope.row.lastMessageContent }}</div>
                </template>
            </el-table-column>
            <el-table-column prop="messageCount" label="消息数" width="100" />
            <el-table-column prop="lastMessageTime" label="时间" width="100" />
            <el-table-column label="操作" width="100" >
                <template #default="scope">
                    <el-button type="primary" text @click="viewSessionDetail" size="mini">详情</el-button>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination
            style="margin-top: 10px;"
            :page-size="pagination.size"
            :pager-count="11"
            layout="prev, pager, next"
            :total="pagination.total"
            @change="handleChange"
        />
    </div>
</template>
<script setup>
import PageHead from '@/components/PageHead.vue'
import { ref, onMounted, reactive } from 'vue'
import { getConsultationPage } from '@/api/admin'

// 咨询列表
const tableData = ref([])

// 分页参数
const pagination = reactive({
    currentPage: 1,
    size: 10,
    total: 0,
})

const viewSessionDetail = (row) => {
    console.log(row)
}

const handleChange = (val) => {
    pagination.currentPage = val
    handleSearch()
}

const handleSearch = () => {
    getConsultationPage({pagination}).then(res => {
        const {records, total} = res
        tableData.value = records
        pagination.total = total
    })
}

onMounted(() => {
    handleSearch()
})

</script>