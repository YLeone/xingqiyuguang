Page({
    data: {
        pageTitle: '编辑班级资料',
        saveButtonText: '保存',
        class: {
            className: '',
            introduction: ''
        },
        students: []
    },
    onLoad(options) {
        const classId = parseInt(options.id);
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        
        // 加载对应班级学生数据
        const students = wx.getStorageSync('studentProfiles') || [];
        const currentClass = prevPage.data.classProfiles.find(c => c.id === classId);
        this.setData({
            students: students.filter(s => s.className?.trim() === currentClass?.className?.trim())
        });
        if (prevPage.data.classProfiles) {
            const classInfo = prevPage.data.classProfiles.find(c => c.id === classId);
            if (classInfo) {
                this.setData({
                    class: {
                        ...classInfo,
                        className: classInfo.className || '',
                        introduction: classInfo.introduction || ''
                    }
                });
            } else {
                console.error('未找到班级信息:', classId);
            }
        } else {
            console.error('上一页未包含班级信息');
        }
    },
    onClassNameInput(e) {
        this.setData({
            'class.className': e.detail.value
        });
    },
    onIntroductionInput(e) {
        this.setData({
            'class.introduction': e.detail.value
        });
    },
    saveClass() {
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        const classIndex = prevPage.data.classProfiles.findIndex(c => c.id === this.data.class.id);
        const newClassProfiles = [...prevPage.data.classProfiles];
        const editedClass = { 
    ...this.data.class,
    className: this.data.class.className.trim()
};
newClassProfiles[classIndex] = editedClass;
        prevPage.setData({
            classProfiles: newClassProfiles
        });
        wx.setStorageSync('classProfiles', newClassProfiles);
        wx.navigateBack();
    },
    deleteClass() {
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        const classId = this.data.class.id;
        const newClassProfiles = prevPage.data.classProfiles.filter(c => c.id!== classId);
        prevPage.setData({ classProfiles: newClassProfiles });
        wx.setStorageSync('classProfiles', newClassProfiles);
        wx.navigateBack();
    }
});