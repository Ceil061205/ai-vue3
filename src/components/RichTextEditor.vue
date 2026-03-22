<template>
    <div class="rich-text-editor">
        <WangToolbar 
            :editor="editor"
            :default-config="toolbarConfig"
            mode="default"
            class="editor-toolbar"
        />
        <WangEditor 
            v-model="content"
            :default-config="editorConfig"
            mode="default"
            class="wang-content"
            @onCreated="handleEditorCreated"
            @onChange="handleEditorChange"
            @onDestroy="handleEditorDestroy"
        />

        <!-- 字数统计 -->
         <div v-if="showWordCount" class="editor-footer">
             <div class="word-count">
                <span>{{ currentCharCount }}/{{ maxCharCount }}</span>
                <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: progressPercentage + '%' }"></div>
                </div>
            </div>
         </div>
    </div>
</template>

<script setup>
import { ref, onMounted, reactive, computed, onBeforeUnmount, onUnmounted, watch, shallowRef } from 'vue'
import { ElMessage } from 'element-plus'
import '@wangeditor/editor/dist/css/style.css'
import { Editor as WangEditor, Toolbar as WangToolbar } from '@wangeditor/editor-for-vue'

const props = defineProps({
    modelValue: {
        type: String,
        default: ''
    },
    placeholder: {
        type: String,
        default: '请输入内容...'
    },
    maxCharCount: {
        type: Number,
        default: 1000
    },
    showWordCount: {
        type: Boolean,
        default: true
    },
    height: {
        type: String,
        default: '500px'
    }
})

const emit = defineEmits(['update:modelValue', 'change'])

const editor = shallowRef()
const content = ref(props.modelValue)

const currentCharCount = computed(() => {
    return content.value.length
})

const progressPercentage = computed(() => {
    if (props.maxCharCount === 0) return 0
    const percentage = (currentCharCount.value / props.maxCharCount) * 100
    return Math.min(percentage, 100)
})

const toolbarConfig = {
    toolbarKeys: [
        'headerSelect',
        'bold',
        'italic',
        'underline',
        'through',
        'color',
        'bgColor',
        'fontSize',
        'fontFamily',
        'lineHeight',
        'bulletedList',
        'numberedList',
        'todo',
        'justifyLeft',
        'justifyCenter',
        'justifyRight',
        'divider',
        'emotion',
        'insertLink',
        'uploadImage',
        'uploadVideo',
        'insertTable',
        'codeBlock',
        'blockquote',
        'sub',
        'sup',
        'fullScreen'
    ]
}

const editorConfig = {
    placeholder: props.placeholder,
    MENU_CONF: {
        fontSize: {
            fontSizeList: ['12px', '14px', '16px', '18px', '20px', '24px', '28px', '32px']
        },
        fontFamily: {
            fontFamilyList: [
                '黑体',
                '楷体',
                '宋体',
                '微软雅黑',
                'Arial',
                'Tahoma',
                'Verdana'
            ]
        },
        lineHeight: {
            lineHeightList: ['1', '1.5', '2', '2.5', '3']
        },
        uploadImage: {
            fieldName: 'file',
            server: '/api/file/upload',
            maxFileSize: 5 * 1024 * 1024,
            allowedFileTypes: ['image/*'],
            customUpload: async (file, insertFn) => {
                try {
                    const formData = new FormData()
                    formData.append('file', file)
                    formData.append('businessInfo', 'ARTICLE')
                    formData.append('businessId', 'article_' + Date.now())
                    formData.append('businessField', 'content')
                    
                    const response = await fetch('/api/file/upload', {
                        method: 'POST',
                        body: formData
                    })
                    const result = await response.json()
                    if (result.code === '200') {
                        insertFn(result.data.filePath, result.data.filePath, result.data.filePath)
                    }
                } catch (error) {
                    ElMessage.error('图片上传失败')
                }
            }
        },
        uploadVideo: {
            fieldName: 'file',
            server: '/api/file/upload',
            maxFileSize: 50 * 1024 * 1024,
            allowedFileTypes: ['video/*'],
            customUpload: async (file, insertFn) => {
                try {
                    const formData = new FormData()
                    formData.append('file', file)
                    formData.append('businessInfo', 'ARTICLE')
                    formData.append('businessId', 'article_' + Date.now())
                    formData.append('businessField', 'video')
                    
                    const response = await fetch('/api/file/upload', {
                        method: 'POST',
                        body: formData
                    })
                    const result = await response.json()
                    if (result.code === '200') {
                        insertFn(result.data.filePath, result.data.filePath)
                    }
                } catch (error) {
                    ElMessage.error('视频上传失败')
                }
            }
        },
        insertLink: {
            checkLink: (text, url) => {
                if (!url) {
                    ElMessage.warning('请输入链接地址')
                    return false
                }
                return true
            }
        },
        insertTable: {
            insertTableCallback: () => {
                console.log('插入表格')
            }
        }
    }
}

const handleEditorCreated = (editorInstance) => {
    editor.value = editorInstance
    console.log('编辑器创建成功', editorInstance)
}

const handleEditorChange = (editorInstance) => {
    const html = editorInstance.getHtml()
    content.value = html
    emit('update:modelValue', html)
    emit('change', html)
}

const handleEditorDestroy = () => {
    console.log('编辑器销毁')
    editor.value = null
}

watch(() => props.modelValue, (newValue) => {
    if (editor.value && newValue !== content.value) {
        editor.value.setHtml(newValue)
        content.value = newValue
    }
})

onBeforeUnmount(() => {
    if (editor.value) {
        editor.value.destroy()
    }
})
</script>

<style scoped lang="scss">
.rich-text-editor {
    border: 1px solid #ccc;
    border-radius: 4px;
    overflow: hidden;

    .editor-toolbar {
        border-bottom: 1px solid #ccc;
    }

    .wang-content {
        height: v-bind(height);
        min-height: 300px;
        overflow-y: auto;
    }

    .editor-footer {
        border-top: 1px solid #ccc;
        padding: 10px 15px;
        background-color: #f5f7fa;

        .word-count {
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 14px;
            color: #606266;

            .progress-bar {
                width: 200px;
                height: 8px;
                background-color: #e4e7ed;
                border-radius: 4px;
                overflow: hidden;

                .progress-fill {
                    height: 100%;
                    background-color: #409eff;
                    transition: width 0.3s ease;
                }
            }
        }
    }
}
</style>
