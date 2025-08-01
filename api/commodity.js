// 商品
import http from '../utils/request.js'
// 商品分类列表
export function categoryList(data) {
	return http({
		url: '/category/list',
		method: 'POST',
		data: data
	});
};
// 商品列表
export function goodsList(data) {
	return http({
		url: '/goods/list',
		method: 'POST',
		data: data
	});
};


// 商品详情
export function goodsDetail(data) {
	return http({
		url: '/goods/detail',
		method: 'POST',
		data: data
	});
};

// 收藏
export function goodsCollect(data) {
	return http({
		url: '/goods/collect',
		method: 'POST',
		data: data
	});
};

// 收藏列表
export function collectList(data) {
	return http({
		url: '/collect/list',
		method: 'POST',
		data: data
	});
};

// 清空足迹
export function footDel(data) {
	return http({
		url: '/foot/del',
		method: 'POST',
		data: data
	});
};


// 加入购物车
export function cartAdd(data) {
	return http({
		url: '/cart/add',
		method: 'POST',
		data: data
	});
};


// 近期热拍
export function goodsIndexHotAuctionlist(data) {
	return http({
		url: '/goods/indexHotAuctionlist',
		method: 'POST',
		data: data
	});
};


// 分类
export function categoryCatlist(data) {
	return http({
		url: '/category/catlist',
		method: 'POST',
		data: data
	});
};
