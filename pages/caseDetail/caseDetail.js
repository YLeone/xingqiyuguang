Page({
    data: {
        pageTitle: '案例详情',
        case: {}
    },
    onLoad(options) {
        const caseId = parseInt(options.id);
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        const caseItem = prevPage.data.recommendedCases.find(c => c.id === caseId);
        this.setData({
            case: caseItem
        });
    }
});    