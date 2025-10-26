Page({
  data: {
    studentProfiles: []
  },

  editStudent(e) {
    const studentId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/studentEdit/studentEdit?id=${studentId}`
    });
  },
  onLoad() {
    const studentProfiles = wx.getStorageSync('studentProfiles') || [];
    // studentProfiles.sort((a, b) => a.name.localeCompare(b.name)); // 移除按姓名排序
    this.setData({ studentProfiles });
  }
});