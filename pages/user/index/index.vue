<template>
	<view class="content">
		<Head :userInfo="userInfo" :isShow="isShow"/>
		<OrderGoods />
		<AuctionOrders/>
		<BottomBlock/>
		<view class="bo"/>
		
	</view>
</template>

<script>
	import Head from './components/Head'
	import OrderGoods from './components/OrderGoods'
	import AuctionOrders from './components/AuctionOrders'
	import BottomBlock from './components/BottomBlock'
	import {userInfo} from '../../../api/user.js'
	import {getToken} from '../../../utils/common.js'
	export default{
		components:{
			Head,
			OrderGoods,
			AuctionOrders,
			BottomBlock
		},
		data(){
			return{
				show:true,
				userInfo:{},
				isShow:false
			}
		},
		onLoad() {
			// this.getData()
			// this.getStorage()
		},
		onShow() {
			// this.userInfo = {"avatar":"http://116.198.230.56:8025/imgs/avt.jpg",
			// "nick_name":"天外飞仙","mobile":"18600007788","user_no":"82","coupon_num":"2","earnest_balance":"500","foot_num":"2"}
			this.isShow = true;
			this.serialize_user_info()//----  序列化 用户信息
			
			
			
			//return;
			this.getData()
			this.getStorage()
		},
		methods:{
			getStorage(){
				this.isShow = getToken()
				// try {
				// 	const value = uni.getStorageSync('token');
				// 	if (value) {
				// 		this.isShow = true
				// 	}else{
				// 		this.isShow = false
				// 	}
				// } catch (e) {
				// 	// error
				// }
			},
			getData(){
				userInfo().then(res=>{
					console.log( "get urserinfo.... ",res )
					if( !res || !res.data ) return;
					if( res.data.status >200 )
					{
						this.isShow = false;
						uni.showModal({
							content:res.data.message
						})
						return;
					}
					
					this.userInfo = res.data.data.userInfo
					
					console.log("User.index.getdata... " + JSON.stringify(res.data.data.userInfo))
				})
			},
			serialize_user_info()//----  序列化 用户信息
			{
				var uf =  this.userInfo
				if(!uf.coupon_num)//优惠券
				{
					uf.coupon_num = 0;
				}
				if(!uf.earnest_balance)//保证金
				{
					uf.earnest_balance = 0;
				}
				if(!uf.collect_num)//已收藏
				{
					uf.collect_num = 0;
				}
				if(!uf.foot_num)//足迹
				{
					uf.foot_num = 0;
				}
			},
			coupon(){
				uni.navigateTo({
					url:'/pages/coupon/index/coupon'
				})
			},
			footprint(){
				uni.navigateTo({
					url:'/pages/user/index/footprint'
				})
			},
			collect(){
				uni.navigateTo({
					url:'/pages/user/index/interest'
				})
			},
			Margin(){
				uni.navigateTo({
					url:'/pages/user/index/margin'
				})
			},
			transactionDetails(){
				uni.navigateTo({
					url:'/pages/user/index/transactionDetails'
				})
			},
			countryDetails(){
				uni.navigateTo({
					url:'/pages/user/index/countryDetails'
				})
			},
			withdrawalCash(){
				uni.navigateTo({
					url:'/pages/user/index/withdrawalCash'
				})
			},
			AddBankCard(){
				uni.navigateTo({
					url:'/pages/user/index/addBankCard'
				})
			},
		
			
		},
		onShareAppMessage(res) {
		    return {
		      title: '传世通',
		      path: '/pages/user/index/index' //后面是路径上要传递的参数
		    }
		  }
	}
</script>

<style scoped>
.content{
	margin: 0 33rpx;
}
.bo{
	height: 20vh;
}
</style>