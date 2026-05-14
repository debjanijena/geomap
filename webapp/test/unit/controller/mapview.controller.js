/*global QUnit*/

sap.ui.define([
	"onlinemap/controller/mapview.controller"
], function (Controller) {
	"use strict";

	QUnit.module("mapview Controller");

	QUnit.test("I should test the mapview controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
