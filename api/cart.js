// 购物车
import http from '../utils/request.js'
// 购物车列表
export function cartList(data) {
	return http({
		url: '/cart/list',
		method: 'POST',
		data: data
	});
};


// 购物车结算
export function checkoutOrder (data) {
	return http({
		url: '/checkout/order ',
		method: 'POST',
		data: data
	});
};


// 购物车计算
export function totalPrice (data) {
	return http({
		url: '/cart/totalPrice',
		method: 'POST',
		data: data
	});
};

// cart/update
// 购物车更新数量
export function cartUpdate (data) {
	return http({
		url: '/cart/update',
		method: 'POST',
		data: data
	});
};
