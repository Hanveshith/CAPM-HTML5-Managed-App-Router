sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ust/bookshop/bookshop1/test/integration/pages/ListOfBooksList",
	"ust/bookshop/bookshop1/test/integration/pages/ListOfBooksObjectPage",
	"ust/bookshop/bookshop1/test/integration/pages/Books_textsObjectPage"
], function (JourneyRunner, ListOfBooksList, ListOfBooksObjectPage, Books_textsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ust/bookshop/bookshop1') + '/test/flp.html#app-preview',
        pages: {
			onTheListOfBooksList: ListOfBooksList,
			onTheListOfBooksObjectPage: ListOfBooksObjectPage,
			onTheBooks_textsObjectPage: Books_textsObjectPage
        },
        async: true
    });

    return runner;
});

