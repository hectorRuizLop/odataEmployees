sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.nbx.odatav2.controller.Main", {
        onInit() {
            
        },

        onPressItem: function (oEvent) {
            const oItem = oEvent.getSource();
            const oBindingContext = oItem.getBindingContext();
            const sEmployeeID = oBindingContext.getProperty("EmployeeID");

            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteView2", {
                employeeId: sEmployeeID
            });
        }
    });
});