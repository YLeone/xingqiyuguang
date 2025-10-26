// pages/caseList/caseList.js
Page({
  data: {
    caseList: []
  },

  onLoad() {
    this.loadCaseData()
  },

  loadCaseData() {
    const cases = wx.getStorageSync('recommendedCases') || [] // 修正存储键名
    this.setData({ caseList: cases.map(item => ({
      id: item.id,
      title: item.title,
      date: item.createTime,
      summary: (item.content || '').substring(0, 40) + '...',
      author: item.teacher,
      tag: item.type,
      tagText: item.type === 'typical' ? '典型案例' : '普通案例'
    }))})
  },

  navigateToCaseDetail(e) {
    const caseId = e.currentTarget.dataset.caseid
    wx.navigateTo({
      url: `/pages/caseDetail/caseDetail?id=${caseId}`
    })
  }
})