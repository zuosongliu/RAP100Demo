sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zrap100901/test/integration/pages/ZC_RAP100_ATRAV901List",
	"zrap100901/test/integration/pages/ZC_RAP100_ATRAV901ObjectPage"
], function (JourneyRunner, ZC_RAP100_ATRAV901List, ZC_RAP100_ATRAV901ObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zrap100901') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_RAP100_ATRAV901List: ZC_RAP100_ATRAV901List,
			onTheZC_RAP100_ATRAV901ObjectPage: ZC_RAP100_ATRAV901ObjectPage
        },
        async: true
    });

    return runner;
});

