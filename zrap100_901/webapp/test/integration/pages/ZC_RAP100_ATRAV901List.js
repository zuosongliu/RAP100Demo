sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'zrap100901',
            componentId: 'ZC_RAP100_ATRAV901List',
            contextPath: '/ZC_RAP100_ATRAV901'
        },
        CustomPageDefinitions
    );
});