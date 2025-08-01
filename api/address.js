// 用户
import http from '../utils/request.js'
// 设置默认地址
export function setDefault(data) {
	return http({
		url: '/address/setDefault',
		method: 'POST',
		data: data
	});
};

// 编辑收货地址
export function editAddress(data) {
	return http({
		url: '/address/edit',
		method: 'POST',
		data: data
	});
};

// 获取默认的收货地址
export function defaultId(data) {
	return http({
		url: '/address/defaultId',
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

// 删除收货地址
export function removeAddress(data) {
	return http({
		url: '/address/remove',
		method: 'POST',
		data: data
	});
};

// 添加收货地址
export function addAddress(data) {
	return http({
		url: '/address/add',
		method: 'POST',
		data: data
	});
};

// 获取地区
export function regionAll(data) {
	return http({
		url: '/region/all',
		method: 'POST',
		data: data
	});
};

// 获取地区tree
export function regionTree(data) {
	return http({
		url: '/region/tree2format',
		method: 'POST',
		data: data
	});
};

// 获取地址详情
export function addressDetail(data) {
	return http({
		url: '/address/detail',
		method: 'POST',
		data: data
	});
};


