sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.nbx.odatav2.controller.Main", {
        onInit() {
            /*

            let oDataModel=this.getView().getModel();
                oParams={
                    success: function(oData){
                        oModel = this.getView().getModel("pokemons");
                        oModel.setProperty("/pokemons", oData.result)
                        //probar a hacer tabla para sacar los datos de los employees con 3 o 4 campos
                        debugger;

                    }.bind(this),
                    error: function{
                        debugger
                    }
                };
                
            oDataModel.read("/Employees", oParams);
            */
        }
    });
});