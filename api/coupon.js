// 优惠券
import http from '../utils/request.js'
// 优惠券列表
export function myCouponList(data) {
	return http({
		url: '/myCoupon/list',
		method: 'POST',
		data: data
	});
};

// 领取优惠券
export function myCouponReceive(data) {
	return http({
		url: '/myCoupon/receive',
		method: 'POST',
		data: data
	});
};

// 优惠券列表（领券中心）
export function couponList(data) {
	return http({
		url: '/coupon/list',
		method: 'POST',
		data: data
	});
};