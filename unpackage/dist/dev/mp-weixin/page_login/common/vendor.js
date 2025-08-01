(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["page_login/common/vendor"],{

/***/ 377:
/*!******************************************************************!*\
  !*** D:/TWFX/WORKS/中国文保链数据库上链存证/传世通Admin_1/Admin_1/api/login.js ***!
  \******************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.login = login;
exports.loginMpWx = loginMpWx;
exports.loginMpWxMobile = loginMpWxMobile;
exports.sendSmsCaptcha = sendSmsCaptcha;
exports.wxlogin = wxlogin;
var _request = _interopRequireDefault(__webpack_require__(/*! ../utils/request.js */ 168));
// 用户登录

// 短信验证码
function sendSmsCaptcha(data) {
  return (0, _request.default)({
    url: '/captcha/sendSmsCaptcha',
    method: 'POST',
    data: data
  });
}
;
function wxlogin(argo) {
  ////https://uniapp.dcloud.net.cn/tutorial/app-oauth-weixin.html#%E4%BD%BF%E7%94%A8%E5%BE%AE%E4%BF%A1%E7%99%BB%E5%BD%95
  uni.login({
    "provider": "weixin",
    "onlyAuthorize": true,
    // 微信登录仅请求授权认证
    success: function success(event) {
      var code = event.code;
      //客户端成功获取授权临时票据（code）,向业务服务器发起登录请求。
      uni.request({
        url: 'https://www.example.com/loginByWeixin',
        //仅为示例，并非真实接口地址。
        data: {
          code: event.code
        },
        success: function success(res) {
          //获得token完成登录
          uni.setStorageSync('token', res.token);
          argo.success({
            code: event.code,
            token: res.token
          });
        }
      });
    },
    fail: function fail(err) {
      // 登录授权失败
      // err.code是错误码
    }
  });
}

// 用户登录接口
function login(data) {
  return (0, _request.default)({
    url: '/passport/login',
    method: 'POST',
    data: data
  });
}
;
// 微信小程序手机授权
function loginMpWxMobile(data) {
  return (0, _request.default)({
    url: '/passport/loginMpWxMobile',
    method: 'POST',
    data: data
  });
}
;
//微信小程序快捷登录
function loginMpWx(data) {
  return (0, _request.default)({
    url: '/passport/loginMpWx',
    method: 'POST',
    data: data
  });
}
;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ })

}]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/page_login/common/vendor.js.map