sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"projectcap/test/integration/pages/ProdutosList",
	"projectcap/test/integration/pages/ProdutosObjectPage"
], function (JourneyRunner, ProdutosList, ProdutosObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('projectcap') + '/test/flp.html#app-preview',
        pages: {
			onTheProdutosList: ProdutosList,
			onTheProdutosObjectPage: ProdutosObjectPage
        },
        async: true
    });

    return runner;
});

