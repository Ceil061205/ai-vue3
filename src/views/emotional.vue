<template>
    <div>
        <PageHead title="情绪日志" />
        <TableSearch :formItem="formItem" @search="handleSearch" />
        <el-table :data="tableData" style="width: 100%">
            <el-table-column prop="userId" label="用户ID" width="80" />
            <el-table-column label="会话ID" width="80">
                <template #default="scope">
                    <el-avatar :size="40">
                        {{ scope.row.nickname }}
                    </el-avatar>
                </template>
            </el-table-column>
            <el-table-column prop="diaryDate" label="记录日期" width="100" />
            <el-table-column label="情绪评分">
                <template #default="scope">
                    <el-rate :model-value="scope.row.moodScore" :max="10" disabled />
                </template>
            </el-table-column>
            <el-table-column label="生活指标" width="120" >
                <template #default="scope">
                    <div>
                        <p>睡眠: {{ scope.row.sleepQuality }}</p>
                        <p>压力: {{ scope.row.stressLevel }}</p>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="emotionTriggers" label="情绪触发因素" width="120" />
            <el-table-column prop="diaryContent" label="日记内容" width="250" />
            <el-table-column label="操作" >
                <template #default="scope">
                    <el-button @click="viewSessionDetail(scope.row)" type="primary" text size="mini">详情</el-button>
                    <el-button @click="handleDelete(scope.row)" type="danger" text size="mini">删除</el-button>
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
        <el-dialog
            title="情绪日志详情"
            v-model="detailDialogVisible"
            width="800px"
            :close-on-click-modal="false"
        >
            <div v-if="currentDetail">
                <div class="detail-row">
                    <h4>用户信息</h4>
                    <el-descriptions :column="2" border>
                        <el-descriptions-item label="用户名">{{ currentDetail.username }}</el-descriptions-item>
                        <el-descriptions-item label="昵称">{{ currentDetail.nickname }}</el-descriptions-item>
                        <el-descriptions-item label="用户ID">{{ currentDetail.userId }}</el-descriptions-item>
                        <el-descriptions-item label="记录日期">{{ currentDetail.diaryDate }}</el-descriptions-item>
                    </el-descriptions>
                </div>
                <div>
                    <h4>情绪状态</h4>
                    <el-descriptions :column="2" border>
                        <el-descriptions-item label="情绪评分">
                            <el-rate :model-value="currentDetail.moodScore" :max="10" disabled />
                        </el-descriptions-item>
                        <el-descriptions-item label="主要情绪">
                            <el-tag :type="currentDetail.moodScore >= 7 ? 'success' : 'danger'">{{ currentDetail.dominantEmotion || '-' }}</el-tag>
                        </el-descriptions-item>
                        <el-descriptions-item label="睡眠质量">{{ currentDetail.sleepQuality || '-' }}</el-descriptions-item>
                        <el-descriptions-item label="压力等级">{{ currentDetail.stressLevel || '-' }}</el-descriptions-item>
                    </el-descriptions>
                </div>
                <div>
                    <h4>情绪触发因素</h4>
                    <el-descriptions :column="2" border>
                        <el-descriptions-item label="情绪触发因素">{{ currentDetail.emotionTriggers || '-' }}</el-descriptions-item>
                    </el-descriptions>
                </div>
                <div>
                    <h4>日记内容</h4>
                    <el-descriptions :column="2" border>
                        <el-descriptions-item label="日记内容">{{ currentDetail.diaryContent || '-' }}</el-descriptions-item>
                    </el-descriptions>
                </div>
                <div>
                    <h4>AI情绪分析内容</h4>
                    <el-descriptions :column="2" border>
                        <el-descriptions-item label="AI情绪分析内容">{{ aiData.primaryEmotion || '-' }}</el-descriptions-item>
                        <el-descriptions-item label="情绪强度">
                            <el-progress :percentage="aiData.emotionScore" :stroke-width="8" />
                        </el-descriptions-item>
                    </el-descriptions>
                </div>
            </div>
            <template #footer>
                <el-button @click="detailDialogVisible = false">关闭</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup>
import PageHead from '@/components/PageHead.vue'
import TableSearch from '@/components/TableSearch.vue'
import { ref, onMounted, reactive } from 'vue'
import { getEmotionPage, deleteEmotion } from '@/api/admin'
import { ElMessageBox } from 'element-plus'

const formItem = [
    {comp: 'input', prop: 'userId', label: '用户ID', placeholder: '请输入用户ID'},
    {comp: 'select', prop: 'moodScoreRange', label: '情绪评分', placeholder: '请选择情绪评范围', options: [
        {label: '低分(1-3)', value: '1-3'},
        {label: '中分(4-6)', value: '4-6'},
        {label: '高分(7-10)', value: '7-10'}
    ]}
]


// 情绪日志列表
const tableData = ref([])
const pagination = reactive({
    currentPage: 1,
    size: 10,
    total: 0,
})

const handleChange = (val) => {
    pagination.currentPage = val
    handleSearch()
}
const handleSearch = async(formData) => {
    const params = {
        ...pagination,
        ...formData
    }

    const {records, total} = await getEmotionPage(params)
        tableData.value = records
        pagination.total = total
}

// 情绪日志详情弹窗
const detailDialogVisible = ref(false)
const currentDetail = ref(null)
// 查看详情
const aiData = ref(null)
const viewSessionDetail = (row) => {
    currentDetail.value = row
    if(row.aiEmotionAnalysis) {
        aiData.value = JSON.parse(row.aiEmotionAnalysis)
        console.log(row.aiEmotionAnalysis)
    } else {
        aiData.value = {}
        console.log(aiData.value)
    }
    detailDialogVisible.value = true
}

const handleDelete = (row) => {
    console.log(row)
    ElMessageBox.confirm('确认删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'danger'
    }).then(async () => {
       deleteEmotion(row.id).then(() => {
        handleSearch()
       })
    }).catch(() => {
        // 取消删除
        console.log('取消删除')
    })
}

onMounted(() => {
    handleSearch()
})



</script>

