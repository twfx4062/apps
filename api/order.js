// 订单
import http from '../utils/request.js'
// 我的订单列表
export function orderList(data) {
	return http({
		url: '/order/list',
		method: 'POST',
		data: data
	});
};

//订单详情 
export function orderDetail(data) {
	return http({
		url: '/order/detail',
		method: 'POST',
		data: data
	});
};

//订单物流跟踪信息
export function orderExpress(data) {
	return http({
		url: '/order/express',
		method: 'POST',
		data: data
	});
};

//取消订单
export function orderCancel(data) {
	return http({
		url: '/order/cancel',
		method: 'POST',
		data: data
	});
};

//待处理的订单数量
export function orderTodoCounts(data) {
	return http({
		url: '/order/todoCounts',
		method: 'POST',
		data: data
	});
};

// 订单结算

//订单结算信息 (购物车)
export function checkoutOrder(data) {
	return http({
		url: '/checkout/order',
		method: 'POST',
		data: data
	});
};

//获取支付订单的信息
export function cashierOrderInfo(data) {
	return http({
		url: '/cashier/orderInfo',
		method: 'POST',
		data: data
	});
};

//订单结算信息 (立即购买)
// export function settlementOrder(data) {
// 	return http({
// 		url: '/checkout/order',
// 		method: 'POST',
// 		data: data
// 	});
// };

//确认订单支付事件
export function cashierOrderPay(data) {
	return http({
		url: '/cashier/orderPay',
		method: 'POST',
		data: data
	});
};

//订单交易状态查询
export function cashierTradeQuery(data) {
	return http({
		url: '/cashier/tradeQuery',
		method: 'POST',
		data: data
	});
};

//更新订单地址
export function orderUpdateAddress(data) {
	return http({
		url: '/order/updateAddress',
		method: 'POST',
		data: data
	});
};


//订单去支付（获取支付信息）
export function orderPay(data) {
	return http({
		url: '/order/pay',
		method: 'POST',
		data: data
	});
};


//订单结算.订单提交下单    购物车跳转过来生成订单  https://www.商城域名.com/index.php?s=/api/checkout/submit
export function checkoutSubmit (data) {
	return http({
		url: '/checkout/submit',
		method: 'POST',
		data: data
	});
};

// 确认收货
export function orderReceipt (data) {
	return http({
		url: '/order/receipt',
		method: 'POST',
		data: data
	});
};






