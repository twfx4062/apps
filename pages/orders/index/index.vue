<template>
	<view>
		<u-checkbox-group v-model="checkboxValue" placement="column" @change="checkboxChange">
			<view class="sh_content" v-for="(item,index) in list" :key="index">

				<view class="sh_buttom">

					<u-checkbox shape="circle" activeColor="red" :name="item.goods_id" :checked="item.checked"
						@change="valChange(index)" />


					<view class="sh_bt_right">
						<view style="width: 200rpx;height: 200rpx;">
							<image style="width: 199rpx;height: 199rpx;border-radius: 10rpx;"
								:src="item.goods.goods_image" @click="returnToDetails(item.goods_id)">
							</image>
						</view>
						<view class="rifht_ri">

							<u--text :lines="2" size="23rpx" :text="item.goods.goods_name"></u--text>

							<view class="open_between">
								<view class="en_left">
									<view class="open">
										<view style="font-size: 18rpx;color: #F02810;">￥</view>
										<view style="font-size: 22rpx;color: #F02810;">{{item.goods.goods_price_min}}
										</view>
									</view>
									<!-- <view class="open">
										<view style="font-size: 22rpx;color: #F02810;">预估到手价</view>
										<view style="font-size: 22rpx;color: #F02810;">￥</view>
										<view style="font-size: 22rpx;color: #F02810;">2300</view>
									</view> -->
								</view>
								<!-- <view>
									<u-number-box buttonSize="10rpx" v-model="item.goodsNum" @change="valChange"></u-number-box>
								</view> -->
								<view class="open">
									<view :class="item.goodsNum===0?'no_sub':'sub'" @click="count(index,'reduce',item)">
										-
									</view>
									<view class="sh_block">{{item.goods_num}}</view>
									<view class="sub" @click="count(index,'add',item)">+</view>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</u-checkbox-group>
		<u-empty
				v-if="list.length === 0"
		        mode="car"
		        icon="http://cdn.uviewui.com/uview/empty/car.png"
		>
		</u-empty>
		<view style="height: 135rpx;"></view>
		<view class="sh_but">
			<view>
				<u-checkbox-group>
					<u-checkbox label='全选' activeColor="red" shape="circle" labelSize="24rpx" :checked="isAllChecked"
						@change="allChoose" />

				</u-checkbox-group>

			</view>
			<view class="open">
				<view style="font-size: 29rpx;">总计 :</view>
				<view style="font-size: 32rpx;font-weight: 600;margin-left: 10rpx;">{{sumPrice}}</view>
			</view>

			<view class="onsave" @click="onSave">立即结算({{SettlementLength}})</view>
		</view>
	</view>

</template>

<script>
	import {
		cartList,
		checkoutOrder,
		totalPrice,
		cartUpdate
	} from '../../../api/cart.js'
	export default {
		data() {
			return {
				SettlementLength: 0,
				isAllChecked: false,
				value: 1,
				checkboxValue: [],
				list: [],
				sumPrice:0
			}
		},
		onLoad() {
			
		},
		onShow() {
			this.getData()
			this.isAllChecked = false
			this.SettlementLength = 0
		},
		methods: {
			setPrice() {
				let d = this.list.filter(item => {
					return item.checked
				}).map(item => {
					return item.id
				})
				let data = {
					cartIds: d.join()
				}
				totalPrice(data).then(res => {
					this.sumPrice = res.data.data.orderPrice
				})
			},

			returnToDetails(id) {
				uni.navigateTo({
					url: '/pages/shoppingMall/index/details?id=' + id
				})
			},
			getData() {
				uni.showLoading({
					title: "加载中...",
				});
				cartList().then(res => {

					let data = res.data.data.list
					this.list = data.map(item => {
						return {
							...item,
							checked: false
						}
					})
					uni.hideLoading();
				})
			},
			// 提交结算
			onSave() {
				let d = this.list.filter(item => {
					return item.checked
				}).map(item => {
					return item.id
				})
				if(this.SettlementLength){
					uni.navigateTo({
						url: '/page_orders/submitOrder/submitOrder?joinID=' + d
					})
				}
				
			},

			// 加减
			count(index, type, item) {
				if (type === 'reduce') {
					if (this.list[index].goods_num >1) {
						this.list[index].goods_num--
					}
				} else {
					this.list[index].goods_num++
				}
				let data = {
					goodsId: item.goods_id,
					goodsSkuId: item.goods.skuInfo.goods_sku_id,
					goodsNum: this.list[index].goods_num
				}
				cartUpdate(data).then(res => {
					this.setPrice()
				})
			},
			// 单选
			checkboxChange(n) {
				this.checkboxValue = n
				// 获取数组长度
				let len = this.list.length
				// 获取选中数组
				let existData = this.list.filter(item => {
					return item.checked
				})
				if (existData.length === len) {
					this.isAllChecked = true
				} else {
					// 如果数量不相等，全选为false
					this.isAllChecked = false
				}
				this.setPrice()

			},
			// 单选修改选项的checked值
			valChange(e) {
				// e下标，修改对应下标checked值
				this.list[e].checked = !this.list[e].checked
				this.SettlementLength = this.list.filter(item => {
					return item.checked
				}).length

			},
			// 全选
			allChoose() {
				
				this.isAllChecked = !this.isAllChecked
				this.list.map(item => item.checked = this.isAllChecked)
				let arr = this.list.filter(item => {
					return item.checked
				})
				this.SettlementLength = arr.length
				this.setPrice()
			},

			// 提交筛选存在的数据
			getCommonFields(arr1, arr2) {
				let resule = []
				for (let i = 0; i < arr1.length; i++) {
					for (let j = 0; j < arr2.length; j++) {
						if (arr1[i].goodsId === arr2[j]) {
							resule.push(arr1[i])
							break
						}
					}
				}
				return resule
			},
		}
	}
</script>

<style scoped>
	.onsave {
		width: 209rpx;
		height: 76rpx;
		line-height: 76rpx;
		text-align: center;
		background-color: #F1170C;
		color: #ffffff;
		font-size: 29rpx;
		border-radius: 76rpx;
		margin-right: 50rpx;
	}

	.sh_but {
		width: 100%;
		height: 135rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		padding: 0 30rpx;
		justify-content: space-between;
		position: fixed;
		bottom: 0;
		background-color: #ffffff;
	}


	.sh_text {
		width: 200px;
		word-break: break-all;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		/* 这里是超出几行省略 */
		overflow: hidden;
		font-size: 23rpx;

	}

	.en_left {
		width: 254rpx;
		height: 70rpx;
		display: flex;
		/* flex-direction: column; */
		flex-direction: row;
		align-items: center;
		/* justify-content: center; */
		/* justify-content: space-between; */
	}

	.sub {
		width: 35rpx;
		height: 35rpx;
		line-height: 30rpx;
		text-align: center;
		font-weight: 600;
	}

	.no_sub {
		width: 35rpx;
		height: 35rpx;
		line-height: 30rpx;
		text-align: center;
		font-weight: 600;
		color: #F1F1F1;
	}

	.sh_block {
		width: 72rpx;
		height: 35rpx;
		background: #F2F2F2;
		border-radius: 2rpx;
		font-size: 22rpx;
		line-height: 35rpx;
		text-align: center;
	}

	.open_between {
		width: 100%;
		height: 80rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		margin-top: 39rpx;
	}

	.rifht_ri {
		margin-top: 10rpx;
		margin-left: 23rpx;
		width: 380rpx;
		height: 213rpx;
	}

	.sh_bt_right {
		width: 318rpx;
		height: 213rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		margin-left: 30rpx;
		/* justify-content: space-between; */
	}

	.sh_buttom {
		width: 100%;
		height: 213rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		/* justify-content: space-between; */
		padding: 0 30rpx;

	}

	.open {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.sh_top {
		width: 100%;
		height: 100rpx;
		display: flex;
		flex-direction: row;
		padding: 0 30rpx;
		align-items: center;
	}

	.sh_content {
		height: 300rpx;
		width: 100%;
		display: flex;
		flex-direction: row;
		background-color: #ffffff;
		align-items: center;
		margin-top: 20rpx;
	}
</style>