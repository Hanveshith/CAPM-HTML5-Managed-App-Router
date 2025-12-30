sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'ust.bookshop.bookshop1',
            componentId: 'ListOfBooksObjectPage',
            contextPath: '/ListOfBooks'
        },
        CustomPageDefinitions
    );
});