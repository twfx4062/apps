<template>
	<view class="order_content">
		<view class="order_zf">
			<view class="order_head">
				<image style="width: 33rpx;height: 33rpx;" src="/static/orders/time.png" mode=""></image>
				<view style="margin-left: 20rpx;">等待付款</view>
			</view>
			<view style="font-weight: 600;font-size: 26rpx;">需付款：¥3400.00</view>
			<view class="order_but">去支付</view>
		</view>
		<view class="order_address" style="font-size: 30rpx;">
			<view class="order_address_one" style="font-weight: 600;">
				<image style="width: 40rpx;height: 40rpx;" src="/static/orders/position.png" mode=""></image>
				<view>王小雪</view>
				<view>139*******5838</view>
			</view>
			<view class="order_address_one" style="font-size: 22rpx;margin-top: 10rpx;color: #6e6e6e;">
				<view>地址</view>
				<view>黑龙江省哈尔滨市南岸区中心大道169号</view>
			</view>
		</view>
		<!-- 订单商品 -->
		<view class="order_pordur">
			<view class="order_commodity">
				<image style="width: 140rpx;height: 140rpx;margin-left: 15rpx;" src="/static/index/R-C.jpg" mode=""></image>
				<view style="margin-left: 20rpx;">
					<view class="order_commodity_right">
						<view style="font-size: 23rpx;font-weight: 600;">爱上大声地</view>
						<view style="font-size: 23rpx;font-weight: 600;">¥2222.00</view>
					</view>
					<view class="order_commodity_right">
						<view style="font-size: 20rpx;color: #7A7A7A ;">高 5.6cm 直径 10.2cm</view>
						<view style="font-size: 20rpx;color: #7A7A7A ;">x1</view>
					</view>
					<view class="reason">支持7天无理由返货</view>
				</view>
			</view>
			<view class="baopei">
				<view style="display: flex;flex-direction: row;align-items: center;">
					<view class="order_baopei">破损包赔</view>
					<view style="font-size: 22rpx;color:#7a7a7a;margin-left: 20rpx;">支付后保护开始生效</view>
				</view>
				<view style="font-size: 25rpx;">未生效</view>
			</view>
			<view style="width: 96%;margin-left: 2%;">
				<u-line></u-line>
			</view>
			
			<view class="service">
				<image style="width: 30rpx;height:30rpx" src="/static/orders/kefu.png" mode=""></image>
				<view style="margin-left: 15rpx;">联系客服</view>
			</view>
		</view>
		<!-- 订单信息 -->
		<view class="order_freight">
			<view class="order_left">
				<view>订单编号:</view>
				<view style="margin-left: 20rpx;font-weight: 600;">1321321321321</view>
				<view style="margin-left: 20rpx;">复制</view>
			</view>
			<view class="order_left">
				<view>下单时间:</view>
				<view style="margin-left: 20rpx;font-weight: 600;">2023-03-31 11:06:30</view>
			</view>
			<view class="order_left">
				<view>支付方式:</view>
				<view style="margin-left: 20rpx;font-weight: 600;">在线支付</view>
			</view>
			<view class="order_right">
				<view>商品总额:</view>
				<view style="font-weight: 600;">¥6545.00</view>
			</view>
			<view class="order_right">
				<view>运费</view>
				<view style="font-weight: 600;">¥0.00</view>
			</view>
			<view class="order_right_one">
				<view>需付款:</view>
				<view style="margin-left: 10rpx;color: red;font-weight: 600;">¥34000.00</view>
			</view>
		</view>
		<view class="order_bottom">
			<view class="sdf" style="border: 1rpx solid #d4d4d4;background-color: #fff;">发票服务</view>
			<view class="sdf" style="border: 1rpx solid #d4d4d4;background-color: #fff;">取消订单</view>
			<view class="sdf" style="background-color: red;color: #fff;">去支付</view>
		</view>
	</view>
</template>

<script>
	export default{
		data(){
			return{}
		}
	}
</script>

<style scoped>
	.order_content{
		width: 716rpx;
		margin:  0 17rpx;
		
	}
	.order_zf{
		width: 100%;
		height: 243rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-evenly;
	}
	.order_but{
		width: 186rpx;
		height: 48rpx;
		background-color: #FA2F21;
		border-radius: 48rpx;
		text-align: center;
		line-height: 48rpx;
		font-size: 22rpx;
		color: #fff;
	}
	.order_address{
		width: 100%;
		height: 135rpx;
		display: flex;
		flex-direction: column;
		justify-content: center;
		background-color: #fff;
		border-radius: 5rpx;
	}
	.order_address_one{
		display: flex;
		flex-direction: row;
		align-items: center;
		margin-left: 20rpx;
	}
	.order_pordur{
		width: 100%;
		height: 341rpx;
		margin-top: 13rpx;
		background-color: #fff;
		border-radius: 5rpx;
	}
	.order_freight{
		width: 716rpx;
		height: 341rpx;
		margin-top: 13rpx;
		background-color: #fff;
		border-radius: 5rpx;
		padding: 20rpx 0;
	}
	.order_bottom{
		width: 100%;
		height: 100rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: flex-end;
		font-size: 20rpx;
	}
	.sdf{
		width: 131rpx;
		height: 52rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 52rpx;
		margin-left: 20rpx;
	}
	.order_left{
		width: 96%;
		height: 53rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		font-size: 21rpx;
		justify-content: flex-start;
		margin-left: 10rpx;
	}
	.order_right{
		width: 96%;
		height: 53rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		font-size: 21rpx;
		justify-content: space-between;
		margin-left: 10rpx;
	}
	.order_right_one{
		width: 96%;
		height: 53rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		font-size: 25rpx;
		justify-content: flex-end;
		margin-left: 10rpx;
	}
	.order_commodity{
		width: 100%;
		height: 174rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
	}
	.order_commodity_right{
		width: 530rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		margin-top: 15rpx;
	}
	.service{
		width: 100%;
		height: 60rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 22rpx;
	}
	.baopei{
		width: 96%;
		margin-left: 2%;
		height: 100rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}
	.reason{
		width: 140rpx;
		height: 20rpx;
		font-size: 15rpx;
		border: 1rpx solid #FA2F21;
		color: #FA2F21;
		text-align: center;
		margin-top: 15rpx;
	}
	.order_baopei{
		width: 80rpx;
		font-size: 15rpx;
		height: 20rpx;
		border: 1rpx solid #FA2F21;
		color: #FA2F21;
		text-align: center;
	}
	.order_head{
		height: 34rpx;
		display: flex;
		align-items: center;
	}
</style>

