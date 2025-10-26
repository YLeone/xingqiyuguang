Page({
    data: {
        pageTitle: '新增学生',
        saveButtonText: '保存',
        student: {
            name: '',
            age: '',
            disabilityType: '',
            personality: '',
            reinforcer: ''
        }
    },
    onNameInput(e) {
        this.setData({
            'student.name': e.detail.value
        });
    },
    onAgeInput(e) {
        this.setData({
            'student.age': e.detail.value
        });
    },
    onDisabilityInput(e) {
        this.setData({
            'student.disabilityType': e.detail.value
        });
    },
    onPersonalityInput(e) {
        this.setData({
            'student.personality': e.detail.value
        });
    },
    onReinforcerInput(e) {
        this.setData({
            'student.reinforcer': e.detail.value
        });
    },
    onBirthdayInput(e) {
        this.setData({
            'student.birthday': e.detail.value
        });
    },
    onClassInput(e) {
        this.setData({
            'student.className': e.detail.value,
            classError: false
        });
    },

    validateClass() {
        const classes = wx.getStorageSync('classProfiles') || [];
        const className = this.data.student.className.replace(/\s+/g, '');
        const isValid = classes.some(c => c.className.replace(/\s+/g, '') === className);
        if (!isValid) {
            wx.showModal({
                title: '操作提示',
                content: '班级不存在，请先创建班级',
                showCancel: false
            });
        }
        return isValid;
    },

    onClassBlur() {
        this.validateClass();
    },

    saveStudent() {
        if (!this.validateClass()) {
            return;
        }
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        const newStudent = {
            id: new Date().getTime(),
            ...this.data.student,
            studentType: this.data.student.studentType || [],
            subject: this.data.student.subject || [],
            interventionMethod: this.data.student.interventionMethod || []
        };
        const newStudentProfiles = [...prevPage.data.studentProfiles, newStudent];
        prevPage.setData({
            studentProfiles: newStudentProfiles
        });
+        wx.setStorageSync('studentProfiles', newStudentProfiles);
        wx.navigateBack();
    }
});