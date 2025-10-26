Page({
    data: {
        pageTitle: '班级管理'
    },
    onLoad() {
        // 假设本地存储中已经保存了班级信息
        const classProfiles = wx.getStorageSync('classProfiles');
        
        // 获取所有学生数据
        const pages = getCurrentPages();
        const indexPage = pages.find(page => page.route === 'pages/index/index');
        if (indexPage) {
          const studentProfiles = indexPage.data.studentProfiles || [];
          
          // 统计各班级人数
          const classCountMap = studentProfiles.reduce((acc, student) => {
            const className = student.className;
            acc[className] = (acc[className] || 0) + 1;
            return acc;
          }, {});
        
          // 更新班级信息中的学生数量
          const updatedClassInfo = (classProfiles || []).map(cls => ({
            ...cls,
            studentCount: classCountMap[cls.className] || 0
          }));
        
          this.setData({ classProfiles: updatedClassInfo });
          wx.setStorageSync('classProfiles', updatedClassInfo);
        }
      },
    updateClassInfo(classInfo) {
        const newClassProfiles = this.data.classProfiles.map(classProfile => {
            if (classProfile.id === classInfo.id) {
                return classInfo;
            }
            return classProfile;
        });
        this.setData({ classProfiles: newClassProfiles });
    },
    editClass(e) {
        const classId = e.currentTarget.dataset.id;
        wx.navigateTo({ 
            url: `/pages/classEdit/classEdit?id=${classId}`
        });
    }
});