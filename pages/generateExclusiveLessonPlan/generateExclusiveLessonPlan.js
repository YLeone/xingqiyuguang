Page({
    data: {
        pageTitle: '专属教案生成',
        studentsAndClasses: ['班级1', '学生A', '学生B'], // 模拟数据，实际应从数据库获取
        selectedIndex: 0,
        prompt: '',
        lessonPlan: ''
    },
    onStudentOrClassChange(e) {
        this.setData({
            selectedIndex: e.detail.value
        });
    },
    onPromptInput(e) {
        this.setData({
            prompt: e.detail.value
        });
    },
    generateLessonPlan() {
        const selected = this.data.studentsAndClasses[this.data.selectedIndex];
        const prompt = this.data.prompt;
        if (selected && prompt) {
            wx.showLoading({
                title: '正在生成教案...'
            });
            setTimeout(() => {
                const mockLessonPlan = `这是为 ${selected} 根据提示词 "${prompt}" 生成的示例教案。`;
                this.setData({
                    lessonPlan: mockLessonPlan
                });
                wx.hideLoading();
            }, 2000);
        } else {
            wx.showToast({
                title: '请选择学生/班级并输入提示词',
                icon: 'none'
            });
        }
    }
});    