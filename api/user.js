// 用户
import http from '../utils/request.js'
// 获取当前登录的用户详情
export function userInfo(data) {
	return http({
		url: '/user/infoPaimai',
		method: 'POST',
		data: data
	});
};
// 获取当前账户资产
export function userAssets(data) {
	return http({
		url: '/user/assets',
		method: 'POST',
		data: data
	});
};
// 提交绑定手机号
export function userBindMobile(data) {
	return http({
		url: '/user/bindMobile',
		method: 'POST',
		data: data
	});
};
// 积分明细列表 
export function userPointsList(data) {
	return http({
		url: '/points.log/list',
		method: 'POST',
		data: data
	});
};
// 修改昵称头像
export function updateUser(data) {
	return http({
		url: '/passport/updateUser',
		method: 'POST',
		data: data
	});
};
// 获取收货地址列表

export function addressList(data) {
	return http({
		url: '/address/list',
		method: 'POST',
		data: data
	});
};

//获取默认的收货地址
export function addressDefaultId(data) {
	return http({
		url: '/address/defaultId',
		method: 'POST',
		data: data
	});
};

// 添加收货地址
export function addressAdd(data) {
	return http({
		url: '/address/add',
		method: 'POST',
		data: data
	});
};

// 编辑收货地址 
export function addressEdit(data) {
	return http({
		url: '/address/edit',
		method: 'POST',
		data: data
	});
};

// 删除收货地址
export function addressRemove(data) {
	return http({
		url: '/address/remove',
		method: 'POST',
		data: data
	});
};

// 设置默认地址
export function addressSetDefault(data) {
	return http({
		url: '/address/setDefault',
		method: 'POST',
		data: data
	});
};

// 提交充值
export function rechargeSubmit(data) {
	return http({
		url: '/recharge/submit',
		method: 'POST',
		data: data
	});
};

// 我的足迹
export function footList(data) {
	return http({
		url: '/foot/list',
		method: 'POST',
		data: data
	});
};


// 保证金列表
export function earnestList(data) {
	return http({
		url: '/recharge.order/earnestList',
		method: 'POST',
		data: data
	});
};


// 我的收藏
export function collectList(data) {
	return http({
		url: '/collect/list',
		method: 'POST',
		data: data
	});
};



// 站内消息列表
export function msgList(data) {
	return http({
		url: '/msg/list',
		method: 'POST',
		data: data
	});
};

// 站内消息列表
export function serviceList(data) {
	return http({
		url: '/service/list',
		method: 'POST',
		data: data
	});
};

// 站内消息列表
export function auctionMyList(data) {
	return http({
		url: '/auction/myList',
		method: 'POST',
		data: data
	});
};


// // 个人中心信息
// export function userInfo(data) {
// 	return http({
// 		url: '/user/info',
// 		method: 'POST',
// 		data: data
// 	});
// };


