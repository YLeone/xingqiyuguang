Page({
    data: {
        pageTitle: '编辑学生资料',
        saveButtonText: '保存',
        student: {
            name: '',
            age: '',
            disabilityType: '',
            personality: '',
            reinforcer: ''
        }
    },
    onLoad(options) {
        const classes = wx.getStorageSync('classProfiles') || [];
        const studentId = parseInt(options.id);
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        const student = prevPage.data.studentProfiles.find(s => s.id === studentId);
        this.setData({
            student: {
                ...student,
                personality: student.personality || '',
                reinforcer: student.reinforcer || '',
                birthday: student.birthday || '',
                className: student.className || ''
            },
            classes
        });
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
            classError: false // 输入时清除错误状态
        })
    },
    validateClass() {
        const classes = wx.getStorageSync('classProfiles') || [];
        const className = this.data.student.className.trim();
        const isValid = classes.some(c => c.className === className);
        if (!isValid) {
            wx.showModal({
                title: '操作提示',
                content: '班级不存在，请先创建班级',
                showCancel: false
            });
        }
        return isValid;
    },
    saveStudent() {
        if (!this.validateClass()) {
            return;
        }
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        const student = {
            ...this.data.student,
            className: this.data.student.className.trim()
        };
        const studentProfiles = prevPage.data.studentProfiles;
        const index = studentProfiles.findIndex(s => s.id === student.id);
        if (index!== -1) {
            studentProfiles[index] = student;
        }
        prevPage.setData({ studentProfiles });
        wx.setStorageSync('studentProfiles', studentProfiles);
        wx.navigateBack();
    },
    deleteStudent() {
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        const studentId = this.data.student.id;
        const newStudentProfiles = prevPage.data.studentProfiles.filter(s => s.id!== studentId);
        prevPage.setData({ studentProfiles: newStudentProfiles });
        wx.setStorageSync('studentProfiles', newStudentProfiles);
        
        pages.forEach(page => {
            if (page.route === 'pages/index/index' || page.route === 'pages/studentList/studentList') {
                page.onLoad();
            }
        });
        wx.navigateBack();
    },
    onClassBlur() {
        this.validateClass()
    }
});