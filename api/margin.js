// 保证金
import http from '../utils/request.js'
// 保证金充值记录列表
export function earnestList(data) {
	return http({
		url: '/recharge.order/earnestList',
		method: 'POST',
		data: data
	});
};

// 保证金充值记录列表
export function submit(data) {
	return http({
		url: '/recharge/submit',
		method: 'POST',
		data: data
	});
};