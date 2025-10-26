// 接收页面参数并初始化数据
Page({
  data: {
    currentPlan: {},
    isSaved: false,
    showSaveSwitch: true,
    lessonPlanContent: ''
  },

  onLoad(options) {
    try {
      const plan = JSON.parse(decodeURIComponent(options.plan));
      this.setData({
        currentPlan: {
          title: plan.title,
          content: plan.content,
          date: plan.date,
          students: plan.students,
          isSaved: plan.isSaved
        },
        lessonPlanContent: plan.content
      });
    } catch (e) {
      console.error('参数解析失败：', e);
      wx.showToast({
        title: '内容加载失败',
        icon: 'none'
      });
    }
  },

  toggleSaveStatus(e) {
    this.setData({
      'currentPlan.isSaved': e.detail.value
    });
  },

  titleInputHandler(e) {
    this.setData({
      'currentPlan.title': e.detail.value
    });
  },
  contentInputHandler(e) {
    this.setData({
      'currentPlan.content': e.detail.value
    });
  },

  handleSave() {
    if(this.data.currentPlan.isSaved) {
      const savedPlans = wx.getStorageSync('lessonPlans') || [];
      const existingIndex = savedPlans.findIndex(p => p.date === this.data.currentPlan.date);
      
      if(existingIndex === -1) {
        savedPlans.unshift({...this.data.currentPlan, isSaved: true});
      } else {
        savedPlans[existingIndex] = {...this.data.currentPlan, isSaved: true};
      }
      wx.setStorageSync('lessonPlans', savedPlans);
      wx.showToast({ title: '保存成功' });
    }
    wx.navigateBack();
  },

  inputHandler(e) {
    this.setData({
      lessonPlanContent: e.detail.value
    })
  }
})