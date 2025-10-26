Page({
    data: {
        pageTitle: '新增班级',
        saveButtonText: '保存',
        class: {
            className: '',
            description: ''
        }
    },
    onNameInput(e) {
        this.setData({
            'class.className': e.detail.value
        });
    },
    onDescriptionInput(e) {
        this.setData({
            'class.description': e.detail.value
        });
    },
    saveClass() {
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        const newClass = {
            id: new Date().getTime(),
            className: this.data.class.className.trim(),
            ...this.data.class,
            students: []
        };
        const newClassProfiles = [...prevPage.data.classProfiles, newClass];
        prevPage.setData({
            classProfiles: newClassProfiles
        });
        wx.setStorageSync('classProfiles', newClassProfiles);
        wx.navigateBack();
    }
});