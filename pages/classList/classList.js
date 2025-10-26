Page({
  data: {
    classProfiles: []
  },
  onLoad() {
    const classes = wx.getStorageSync('classProfiles') || [];
    const students = wx.getStorageSync('studentProfiles') || [];
    
    // 统计每个班级的学生数量
    const classMap = new Map();
    students.forEach(student => {
      const className = student.className?.trim();
      if (className && classes.some(c => c.className === className)) {
        classMap.set(className, (classMap.get(className) || 0) + 1);
      }
    });

    // 为每个班级添加studentCount字段
    const updatedClasses = classes.map(cls => ({
      ...cls,
      studentCount: classMap.get(cls.className) || 0
    }));

    this.setData({ classProfiles: updatedClasses });
  },
  editClass(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/classEdit/classEdit?id=${id}`
    });
  }
})