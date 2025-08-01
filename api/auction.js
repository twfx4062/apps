// 竞拍
import http from '../utils/request.js'
// 发起竞价
export function goodsAuction(data) {
	return http({
		url: '/goods/auction',
		method: 'POST',
		data: data
	});
};
// 竞价列表
export function auctionList(data) {
	return http({
		url: '/goods/list',
		method: 'POST',
		data: data
	});
};

// 竞拍分类
export function categoryList(data) {
	return http({
		url: '/category/list',
		method: 'POST',
		data: data
	});
};

//商品详情
export function categorydetail(data) {
	return http({
		url: '/goods/detail',
		method: 'POST',
		data: data
	});
};

// 获取相似商品信息
export function similarAuctionList(data) {
	return http({
		url: '/goods/list',
		method: 'POST',
		data: data
	});
};

// 出价列表
export function offerList(data) {
	return http({
		url: '/auction/list',
		method: 'POST',
		data: data
	});
}

// 发起竞价
export function InitiateBidding(data) {
	return http({
		url: '/auction/add',
		method: 'POST',
		data: data
	});
}


// 参拍中
export function auctionProcessList(data) {
	return http({
		url: '/auction/processList',
		method: 'POST',
		data: data
	});
}


//出价加减计算
export function auctionCalc(data) {
	return http({
		url: '/auction/calc',
		method: 'POST',
		data: data
	});
}