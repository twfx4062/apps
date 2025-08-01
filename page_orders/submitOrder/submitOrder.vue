<template>
	<view>
		<view class="no_headCen" @click="selectAddress" v-if="!address.address_id">
			<view style="margin-left: 50rpx;font-size: 25rpx;">请选择地址</view>
			<image class="arrow" src="/static/index/right_arrow.png" />
		</view>
		<view class="bor_block">
			<!-- <image  style="width: 25rpx;height: 140rpx;margin-top: 20rpx;" src="/static/orders/20230621160706.png" mode=""></image> -->
			<!-- <view class="jsp">
				<view class="top_det_title">
					<image style="width: 64rpx;height: 64rpx;border-radius: 64rpx;" src="/static/index/R-C.jpg" mode=""></image>
					<view style="font-size: 25rpx;margin-right: 50rpx;">顺丰快递 133121321321321321</view>
					<view class="open" @click="detail">
						<view style="font-size: 20rpx;">详情信息</view>
						<image  style="width: 10rpx;height: 20rpx;margin-left: 15rpx;" src="/static/orders/20230621171505.png" mode=""></image>
					</view>
				</view> -->
				<view class="headCen" @click="selectAddress" v-if="address.address_id">
					<view style="margin-left: 30rpx;">
						<view class="headCen_1">
							<view class="moren">默认</view>
							<view class="headCen_2">{{address.region.province}}{{address.region.city}}{{address.region.region}}
							</view>
						</view>
						<view class="residential">{{address.detail}}</view>
						<view class="phone">{{address.name}} {{address.phone}}</view>
					</view>
					<!-- <image class="arrow" src="/static/index/right_arrow.png" mode="">
					</image> -->
				</view>
			<!-- </view> -->
		</view>
		<!-- <image style="width: 100%;height: 6rpx;position: absolute;bottom: 10rpx;" src="/static/orders/20230621162241.png" mode=""></image> -->
		
		<view class="pg-card sunmit_block">
			<!-- <view class="special">中国特产泉州管</view> -->
			<view class="Specialty_areas" v-for="(item,index) in dataList" :key="index">

				<image class="Specialty_areas_img" :src="item.goods_image" mode=""></image>
				<view class="Specialty_right">
					<view>
						<view style="font-size: 23rpx;font-weight: 600;">{{item.goods_name}}</view>
						<view style="font-size: 20rpx;color: #7A7A7A;height: 10rpx;"></view>
						
						<view style="font-weight: 600;color: #ED1A07;">¥{{item.goods_price_max}} </view>
						<view style="font-size: 20rpx;color: #7A7A7A;height: 10rpx;"></view>
						<view class="guarantee">破损包赔</view>
					</view>
					<view class="jieshao">
						<!-- <view class="add" @click="add('reduce')">-</view>
						<view class="count">
							{{value}}
						</view>
						<view class="add" @click="add('add')">+</view> -->
					</view>
				</view>
			</view>
			<view class="Delivery">
				<view class="left" style="font-size: 30rpx;">配送</view>
				<view class="right Delivery_right">
					<view>{{orderList.delivery_text.name}}</view>
					<view>{{orderList.delivery_text.msg}}</view>
				</view>
			</view>
			<view class="Message flex_1">
				<view class="left">留言</view>
				<view class="right" >
					<view class="txt uni-textarea" style="">
						<textarea :maxlength="140" placeholder-style="font-size: 23rpx" placeholder="建议留言前先与商家沟通确认"  style="width: 100%;height: 100%;overflow: auto;"/>
					</view>
				</view>
			</view>
		</view>
		<view style="height: 30rpx;"></view>
		<view class="pg-card submit_bot">
			<view class="open_sp">
				<view style="font-size: 23rpx;">商品金额</view>
				<view class="open" style="font-size: 22rpx;">
					<view>￥</view>
					<view>{{orderList.orderTotalPrice}}</view>
				</view>
			</view>
			<view class="open_sp">
				<view style="font-size: 23rpx;">退还货免运费</view>
				<view class="open" style="font-size: 22rpx;">
					<view>￥</view>
					<view>{{orderList.tuihuanPrice}}</view>
				</view>
			</view>
			<view class="open_sp">
				<view style="font-size: 23rpx;">运费</view>
				<view class="open" style="font-size: 22rpx;">
					<view>￥</view>
					<view>{{orderList.expressPrice}}</view>
				</view>
			</view>
			<view class="open_sp">
				<view style="font-size: 23rpx;">立减</view>
				<view class="open" style="font-size: 22rpx;color: #EB1905;">
					<view>-￥</view>
					<view>{{orderList.reduceTotalPrice}}</view>
				</view>
			</view>
			<view class="open_sp" v-if="orderList.couponListCount">
				<view style="font-size: 23rpx;">优惠券</view>
				<view class="open" @click="open">
					<view class="yh" style="font-size: 21rpx;">{{orderList.couponListCount?orderList.couponListCount:'0'}}张可用</view>
					<image style="width: 15rpx;height: 15rpx;margin-left: 10rpx;" src="/static/orders/right.png" mode=""></image>
				</view>
			</view>
			<view class="x_line"></view>
			<view class="open_sp_but">
				<view style="font-size: 23rpx;"></view>
				<view class="open">
					<view style="font-size: 23rpx;font-weight: 600;">合计</view>
					<view class="open" style="font-size: 22rpx;color: #EB1905;">
						<view>￥</view>
						<view>{{orderList.pay_price}}</view>
					</view>
				</view>
			</view>
		</view>
		<view style="height: 160rpx;"></view>
		<view class="submit_bottom">
			<view style="margin-left: 31rpx;" class="submit_text">¥{{orderList.pay_price}}</view>
			<view style="margin-right: 31rpx;" class="submit" @click="onSave">提交订单</view>
		</view>
		<!-- 选择优惠券 -->
		<view  :class="{show:popupShow}">
			<u-popup zIndex="99999" :closeable="true" :show="show" round="20rpx" mode="bottom" @close="close"
				@open="open">
				<view class="auto_title">选择优惠券</view>
				<view class="overAuto" style="background-color: #F6F7F9;" >
					<view style="height: 35rpx;"></view>
					<view class="anonymous" v-for="(item,index) in listData" :key="index" @click="itemClick(index,item.info.couponId)">
						<view class="au_height_left">
							<view style="font-size: 38rpx;font-family: 600;color:#855630;">{{item.info.one}}</view>
							<view style="font-size: 17rpx;color: #A2916A;">{{item.info.three}}</view>
						</view>
						<view class="au_height_content">
							<view class="open">
								<view class="au_height_quan">{{item.info.coupon_type}}</view>
								<view style="font-size: 24rpx;margin-left: 5rpx;">{{item.info.two}}</view>
							</view>
							<view style="font-size: 22rpx;color: #A2916A;">{{item.info.three}}</view>
						</view>
						<view class="au_height_right">
							<view :class="index === indexID? 'au_height_yuan':'no_au_height_yuan'">
								<image style="width: 20rpx;height: 14rpx;" src="/static/orders/gou.png" mode=""></image>
							</view>
						</view>
					</view>
				</view>
		
			</u-popup>
		</view>
	</view>
</template>

<script>
	import {
		orderPay,
		cashierOrderInfo,
		orderDetail,
		checkoutSubmit
	} from '../../api/order.js'
	import {
		cartList,
		checkoutOrder
	} from '../../api/cart.js'
	import {
		defaultId,
		addressDetail
	} from '../../api/address.js'
	export default {
		data() {
			return {
				cartIds: '',
				id: '',
				joinID: '',
				value: 1,
				leave: '',
				address: {},
				dataList: [],
				orderList: {delivery_text:{name:"name",msg:"msg"}},
				show:false,
				listData:[],
				popupShow:false,//优惠券
				indexID:0
			}
		},
		onLoad(option) {
			console.log('option:', option)
			this.id = option.id
			this.goodsID = option.goodsID
			this.joinID = option.joinID
			// 订单进来的
			if (option.id) {
				this.getOrder(option.id)
				// 购物车进来的
			} else if (option.joinID) {
				this.getJson(option.joinID)
			} else if (option.goodsID) {
				this.getGoodsDetail(option.goodsID)
			}
		},
		onShow() {
			var that = this;
			
			uni.getStorage({
				key: 'temp_address',
				success: function (res) {
					//console.log("temp_address:  ",res.data);
					if( res && res.data)
					{
						
						let data = {addressId:res.data}
						// console.log("temp_address---- id....:  " + res.data);
						addressDetail(data).then(res=>{
							console.log(">>>>temp_address:  ",res);
							that.address = res.data.data.detail||{}
							console.log(">>>>address:  ", that.address);
						})
						
						////取消临时地址。。。
						// uni.setStorage({
						// 	key:'temp_address',
						// 	data:''
						// })
							
					}else
					{
						defaultId().then(res => {
							that.address = res.data.data.detail||{}
						})
					}
				},fail() {
					defaultId().then(res => {
						that.address = res.data.data.detail||{}
					})
				}
			});
			
			
		},
		methods: {
			_get_oreder_datas_(res)
			{
				this.orderList = res.data.data.order||{delivery_text:{name:"name",msg:"msg"}}
				this.dataList =  this.orderList.goodsList ||[] //    res.data.data.order.goodsList
				this.listData = this.orderList.couponList ||[] //    res.data.data.order.couponList
			},
			// 点击优惠券
			itemClick(index,id){
				console.log('id:',id)
				this.indexID = index
				if(this.id){
					console.log('11111111:')
					let data = {
						orderId: this.id,
						couponId:id
					}
					orderDetail(data).then(res => {
					this._get_oreder_datas_(res);
						this.close()
						// return;
						// console.log('11111111',res)
						// this.dataList = res.data.data.order.goods
						// this.orderList = res.data.data.order
						// this.listData = res.data.data.order.couponList
						// this.close()
					})
				}else if(this.goodsID){
					console.log('立即购买:')
					let data = {
						mode: "buyNow",
						delivery: 0,
						couponId: id,
						isUsePoints: 0,
						goodsId: this.goodsID,
						goodsNum: 1,
						goodsSkuId: 0,
						way: "get",
						payType: 20,
					}
					checkoutOrder(data).then(res => {
					this._get_oreder_datas_(res);
						this.close()
					// return;
					// 	console.log('立即购买:', res.data.data.order.goodsList)
					// 	this.dataList = res.data.data.order.goodsList
					// 	this.orderList = res.data.data.order
					// 	this.listData = res.data.data.order.couponList
					// 	this.close()
					})
					
				}else if(this.joinID){
					console.log('购物车获取res:')
					let data = {
						mode: 'cart',
						cart: 0,
						delivery: 0,
						couponId: id,
						isUsePoints: 0,
						cartIds: this.joinID,
						way: 'get',
					}
					checkoutOrder(data).then(res => {
					this._get_oreder_datas_(res);
						this.close()
					// return;
					// 	console.log('购物车获取res:', res.data.data.order.goodsList)
					// 	this.dataList = res.data.data.order.goodsList
					// 	this.orderList = res.data.data.order
					// 	this.listData = res.data.data.order.couponList
					// 	this.close()
					})
				}
				
			},
			close() {
				this.show = false
			},
			open() {
				this.show = true
			},
			detail(){
				uni.navigateTo({
					url:'/pages/orders/logistics/logistics'
				})
			},
			getGoodsDetail(goodsID) {
				let data = {
					mode: "buyNow",
					delivery: 0,
					couponId: 0,
					isUsePoints: 0,
					goodsId: goodsID,
					goodsNum: 1,
					goodsSkuId: 0,
					way: "get",
					payType: 20
				}
				checkoutOrder(data).then(res => {
					this._get_oreder_datas_(res);
					// return;
					// console.log('立即购买:', res.data.data.order.goodsList)
					// this.orderList = res.data.data.order||{}
					// this.dataList =  this.orderList.goodsList ||[] //    res.data.data.order.goodsList
					// this.listData = this.orderList.couponList ||[] //    res.data.data.order.couponList
				})
			},
			getJson(joinID) {//// 购物车 支付
				let data = {
					mode: 'cart',
					cart: 0,
					delivery: 0,
					couponId: 0,
					isUsePoints: 0,
					cartIds: joinID,
					way: 'get'
				}
				checkoutOrder(data).then(res => {
					this._get_oreder_datas_(res);
					// return;
					// console.log('购物车获取res:', res.data.data.order.goodsList)
					// this.dataList = res.data.data.order.goodsList
					// this.orderList = res.data.data.order
					// this.listData = res.data.data.order.couponList
				})
			},
			// 选择地址
			selectAddress() {
				uni.navigateTo({
					url: '/page_address/address/address?mode=chose'  ///  /pages/address/index/address'
				})
			},
			getOrder(id) {
				let data = {
					orderId: id,
				}
				orderDetail(data).then(res => {
					this._get_oreder_datas_(res);
					// return;
					// console.log('11111111',res)
					// this.dataList = res.data.data.order.goods
					// this.orderList = res.data.data.order
					// this.listData = res.data.data.order.couponList
				})

			},
			onSave() {
				console.log( "on-save:  this.joinID:   " + this.joinID + "   this.id: " + this.id  + "    this.goodsID:  " + this.goodsID 
				+ "  address.id " +  this.address.address_id)
				if (this.joinID) {//// 购物车 支付
					let data = {
						mode: "cart",
						delivery: 10,
						couponId: 0,
						isUsePoints: 0,
						cartIds: this.joinID,
						payType: 20,
						remark: this.leave,
					}
					checkoutSubmit(data).then(res => {
						if( !res || !res.data ) return;
						if( res.data.status == 500 )
						{
							console.log( "...checkoutSubmit: error "   )
							uni.showModal({
								content:res.data.message
							})
							return;
						}
						console.log("购物车-支付检查->>>  " ,res )
						let data = {
							orderId: res.data.data.orderId,
							payType: res.data.data.payType
						}
						this.pay(data)
					})
				} else if (this.id) {
					let data = {
						orderId: this.id,
						payType: 20
					}
					this.pay(data)
				} else if (this.goodsID) {////商品 ID
					let data = {
						couponId: 0,//// 优惠券 ID
						delivery: 10,//// 配送方式（10快递配送 20上门自提）
						goodsId: this.goodsID,
						goodsNum: 1,//、、购买数量
						goodsSkuId: 0,//、、	商品SKU唯一标识
						isUsePoints: 0,
						mode: "buyNow",
						payType: 20,
						remark: "",//、、买家留言
						address:{
							order_address_id:this.address.address_id
						},
						order_address_id:this.address.address_id,
						linkman:'55',
						phone:'aa'
					}
					checkoutSubmit(data).then(res => {
						if( !res || !res.data ) return;
						console.log( "checkoutSubmit:  " ,res  )
						if( res.data.status == 500 )
						{
							console.log( "checkoutSubmit: error "   )
							uni.showModal({
								content:res.data.message
							})
							return;
						}
						let data = {
							orderId: res.data.data.orderId,
							payType: res.data.data.payType
						}
						this.pay(data)
					})
				}
			},
			pay(data) {
				
				console.log("<<pay>>---: " ,data )
				orderPay(data).then(res => {
					
					console.log("----pay---   res " )
					console.log( JSON.stringify(res) )
					var payment = res.data.data.payment
					if( !payment)
					{
						uni.showToast({
							ico:"exception",
							title:"支付信息有问题"
						})
						return;
					}
					let {
						nonceStr,
						paySign,
						prepay_id,
						timeStamp
					} = payment
					console.log("nonceStr: "  + nonceStr )
					
					uni.requestPayment({
						provider: 'wxpay',
						timeStamp: timeStamp,
						nonceStr: nonceStr,
						package: 'prepay_id=' + prepay_id,
						signType: 'MD5',
						paySign: paySign,
						success: res => {
							console.log('success:' + JSON.stringify(res));
						},
						fail: err => {
							console.log('fail:' + JSON.stringify(err));
						}
					});


				})
			},
			add(e) {
				if (e === 'add') {
					this.value++
				} else {
					if (this.value !== 1) {
						this.value--
					}
				}
			}
		}
	}
</script>

<style scoped>
	
	.popupShow {
		overflow: hidden;
		position: fixed;
	}

	.au_height_yuan{
		width: 36rpx;
		height: 36rpx;
		background: #53B3F7;
		border-radius: 50%;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
	}
	.no_au_height_yuan{
		width: 36rpx;
		height: 36rpx;
		background: #EFEFEF;
		border-radius: 50%;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
	}
	.au_height_quan{
		padding: 5rpx 10rpx;
		color: #ffffff;
		background: linear-gradient(-75deg, #A8753B 0%, #C98F52 100%);
		border-radius: 5rpx;
		font-size: 22rpx;
	}
	.au_height_left{
		width: 150rpx;
		height: 83rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
	}
	.au_height_content{
		width: 422rpx;
		height: 83rpx;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: space-between;
	}
	.au_height_right{
		width: 80rpx;
		height: 83rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}
	.anonymous {
		width: 670rpx;
		height: 163rpx;
		background: #ffffff;
		border-radius: 14rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		padding: 0 23rpx;
		margin-bottom: 14rpx;
	}
	
	
	.auto_title {
		width: 100%;
		height: 80rpx;
		margin-top: 20rpx;
		text-align: center;
		line-height: 80rpx;
		background-color: #ffffff;
		font-size: 33rpx;
		font-weight: 600;
	}
	
	.overAuto {
		width: 100%;
		height: 800rpx;
		overflow: auto;
		padding: 0 20rpx;
	}
	.x_line{
		margin-top: 60rpx;
		width: 706rpx;
		height: 1rpx;
		background: #F7F7F7;
	}
	.yh{
		width: 88rpx;
		height: 34rpx;
		background: linear-gradient(41deg, #FF4A26 0%, #FC3E2E 100%);
		box-shadow: 0rpx 0rpx 2rpx 0rpx rgba(168,28,0,0.69);
		border-radius: 8rpx;
		color: #ffffff;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
	}
	.open_sp{
		
		width: 680rpx;
		height: 60rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}
	.open_sp_but{
		
		width: 650rpx;
		height: 100rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}
	.bor_block{
		display: flex;
		flex-direction: row;
		/* justify-content: space-between; */
		background-color: #ffffff;
		padding: 0 15rpx;
		margin-bottom: 30rpx;
	}
	.jsp{
		width: 620rpx;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}
	.top_det_title{
		width: 100%;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		margin-left: 30rpx;
	}
	.open{
		display: flex;
		flex-direction: row;
		align-items: center;
	}
	.submit_bottom {
		width: 100%;
		height: 100rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		background-color: #fff;
		position: fixed;
		bottom: 0;
	}

	.submit {
		width: 200rpx;
		height: 70rpx;
		text-align: center;
		line-height: 70rpx;
		font-size: 28rpx;
		border-radius: 70rpx;
		background-color: #ED1A07;
		color: #fff;
	}

	.submit_text {
		font-size: 35rpx;
		font-weight: 600;
		color: #ED1A07;
	}

	.sunmit_block {
    box-sizing: border-box;
    margin-left: 2%;
    width: 96%;
    background-color: #fff;
    border-radius: 7px;
    padding: 24px;
	}
	.submit_bot{
    box-sizing: border-box;
    margin-left: 2%;
    width: 96%;
		/* height: 497rpx; */
		background-color: #fff;
		border-radius: 10rpx;
		padding: 33rpx;
	}
	.add {
		width: 25rpx;
		height: 25rpx;
		line-height: 25rpx;
		text-align: center;
	}

	.count {
		width: 50rpx;
		height: 30rpx;
		font-size: 25rpx;
		text-align: center;
		line-height: 30rpx;
		background-color: #F5F5F5;
	}

	.no_headCen {
		width: 100%;
		height: 100rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		background-color: #fff;
		margin-bottom: 30rpx;
	}

	.headCen {
		width: 100%;
		height: 191rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		background-color: #fff;
		/* margin-top: 45rpx; */
	}

	.moren {
		width: 40rpx;
		height: 23rpx;
		background-color: #ED1A07;
		font-size: 15rpx;
		border-radius: 4rpx;
		text-align: center;
		line-height: 23rpx;
		color: #fff;
	}

	.flex_1 {
		width: 100%;
		height: 60rpx;
		display: flex;
		flex-direction: row;
		align-items: flex-start;
		margin-top: 60rpx;
	}

	.headCen_1 {
		width: 100%;
		height: 20rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.headCen_2 {
		font-size: 21rpx;
		margin-left: 10rpx;
	}

	.residential {
		font-size: 35rpx;
		font-weight: 600;
		letter-spacing: 2rpx;
		margin-top: 20rpx;
	}

	.phone {
		font-size: 25rpx;
		margin-top: 18rpx;
	}

	.arrow {
		width: 20rpx;
		height: 25rpx;
		margin-right: 30rpx;
	}

	.special {
		margin-bottom: 30rpx;
		font-size: 30rpx;
	}

	.Specialty_areas {
		width: 100%;
		display: flex;
		flex-direction: row;
		margin-top: 15rpx;
	}

	.Specialty_areas_img {
		width: 156rpx;
		height: 156rpx;
		border-radius: 10rpx;
	}

	.Specialty_right {
		margin-left: 20rpx;
		width: 500rpx;
		height: 156rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.guarantee {
		width: 80rpx;
		height: 20rpx;
		font-size: 15rpx;
		border: 1rpx solid #ED1A07;
		text-align: center;
		color: #ED1A07;
	}

	.jieshao {
		width: 120rpx;
		height: 50rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.Delivery {
		width: 100%;
		height: 125rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}
	.Delivery>.left
	{
		display: inline-block;
		    width: 3em;
	}
	.Delivery>.right
	{
    width: calc(100% - 3em);
	}

	.Delivery_right {
font-size: 18px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    width: calc(100% - 3em);

	}
	.Message
	{
		
	}
	.Message>.left
	{
		display: inline-block;
		    width: 3em;
			
			
				font-size: 30rpx;
				margin-top: 10rpx;
	}
	.Message>.right
	{
    width: calc(100% - 3em);
	}
	.Message>.right>.txt{
width: 100%;
    height: 4em;
    border: 1px solid #eee;
    padding: 0.5em;
    box-sizing: border-box;
	overflow: auto;
	}
	.message {
	}
</style>