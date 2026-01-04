sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'zrap100901',
            componentId: 'ZC_RAP100_ATRAV901ObjectPage',
            contextPath: '/ZC_RAP100_ATRAV901'
        },
        CustomPageDefinitions
    );
});