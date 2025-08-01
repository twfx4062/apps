(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["page_orders/submitOrder/submitOrder"],{

/***/ 431:
/*!****************************************************************************************************************!*\
  !*** D:/TWFX/WORKS/中国文保链数据库上链存证/传世通Admin_1/Admin_1/main.js?{"page":"page_orders%2FsubmitOrder%2FsubmitOrder"} ***!
  \****************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 26);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _submitOrder = _interopRequireDefault(__webpack_require__(/*! ./page_orders/submitOrder/submitOrder.vue */ 432));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_submitOrder.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 432:
/*!*********************************************************************************************!*\
  !*** D:/TWFX/WORKS/中国文保链数据库上链存证/传世通Admin_1/Admin_1/page_orders/submitOrder/submitOrder.vue ***!
  \*********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _submitOrder_vue_vue_type_template_id_52f48685_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./submitOrder.vue?vue&type=template&id=52f48685&scoped=true& */ 433);
/* harmony import */ var _submitOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./submitOrder.vue?vue&type=script&lang=js& */ 435);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _submitOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _submitOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _submitOrder_vue_vue_type_style_index_0_id_52f48685_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./submitOrder.vue?vue&type=style&index=0&id=52f48685&scoped=true&lang=css& */ 437);
/* harmony import */ var _G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 34);

var renderjs





/* normalize component */

var component = Object(_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _submitOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _submitOrder_vue_vue_type_template_id_52f48685_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _submitOrder_vue_vue_type_template_id_52f48685_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "52f48685",
  null,
  false,
  _submitOrder_vue_vue_type_template_id_52f48685_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "page_orders/submitOrder/submitOrder.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 433:
/*!****************************************************************************************************************************************!*\
  !*** D:/TWFX/WORKS/中国文保链数据库上链存证/传世通Admin_1/Admin_1/page_orders/submitOrder/submitOrder.vue?vue&type=template&id=52f48685&scoped=true& ***!
  \****************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_template_id_52f48685_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./submitOrder.vue?vue&type=template&id=52f48685&scoped=true& */ 434);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_template_id_52f48685_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_template_id_52f48685_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_template_id_52f48685_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_template_id_52f48685_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 434:
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/TWFX/WORKS/中国文保链数据库上链存证/传世通Admin_1/Admin_1/page_orders/submitOrder/submitOrder.vue?vue&type=template&id=52f48685&scoped=true& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
try {
  components = {
    uPopup: function () {
      return Promise.all(/*! import() | uview-ui/components/u-popup/u-popup */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uview-ui/components/u-popup/u-popup")]).then(__webpack_require__.bind(null, /*! @/uview-ui/components/u-popup/u-popup.vue */ 736))
    },
  }
} catch (e) {
  if (
    e.message.indexOf("Cannot find module") !== -1 &&
    e.message.indexOf(".vue") !== -1
  ) {
    console.error(e.message)
    console.error("1. 排查组件名称拼写是否正确")
    console.error(
      "2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"
    )
    console.error(
      "3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件"
    )
  } else {
    throw e
  }
}
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 435:
/*!**********************************************************************************************************************!*\
  !*** D:/TWFX/WORKS/中国文保链数据库上链存证/传世通Admin_1/Admin_1/page_orders/submitOrder/submitOrder.vue?vue&type=script&lang=js& ***!
  \**********************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./submitOrder.vue?vue&type=script&lang=js& */ 436);
/* harmony import */ var _G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 436:
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/TWFX/WORKS/中国文保链数据库上链存证/传世通Admin_1/Admin_1/page_orders/submitOrder/submitOrder.vue?vue&type=script&lang=js& ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _order = __webpack_require__(/*! ../../api/order.js */ 237);
var _cart = __webpack_require__(/*! ../../api/cart.js */ 201);
var _address = __webpack_require__(/*! ../../api/address.js */ 335);
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
var _default = {
  data: function data() {
    return {
      cartIds: '',
      id: '',
      joinID: '',
      value: 1,
      leave: '',
      address: {},
      dataList: [],
      orderList: {
        delivery_text: {
          name: "name",
          msg: "msg"
        }
      },
      show: false,
      listData: [],
      popupShow: false,
      //优惠券
      indexID: 0
    };
  },
  onLoad: function onLoad(option) {
    console.log('option:', option);
    this.id = option.id;
    this.goodsID = option.goodsID;
    this.joinID = option.joinID;
    // 订单进来的
    if (option.id) {
      this.getOrder(option.id);
      // 购物车进来的
    } else if (option.joinID) {
      this.getJson(option.joinID);
    } else if (option.goodsID) {
      this.getGoodsDetail(option.goodsID);
    }
  },
  onShow: function onShow() {
    var that = this;
    uni.getStorage({
      key: 'temp_address',
      success: function success(res) {
        //console.log("temp_address:  ",res.data);
        if (res && res.data) {
          var data = {
            addressId: res.data
          };
          // console.log("temp_address---- id....:  " + res.data);
          (0, _address.addressDetail)(data).then(function (res) {
            console.log(">>>>temp_address:  ", res);
            that.address = res.data.data.detail || {};
            console.log(">>>>address:  ", that.address);
          });

          ////取消临时地址。。。
          // uni.setStorage({
          // 	key:'temp_address',
          // 	data:''
          // })
        } else {
          (0, _address.defaultId)().then(function (res) {
            that.address = res.data.data.detail || {};
          });
        }
      },
      fail: function fail() {
        (0, _address.defaultId)().then(function (res) {
          that.address = res.data.data.detail || {};
        });
      }
    });
  },
  methods: {
    _get_oreder_datas_: function _get_oreder_datas_(res) {
      this.orderList = res.data.data.order || {
        delivery_text: {
          name: "name",
          msg: "msg"
        }
      };
      this.dataList = this.orderList.goodsList || []; //    res.data.data.order.goodsList
      this.listData = this.orderList.couponList || []; //    res.data.data.order.couponList
    },
    // 点击优惠券
    itemClick: function itemClick(index, id) {
      var _this = this;
      console.log('id:', id);
      this.indexID = index;
      if (this.id) {
        console.log('11111111:');
        var data = {
          orderId: this.id,
          couponId: id
        };
        (0, _order.orderDetail)(data).then(function (res) {
          _this._get_oreder_datas_(res);
          _this.close();
          // return;
          // console.log('11111111',res)
          // this.dataList = res.data.data.order.goods
          // this.orderList = res.data.data.order
          // this.listData = res.data.data.order.couponList
          // this.close()
        });
      } else if (this.goodsID) {
        console.log('立即购买:');
        var _data = {
          mode: "buyNow",
          delivery: 0,
          couponId: id,
          isUsePoints: 0,
          goodsId: this.goodsID,
          goodsNum: 1,
          goodsSkuId: 0,
          way: "get",
          payType: 20
        };
        (0, _cart.checkoutOrder)(_data).then(function (res) {
          _this._get_oreder_datas_(res);
          _this.close();
          // return;
          // 	console.log('立即购买:', res.data.data.order.goodsList)
          // 	this.dataList = res.data.data.order.goodsList
          // 	this.orderList = res.data.data.order
          // 	this.listData = res.data.data.order.couponList
          // 	this.close()
        });
      } else if (this.joinID) {
        console.log('购物车获取res:');
        var _data2 = {
          mode: 'cart',
          cart: 0,
          delivery: 0,
          couponId: id,
          isUsePoints: 0,
          cartIds: this.joinID,
          way: 'get'
        };
        (0, _cart.checkoutOrder)(_data2).then(function (res) {
          _this._get_oreder_datas_(res);
          _this.close();
          // return;
          // 	console.log('购物车获取res:', res.data.data.order.goodsList)
          // 	this.dataList = res.data.data.order.goodsList
          // 	this.orderList = res.data.data.order
          // 	this.listData = res.data.data.order.couponList
          // 	this.close()
        });
      }
    },
    close: function close() {
      this.show = false;
    },
    open: function open() {
      this.show = true;
    },
    detail: function detail() {
      uni.navigateTo({
        url: '/pages/orders/logistics/logistics'
      });
    },
    getGoodsDetail: function getGoodsDetail(goodsID) {
      var _this2 = this;
      var data = {
        mode: "buyNow",
        delivery: 0,
        couponId: 0,
        isUsePoints: 0,
        goodsId: goodsID,
        goodsNum: 1,
        goodsSkuId: 0,
        way: "get",
        payType: 20
      };
      (0, _cart.checkoutOrder)(data).then(function (res) {
        _this2._get_oreder_datas_(res);
        // return;
        // console.log('立即购买:', res.data.data.order.goodsList)
        // this.orderList = res.data.data.order||{}
        // this.dataList =  this.orderList.goodsList ||[] //    res.data.data.order.goodsList
        // this.listData = this.orderList.couponList ||[] //    res.data.data.order.couponList
      });
    },
    getJson: function getJson(joinID) {
      var _this3 = this;
      //// 购物车 支付
      var data = {
        mode: 'cart',
        cart: 0,
        delivery: 0,
        couponId: 0,
        isUsePoints: 0,
        cartIds: joinID,
        way: 'get'
      };
      (0, _cart.checkoutOrder)(data).then(function (res) {
        _this3._get_oreder_datas_(res);
        // return;
        // console.log('购物车获取res:', res.data.data.order.goodsList)
        // this.dataList = res.data.data.order.goodsList
        // this.orderList = res.data.data.order
        // this.listData = res.data.data.order.couponList
      });
    },
    // 选择地址
    selectAddress: function selectAddress() {
      uni.navigateTo({
        url: '/page_address/address/address?mode=chose' ///  /pages/address/index/address'
      });
    },
    getOrder: function getOrder(id) {
      var _this4 = this;
      var data = {
        orderId: id
      };
      (0, _order.orderDetail)(data).then(function (res) {
        _this4._get_oreder_datas_(res);
        // return;
        // console.log('11111111',res)
        // this.dataList = res.data.data.order.goods
        // this.orderList = res.data.data.order
        // this.listData = res.data.data.order.couponList
      });
    },
    onSave: function onSave() {
      var _this5 = this;
      console.log("on-save:  this.joinID:   " + this.joinID + "   this.id: " + this.id + "    this.goodsID:  " + this.goodsID + "  address.id " + this.address.address_id);
      if (this.joinID) {
        //// 购物车 支付
        var data = {
          mode: "cart",
          delivery: 10,
          couponId: 0,
          isUsePoints: 0,
          cartIds: this.joinID,
          payType: 20,
          remark: this.leave
        };
        (0, _order.checkoutSubmit)(data).then(function (res) {
          if (!res || !res.data) return;
          if (res.data.status == 500) {
            console.log("...checkoutSubmit: error ");
            uni.showModal({
              content: res.data.message
            });
            return;
          }
          console.log("购物车-支付检查->>>  ", res);
          var data = {
            orderId: res.data.data.orderId,
            payType: res.data.data.payType
          };
          _this5.pay(data);
        });
      } else if (this.id) {
        var _data3 = {
          orderId: this.id,
          payType: 20
        };
        this.pay(_data3);
      } else if (this.goodsID) {
        ////商品 ID
        var _data4 = {
          couponId: 0,
          //// 优惠券 ID
          delivery: 10,
          //// 配送方式（10快递配送 20上门自提）
          goodsId: this.goodsID,
          goodsNum: 1,
          //、、购买数量
          goodsSkuId: 0,
          //、、	商品SKU唯一标识
          isUsePoints: 0,
          mode: "buyNow",
          payType: 20,
          remark: "",
          //、、买家留言
          address: {
            order_address_id: this.address.address_id
          },
          order_address_id: this.address.address_id,
          linkman: '55',
          phone: 'aa'
        };
        (0, _order.checkoutSubmit)(_data4).then(function (res) {
          if (!res || !res.data) return;
          console.log("checkoutSubmit:  ", res);
          if (res.data.status == 500) {
            console.log("checkoutSubmit: error ");
            uni.showModal({
              content: res.data.message
            });
            return;
          }
          var data = {
            orderId: res.data.data.orderId,
            payType: res.data.data.payType
          };
          _this5.pay(data);
        });
      }
    },
    pay: function pay(data) {
      console.log("<<pay>>---: ", data);
      (0, _order.orderPay)(data).then(function (res) {
        console.log("----pay---   res ");
        console.log(JSON.stringify(res));
        var payment = res.data.data.payment;
        if (!payment) {
          uni.showToast({
            ico: "exception",
            title: "支付信息有问题"
          });
          return;
        }
        var nonceStr = payment.nonceStr,
          paySign = payment.paySign,
          prepay_id = payment.prepay_id,
          timeStamp = payment.timeStamp;
        console.log("nonceStr: " + nonceStr);
        uni.requestPayment({
          provider: 'wxpay',
          timeStamp: timeStamp,
          nonceStr: nonceStr,
          package: 'prepay_id=' + prepay_id,
          signType: 'MD5',
          paySign: paySign,
          success: function success(res) {
            console.log('success:' + JSON.stringify(res));
          },
          fail: function fail(err) {
            console.log('fail:' + JSON.stringify(err));
          }
        });
      });
    },
    add: function add(e) {
      if (e === 'add') {
        this.value++;
      } else {
        if (this.value !== 1) {
          this.value--;
        }
      }
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ }),

/***/ 437:
/*!******************************************************************************************************************************************************!*\
  !*** D:/TWFX/WORKS/中国文保链数据库上链存证/传世通Admin_1/Admin_1/page_orders/submitOrder/submitOrder.vue?vue&type=style&index=0&id=52f48685&scoped=true&lang=css& ***!
  \******************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_style_index_0_id_52f48685_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./submitOrder.vue?vue&type=style&index=0&id=52f48685&scoped=true&lang=css& */ 438);
/* harmony import */ var _G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_style_index_0_id_52f48685_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_style_index_0_id_52f48685_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_style_index_0_id_52f48685_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_style_index_0_id_52f48685_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_G_sys_temp_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_submitOrder_vue_vue_type_style_index_0_id_52f48685_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 438:
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/TWFX/WORKS/中国文保链数据库上链存证/传世通Admin_1/Admin_1/page_orders/submitOrder/submitOrder.vue?vue&type=style&index=0&id=52f48685&scoped=true&lang=css& ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[431,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/page_orders/submitOrder/submitOrder.js.map