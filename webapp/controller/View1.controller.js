sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller,JSONModel) {
    "use strict";

    return Controller.extend("com.demo.charts.controller.View1", {
        onInit: function () {
      // Main data model for chart
      var oModel = new JSONModel();
      oModel.loadData("model/products.json");
      this.getView().setModel(oModel);

        var oLocalModel = new JSONModel();
  oLocalModel.loadData("model/chartTypes.json");
  this.getView().setModel(oLocalModel, "localModel");
        },

        onChangeChartType: function (oEvent) {
  var sType = oEvent.getSource().getSelectedItem().getText();
  var oVizFrame = this.getView().byId("idVizFrame");

  // Change chart type
  oVizFrame.setVizType(sType);

  // Remove old feeds
  oVizFrame.removeAllFeeds();

  // For column, bar, line charts
  if (sType === "column" || sType === "bar" || sType === "line") {

    oVizFrame.addFeed(new sap.viz.ui5.controls.common.feeds.FeedItem({
      uid: "categoryAxis",
      type: "Dimension",
      values: ["Productname"]
    }));

    oVizFrame.addFeed(new sap.viz.ui5.controls.common.feeds.FeedItem({
      uid: "valueAxis",
      type: "Measure",
      values: ["Productprice"]
    }));

  }

  // For pie chart
  if (sType === "pie") {

    oVizFrame.addFeed(new sap.viz.ui5.controls.common.feeds.FeedItem({
      uid: "size",
      type: "Measure",
      values: ["Productprice"]
    }));

    oVizFrame.addFeed(new sap.viz.ui5.controls.common.feeds.FeedItem({
      uid: "color",
      type: "Dimension",
      values: ["Productname"]
    }));

  }
}


        
    });
});