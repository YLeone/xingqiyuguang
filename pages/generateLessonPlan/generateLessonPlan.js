Page({
    data: {
        pageTitle: '智能生成教案',
        prompt: '',
        lessonPlan: ''
    },
    onPromptInput(e) {
        this.setData({
            prompt: e.detail.value
        });
    },
    generateLessonPlan() {
        const prompt = this.data.prompt;
        if (prompt) {
            // 模拟AI请求，实际使用时需要替换为真实的AI API
            wx.showLoading({
                title: '正在生成教案...'
            });
            setTimeout(() => {
                const mockLessonPlan = `这是根据提示词 "${prompt}" 生成的示例教案。`;
                this.setData({
                    lessonPlan: mockLessonPlan
                });
                wx.hideLoading();
            }, 2000);
        } else {
            wx.showToast({
                title: '请输入提示词',
                icon: 'none'
            });
        }
    }
});    