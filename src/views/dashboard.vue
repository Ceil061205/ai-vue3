<template>
    <div class="dashboard">
        <PageHead title="仪表盘" />
        
        <!-- 顶部统计卡片 -->
        <el-row :gutter="20" class="stats-row">
            <el-col :span="6">
                <el-card class="stat-card">
                    <div class="stat-content">
                        <div class="stat-icon">
                            <el-icon><User /></el-icon>
                        </div>
                        <div class="stat-info">
                            <div class="stat-label">总用户数</div>
                            <div class="stat-value">{{ aiData.systemOverview?.totalUsers || 0 }}</div>
                        </div>
                    </div>
                </el-card>
            </el-col>
            <el-col :span="6">
                <el-card class="stat-card">
                    <div class="stat-content">
                        <div class="stat-icon">
                            <el-icon><Message /></el-icon>
                        </div>
                        <div class="stat-info">
                            <div class="stat-label">总会话数</div>
                            <div class="stat-value">{{ aiData.systemOverview?.totalSessions || 0 }}</div>
                        </div>
                    </div>
                </el-card>
            </el-col>
            <el-col :span="6">
                <el-card class="stat-card">
                    <div class="stat-content">
                        <div class="stat-icon">
                            <el-icon><Document /></el-icon>
                        </div>
                        <div class="stat-info">
                            <div class="stat-label">知识文章</div>
                            <div class="stat-value">{{ aiData.systemOverview?.totalArticles || 0 }}</div>
                        </div>
                    </div>
                </el-card>
            </el-col>
            <el-col :span="6">
                <el-card class="stat-card">
                    <div class="stat-content">
                        <div class="stat-icon">
                            <el-icon><Clock /></el-icon>
                        </div>
                        <div class="stat-info">
                            <div class="stat-label">今日活跃</div>
                            <div class="stat-value">{{ aiData.systemOverview?.todayActiveUsers || 0 }}</div>
                        </div>
                    </div>
                </el-card>
            </el-col>
        </el-row>
        
        <!-- 中部图表区域 -->
        <el-row :gutter="20" class="charts-row">
            <el-col :span="12">
                <el-card class="chart-card">
                    <template #header>
                        <div class="card-header">
                            <span>会话趋势</span>
                        </div>
                    </template>
                    <div class="chart-container">
                        <div ref="sessionTrendChart" class="chart" style="width: 100%; height: 100%;"></div>
                    </div>
                </el-card>
            </el-col>
            <el-col :span="12">
                <el-card class="chart-card">
                    <template #header>
                        <div class="card-header">
                            <span>用户分布</span>
                        </div>
                    </template>
                    <div class="chart-container">
                        <div ref="userDistributionChart" class="chart" style="width: 100%; height: 100%;"></div>
                    </div>
                </el-card>
            </el-col>
        </el-row>
        
        <!-- 底部最近活动 -->
        <el-row class="activity-row">
            <el-col :span="24">
                <el-card class="activity-card">
                    <template #header>
                        <div class="card-header">
                            <span>最近活动</span>
                        </div>
                    </template>
                    <el-table :data="recentActivities" style="width: 100%">
                        <el-table-column prop="time" label="时间" width="180">
                            <template #default="scope">
                                <div class="activity-time">
                                    <el-icon class="time-icon"><Timer /></el-icon>
                                    <span>{{ scope.row.time }}</span>
                                </div>
                            </template>
                        </el-table-column>
                        <el-table-column prop="type" label="类型" width="120">
                            <template #default="scope">
                                <div class="activity-type">
                                    <el-icon v-if="scope.row.type === '登录'" class="type-icon login"><User /></el-icon>
                                    <el-icon v-else-if="scope.row.type === '文章'" class="type-icon article"><Edit /></el-icon>
                                    <el-icon v-else-if="scope.row.type === '会话'" class="type-icon session"><ChatLineSquare /></el-icon>
                                    <el-icon v-else-if="scope.row.type === '操作'" class="type-icon operation"><Setting /></el-icon>
                                    <span>{{ scope.row.type }}</span>
                                </div>
                            </template>
                        </el-table-column>
                        <el-table-column prop="user" label="用户" width="150" />
                        <el-table-column prop="description" label="描述" />
                    </el-table>
                </el-card>
            </el-col>
        </el-row>
    </div>
</template>
<script setup>
import { getOverview } from '@/api/admin'
import { onMounted, ref, onUnmounted } from 'vue'
import PageHead from '@/components/PageHead.vue'
import { User, Message, Document, Clock, TrendCharts, PieChart, Timer, Edit, ChatLineSquare, Setting } from '@element-plus/icons-vue'
import * as echarts from 'echarts'

const aiData = ref({})

// 图表实例
const sessionTrendChart = ref(null)
const userDistributionChart = ref(null)

// 最近活动数据（模拟数据）
const recentActivities = ref([
    {
        time: '2024-01-15 10:30',
        type: '登录',
        user: 'admin',
        description: '管理员登录系统'
    },
    {
        time: '2024-01-15 09:45',
        type: '文章',
        user: 'editor',
        description: '发布了新文章：《情绪管理指南》'
    },
    {
        time: '2024-01-14 16:20',
        type: '会话',
        user: 'user123',
        description: '创建了新的咨询会话'
    },
    {
        time: '2024-01-14 14:15',
        type: '操作',
        user: 'admin',
        description: '更新了系统设置'
    }
])

// 会话趋势数据（模拟数据）
const sessionTrendData = {
    dates: ['1月10日', '1月11日', '1月12日', '1月13日', '1月14日', '1月15日'],
    sessions: [120, 132, 101, 134, 90, 180]
}

// 用户分布数据（模拟数据）
const userDistributionData = [
    { value: 35, name: '活跃用户' },
    { value: 25, name: '新用户' },
    { value: 20, name: '潜在用户' },
    { value: 15, name: '流失用户' },
    { value: 5, name: '其他' }
]

// 初始化会话趋势图表
const initSessionTrendChart = () => {
    if (!sessionTrendChart.value) return
    
    const chart = echarts.init(sessionTrendChart.value)
    
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: sessionTrendData.dates,
            axisLine: {
                lineStyle: {
                    color: '#e4e7ed'
                }
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: '#e4e7ed'
                }
            },
            splitLine: {
                lineStyle: {
                    color: '#f0f2f5'
                }
            }
        },
        series: [{
            name: '会话数',
            type: 'line',
            smooth: true,
            data: sessionTrendData.sessions,
            lineStyle: {
                color: '#409eff'
            },
            areaStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: 'rgba(64, 158, 255, 0.3)' },
                    { offset: 1, color: 'rgba(64, 158, 255, 0.1)' }
                ])
            },
            itemStyle: {
                color: '#409eff'
            }
        }]
    }
    
    chart.setOption(option)
    
    // 响应式调整
    window.addEventListener('resize', () => {
        chart.resize()
    })
}

// 初始化用户分布图表
const initUserDistributionChart = () => {
    if (!userDistributionChart.value) return
    
    const chart = echarts.init(userDistributionChart.value)
    
    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c} ({d}%)'
        },
        legend: {
            orient: 'vertical',
            left: 'left',
            data: userDistributionData.map(item => item.name)
        },
        series: [{
            name: '用户分布',
            type: 'pie',
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: {
                borderRadius: 10,
                borderColor: '#fff',
                borderWidth: 2
            },
            label: {
                show: false,
                position: 'center'
            },
            emphasis: {
                label: {
                    show: true,
                    fontSize: 20,
                    fontWeight: 'bold'
                }
            },
            labelLine: {
                show: false
            },
            data: userDistributionData
        }]
    }
    
    chart.setOption(option)
    
    // 响应式调整
    window.addEventListener('resize', () => {
        chart.resize()
    })
}

onMounted(() => {
    getOverview().then(res => {
        console.log('Dashboard data:', res.data)
        aiData.value = res.data
    })
    
    // 延迟初始化图表，确保DOM已经渲染
    setTimeout(() => {
        initSessionTrendChart()
        initUserDistributionChart()
    }, 100)
})

onUnmounted(() => {
    // 清理事件监听器
    window.removeEventListener('resize', () => {})
})
</script>
<style scoped>
.dashboard {
    padding: 20px;
    background-color: #f5f7fa;
    min-height: 100vh;
}

.stats-row {
    margin-bottom: 20px;
}

.stat-card {
    border-radius: 8px;
    border: 1px solid #e4e7ed;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;

    &:hover {
        box-shadow: 0 4px 16px 0 rgba(0, 0, 0, 0.1);
        transform: translateY(-2px);
    }
}

.stat-content {
    display: flex;
    align-items: center;
    padding: 20px;
}

.stat-icon {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background-color: #f0f9eb;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 16px;
    font-size: 24px;
    color: #67c23a;

    &:nth-child(2) {
        background-color: #ecf5ff;
        color: #409eff;
    }

    &:nth-child(3) {
        background-color: #fef0f0;
        color: #f56c6c;
    }

    &:nth-child(4) {
        background-color: #fdf6ec;
        color: #e6a23c;
    }
}

.stat-info {
    flex: 1;
}

.stat-label {
    font-size: 14px;
    color: #909399;
    margin-bottom: 4px;
}

.stat-value {
    font-size: 24px;
    font-weight: 600;
    color: #303133;
}

.charts-row {
    margin-bottom: 20px;
}

.chart-card {
    border-radius: 8px;
    border: 1px solid #e4e7ed;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
}

.card-header {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
}

.chart-container {
    height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.chart-placeholder {
    text-align: center;
    color: #909399;
}

.chart-icon {
    font-size: 48px;
    margin-bottom: 16px;
    opacity: 0.5;
}

.activity-row {
    margin-bottom: 20px;
}

.activity-card {
    border-radius: 8px;
    border: 1px solid #e4e7ed;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
}

.activity-time {
    display: flex;
    align-items: center;
    gap: 6px;
    
    .time-icon {
        font-size: 14px;
        color: #909399;
    }
}

.activity-type {
    display: flex;
    align-items: center;
    gap: 6px;
    
    .type-icon {
        font-size: 14px;
        
        &.login {
            color: #67c23a;
        }
        
        &.article {
            color: #409eff;
        }
        
        &.session {
            color: #f56c6c;
        }
        
        &.operation {
            color: #e6a23c;
        }
    }
}

/* 响应式设计 */
@media screen and (max-width: 1200px) {
    .stats-row .el-col {
        margin-bottom: 16px;
    }
    
    .charts-row .el-col {
        margin-bottom: 16px;
    }
}

@media screen and (max-width: 768px) {
    .dashboard {
        padding: 10px;
    }
    
    .stat-content {
        flex-direction: column;
        text-align: center;
    }
    
    .stat-icon {
        margin-right: 0;
        margin-bottom: 12px;
    }
    
    .chart-container {
        height: 200px;
    }
}
</style>
