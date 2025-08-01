// 用户登录
import http from '../utils/request.js'
// 短信验证码
export function sendSmsCaptcha(data) {
	return http({
		url: '/captcha/sendSmsCaptcha',
		method: 'POST',
		data: data
	});
};

export function wxlogin( argo )
{////https://uniapp.dcloud.net.cn/tutorial/app-oauth-weixin.html#%E4%BD%BF%E7%94%A8%E5%BE%AE%E4%BF%A1%E7%99%BB%E5%BD%95
	uni.login({
		"provider": "weixin",
		"onlyAuthorize": true, // 微信登录仅请求授权认证
		success: function(event){
			const {code} = event
			//客户端成功获取授权临时票据（code）,向业务服务器发起登录请求。
			uni.request({
			    url: 'https://www.example.com/loginByWeixin', //仅为示例，并非真实接口地址。
			    data: {
			        code: event.code
			    },
			    success: (res) => {
			        //获得token完成登录
					uni.setStorageSync('token',res.token)
					
					argo.success({code:event.code,token:res.token});
			    }
			});
		},
		fail: function (err) {
	        // 登录授权失败
	        // err.code是错误码
	    }
	})
}


// 用户登录接口
export function login(data) {
	return http({
		url: '/passport/login',
		method: 'POST',
		data: data
	});
};
// 微信小程序手机授权
export function loginMpWxMobile(data) {
	return http({
		url: '/passport/loginMpWxMobile',
		method: 'POST',
		data: data
	});
};
//微信小程序快捷登录
 export function loginMpWx(data) {
 	return http({
 		url: '/passport/loginMpWx',
 		method: 'POST',
 		data: data
 	});
 };