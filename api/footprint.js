// 足迹
import http from '../utils/request.js'
// 我的足迹
export function footList(data) {
	return http({
		url: '/foot/list',
		method: 'POST',
		data: data
	});
};