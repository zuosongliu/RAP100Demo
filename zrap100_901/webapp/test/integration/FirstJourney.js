sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheZC_RAP100_ATRAV901List.iSeeThisPage();

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheZC_RAP100_ATRAV901List.onFilterBar().iExecuteSearch();
            
            Then.onTheZC_RAP100_ATRAV901List.onTable().iCheckRows();

            When.onTheZC_RAP100_ATRAV901List.onTable().iPressRow(0);
            Then.onTheZC_RAP100_ATRAV901ObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});