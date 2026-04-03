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
                    <el-button type="primary" text @click="viewSessionDetail(scope.row)" size="mini">详情</el-button>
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
            title="咨询会话详情"
            v-model="showDetailDialog"
            width="70%"
            :close-on-click-modal="false"
        >
            <div class="session-detail">
                <div class="detail-header">
                    <div class="detail-row">
                        <div class="detail-label">用户: </div>
                        <div class="detail-value">{{ sessionDetail.userNickname }}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">开始时间: </div>
                        <div class="detail-value">{{ sessionDetail.startedAt }}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">消息数: </div>
                        <div class="detail-value">{{ sessionDetail.messageCount }}</div>
                    </div>
                </div>
                <div class="session-container">
                    <div class="message-header">
                        <h4>对话记录</h4>
                    </div>
                    <div class="message-list" v-loading="loadingMessage">
                        <div :class="['message-item', item.senderType === 1 ? 'user-message' : 'assistant-message']" v-for="item in sessionMessages" :key="item.id">
                            <div class="message-header">
                                <span>{{ item.senderType === 1 ? '用户' : '助手' }}</span>
                                <span>{{ item.createdAt }}</span>
                            </div>
                            <div class="message-content">{{ item.content }}</div>
                        </div>
                    </div>
                </div>
            </div>
            <template #footer>
                <el-button type="primary" @click="showDetailDialog = false">关闭</el-button>
            </template>
        </el-dialog>
    </div>
</template>
<script setup>
import PageHead from '@/components/PageHead.vue'
import { ref, onMounted, reactive } from 'vue'
import { getConsultationPage, getSessionDetail } from '@/api/admin'

// 咨询列表
const tableData = ref([])

// 分页参数
const pagination = reactive({
    currentPage: 1,
    size: 10,
    total: 0,
})

const handleChange = (val) => {
    pagination.currentPage = val
    handleSearch()
}

const handleSearch = () => {
    getConsultationPage(pagination).then(res => {
        const {records, total} = res
        tableData.value = records
        pagination.total = total
    })
}

// 会话详情
const sessionDetail = ref({})
const sessionMessages = ref([])
const loadingMessage = ref(false)



const viewSessionDetail = (row) => {
    // 先打开弹窗 触发loading状态
    showDetailDialog.value = true
    loadingMessage.value = true
    getSessionDetail(row.id).then(res => {
        console.log(res, 'res');
        sessionMessages.value = res
        sessionDetail.value = row
        loadingMessage.value = false
    })
}

// 会话详情弹窗
const showDetailDialog = ref(false)

onMounted(() => {
    handleSearch()
})
</script>

<style scoped lang="scss">
.session-detail {
    padding: 20px;

    .detail-header {
        margin-bottom: 20px;
        padding: 16px;
        background-color: #f5f7fa;
        border-radius: 8px;

        .detail-row {
            display: flex;
            margin-bottom: 12px;

            &:last-child {
                margin-bottom: 0;
            }

            .detail-label {
                width: 100px;
                font-weight: 600;
                color: #606266;
                flex-shrink: 0;
            }

            .detail-value {
                flex: 1;
                color: #303133;
            }
        }
    }

    .session-container {
        border: 1px solid #e4e7ed;
        border-radius: 8px;
        overflow: hidden;

        .message-header {
            padding: 12px 16px;
            background-color: #fafafa;
            border-bottom: 1px solid #e4e7ed;

            h4 {
                margin: 0;
                font-size: 16px;
                font-weight: 600;
                color: #303133;
            }
        }

        .message-list {
            max-height: 400px;
            overflow-y: auto;
            padding: 16px;
            background-color: #fafafa;

            .message-item {
                margin-bottom: 16px;
                display: flex;
                flex-direction: column;

                &.user-message {
                    align-items: flex-start;

                    .message-content {
                        background-color: #f5f7fa;
                        padding: 12px 16px;
                        border-radius: 8px;
                        max-width: 70%;
                        align-self: flex-start;
                    }
                }

                &.assistant-message {
                    align-items: flex-end;

                    .message-content {
                        background-color: #e6f7ff;
                        padding: 12px 16px;
                        border-radius: 8px;
                        max-width: 70%;
                        align-self: flex-end;
                    }
                }

                .message-header {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 8px;
                    font-size: 12px;
                    color: #909399;
                    width: 100%;

                    span {
                        &:first-child {
                            font-weight: 600;
                        }
                    }
                }

                .message-content {
                    line-height: 1.6;
                    color: #303133;
                    word-wrap: break-word;
                }
            }
        }
    }
}
</style>