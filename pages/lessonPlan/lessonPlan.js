// 模拟教案生成功能
Page({
    data: {
        lessonPlan: '请先选择学生并输入学习内容',
        selectedStudents: [],
        learningContent: '',
        students: ['小明', '小红', '小刚'],
        classes: [],
        lessonPlans: []
    },
    onLoad() {
        // 移除原有的自动生成逻辑
        // 新增获取学生资料和班级信息的逻辑
        const savedPlans = wx.getStorageSync('lessonPlans') || [];
        this.setData({
          lessonPlans: savedPlans.filter(p => p.isSaved)
        });
        this.getStudentsAndClasses();
        
        // 添加示例教案数据
        const examplePlan = {
          title: "示例教案",
          content: "教学目标：\n1. 学生能够识别并说出5种常见颜色\n2. 学生能够将颜色与实物匹配\n\n适用学生：小明、小红\n学习内容：颜色认知训练",
          date: new Date().toLocaleString(),
          students: ["小明", "小红"],
          learningContent: "颜色认知训练",
          isSaved: false
        };
        
        const updatedPlans = [examplePlan, ...this.data.lessonPlans];
        wx.setStorageSync('lessonPlans', updatedPlans);
        this.setData({ lessonPlans: updatedPlans });
    },
    getStudentsAndClasses() {
        // 从 pages/index/index.js 中获取学生资料
        const app = getApp();
        const storedStudents = wx.getStorageSync('studentProfiles') || [];
        const students = storedStudents.map(student => student.name);
        const classes = ['班级1', '班级2', '班级3'];
        this.setData({ students, classes });
    },
    onStudentSelect(e) {
        const { value } = e.detail;
        const selectedStudents = value.map(index => this.data.students[index]);
        this.setData({ selectedStudents });
    },
    onStudentColumnChange(e) {
        // 处理列改变事件
    },
    onStudentCheckboxChange(e) {
        console.log('多选框变更事件触发', e.detail);
        const selectedIndexes = e.detail.value;
        console.log('当前选中索引:', selectedIndexes);
        const selectedStudents = selectedIndexes.map(index => this.data.students[index]);
        this.setData({ selectedStudents });
    },
    onLearningContentInput(e) {
        this.setData({ learningContent: e.detail.value });
    },
    generateLessonPlan() {
        console.log('生成按钮点击事件触发');
        console.log('当前选中学生:', this.data.selectedStudents);
        console.log('当前学习内容:', this.data.learningContent);
        const { selectedStudents, learningContent } = this.data;
        if (selectedStudents.length === 0 || learningContent === '') {
            wx.showToast({
                title: '请选择学生并输入学习内容',
                icon: 'none'
            });
            return;
        }
        
        // 生成教案内容
        const content = `教学目标：\n${learningContent}\n\n适用学生：${selectedStudents.join('、')}`;
        
        const newPlan = {
          title: `${this.data.selectedStudents.join(',')}的教案`,
          content: content,
          date: new Date().toLocaleString(),
          students: this.data.selectedStudents,
          learningContent: this.data.learningContent,
          isSaved: false
        };
        
        // 新增逻辑：只有当用户选择保存时才保存教案
        // 直接跳转详情页并传递完整教案数据
        // 仅传递数据到详情页，不进行保存
        const tempPlans = [newPlan, ...this.data.lessonPlans];
        this.setData({ lessonPlans: tempPlans });
        wx.navigateTo({
            url: '/pages/lessonPlanDetail/lessonPlanDetail?plan=' + encodeURIComponent(JSON.stringify(newPlan))
        });
    },
    generateMockLessonPlan(student, content) {
        return `这是为学生 ${student} 生成的关于 ${content} 的模拟教案`;
    },

    navigateToDetail(e) {
        const plan = e.currentTarget.dataset.plan;
        wx.navigateTo({
            url: '/pages/lessonPlanDetail/lessonPlanDetail?plan=' + encodeURIComponent(JSON.stringify(plan))
        });
    },

    previewImage(e) {
        const src = e.currentTarget.dataset.src;
        wx.navigateTo({
            url: '/pages/webviewPage/webviewPage?url=' + encodeURIComponent('https://udify.app/chat/vDzaud4hcLYcK6K0')
        });
    },

    deletePlan(e) {
        const index = e.currentTarget.dataset.index;
        const plans = this.data.lessonPlans.filter((_, i) => i !== index);
        wx.setStorageSync('lessonPlans', plans);
        this.setData({ lessonPlans: plans });
        wx.showToast({ title: '删除成功' });
    },
    onShow() {
        // 每次显示页面时重新加载已保存的教案
        let savedPlans = wx.getStorageSync('lessonPlans') || [];
        this.setData({ lessonPlans: savedPlans });
    }
});