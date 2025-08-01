// 首页
import http from '../utils/request.js'
export function getDoods(data) {
	return http({
		url: '/index/index',
		method: 'POST',
		data: data
	});
};
