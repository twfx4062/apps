<template>
	<view>
		<view style="height: 68rpx;"></view>
		<view class="open" style="margin-left: 40rpx;">
			<view style="font-size: 42rpx;font-weight: 600;">欢迎使用</view>
			<view style="font-size: 42rpx;margin-left: 50rpx;font-weight: 600;">传世通宵程序</view>
		</view>
		<view style="height:45rpx"></view>
		<view class="open" style="margin-left: 40rpx;">
			<view style="font-size: 32rpx;color:#999999;">立即登录,</view>
			<view style="font-size: 32rpx;margin-left: 50rpx;color:#999999;">享受优质服务</view>
		</view>
		<view class="content_block">
			<image style="width: 123rpx;height: 123rpx;" src="/static/index/icon.png" mode=""></image>
		</view>
		<view class="content">
			<button v-if="!isShow" class="but" open-type="getlogin" @click="getlogin">微信授权登录</button>
			<button v-if="isShow" class="but" open-type="getPhoneNumber" @getphonenumber="getUserPhone">授权微信手机登录</button>
		</view>
		
		<!-- <view class="open_detail"> -->
			<!-- <view style="margin-top: 25rpx;">
				<u-radio  name="true" size="20rpx" @change="radioChange"></u-radio>
			</view> -->
			   
			<!-- <view style="font-size: 22rpx;color: #333333;margin-top: 20rpx;">我已阅读并同意，并授权传世通宵程序手机号</view> -->
		<!-- </view> -->
	</view>
</template>

<script>
	import {
		loginMpWxMobile,
		loginMpWx,
		login
	} from '../../api/login.js'
	export default {
		data() {
			return {
				code: '',
				isShow:false
			}
		},
		onLoad() {
			this.getCode()
		},
		methods: {
			radioChange(e){
				console.log(e)
			},
			getlogin() {
				uni.showLoading({
				    	title:"加载中..."
					})
				let data = {
					form: {
						partyData: {
							code: this.code,
							oauth: "MP-WEIXIN",
							userInfo: {
								nickName: "微信用户",
								gender: 0,
								language: "",
								city: "",
								province: "",
								country: "",
								avatarUrl: "https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132",
								is_demote: true
							}
						}
					}
				}

				loginMpWx(data).then(res => {
					setTimeout(()=>{
						uni.hideLoading()
					},1500)
					
					if(res.data.status === 500){
						this.isShow = true
						this.getCode()
					}else{
						this.setStro(res.data.data.token)
					}
				})
			},
			getCode() {
				//https://uniapp.dcloud.net.cn/api/plugins/login.html
				////https://uniapp.dcloud.net.cn/tutorial/app-oauth-weixin.html#%E4%BD%BF%E7%94%A8%E5%BE%AE%E4%BF%A1%E7%99%BB%E5%BD%95
				console.log("uni.login--------")
				uni.login({
					provider: 'weixin',
					success: login => {
						this.code = login.code
						console.log("uni.login  ok--------",login)
						console.log("uni.login  errorMsg--------",login.errMsg)
						
						 // 获取用户信息
						    uni.getUserInfo({
						      provider: 'weixin',
						      success: function (infoRes) {
						        console.log('用户昵称为：' + infoRes.userInfo.nickName);
						      }
						    });
					}
				})
			},
			//获取用户手机号
			getUserPhone(e) {
				// 手机号加密数据
				if (e.detail.errMsg == 'getPhoneNumber:ok') {
					let data = {
						form: {
							code: this.code,
							encryptedData: e.detail.encryptedData,
							iv: e.detail.iv,
							isParty: true,
							partyData: {
								oauth: "MP-WEIXIN",
								code: this.code,
								userInfo: {
									nickName: "微信用户",
									gender: 0,
									language: "",
									city: "",
									province: "",
									country: "",
									avatarUrl: "https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132",
									is_demote: true
								},
							},
						},
					}
					loginMpWxMobile(data).then(res => {
						if(res.data.status === 200){
							this.setStro(res.data.data.token)
						}
						
					})
					// console.log('data:',data)
				} else {
					this.$operate.toast({
						title: '授权失败无法登录！'
					})
				}
			},
			setStro(token){
				uni.setStorage({
				    key: 'token',   
				    data: token, 
				    success:res => {
				        console.log(res);
				    }
				});
				uni.showToast({
					title: '登录成功',
					duration: 2000
				})
				setTimeout(()=>{
					uni.navigateBack({
						delta:1
					})
				},1500)
			}
		}
	}
</script>

<style scoped>
	.content_block{
		width: 100%;
		height: 500rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
	}
	.open{
		display: flex;
		flex-direction: row;
		align-items: center;
		
	}
	.open_detail{
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
	}
	page {
		background-color: #FFFFFF;
	}
	.but{
		width: 660rpx;
		height: 95rpx;
		align-items: center;
		line-height: 95rpx;
		font-size: 34rpx;
		background-color: #0EBA0E;
		color: #FFFFFF;
	}
	.content {
		width: 100%;
		height: 200rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		
	}
</style>