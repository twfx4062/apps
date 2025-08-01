<template>
	<view>
		<view class="product-window" :class="{'on':isShow}">
			<view class="iconfont icon-guanbi" @click="closeAttr"></view>
			 
			<form @submit="formSubmit">
				<view class="edit">
					<view class="avatar edit-box">
						<view class="left">
							<view class="head">头像</view>
							<view class="avatar-box" v-if="!mp_is_new" @click.stop='uploadpic'>
								<image :src="userInfo.avatar || defHead"></image>
							</view>
							<button v-else class="avatar-box" open-type="chooseAvatar" @chooseavatar="onChooseAvatar">
								<image :src="userInfo.avatar || defHead"></image>
							</button>
						</view>
					</view>
					<view class="nickname edit-box">
						<view class="left">
							<view class="head">昵称</view>
							<view class='input'><input type='nickname' placeholder-class="pl-sty"
									placeholder="请输入昵称" name='nickname' :maxlength="16"
									:value='userInfo.nickname'></input>
							</view>
						</view>
					</view>
					<!-- <view class="nickname edit-box" @getphonenumber="handelMpWeixinMobileLogin($event)">
						<view class="left">
							<view class="head">手机号码</view>
							<view class='input'><input type='mobile' placeholder-class="pl-sty"
									placeholder="授权手机号" name='mobile' :maxlength="16" :disabled="true"
									:value='userInfo.mobile'></input>
							</view>
							<button  class="btn-normal" open-type="getPhoneNumber" @getphonenumber="handelMpWeixinMobileLogin($event)">
								点击授权
							</button>
						</view>
						<!-- <view class="iconfont icon-xiangyou"></view>  
					</view> -->
					
				</view>

				<view class="bottom">
					<button class="save" formType="submit" :class="{'open': userInfo.avatar}">
						确认
					</button>
					
				</view>
			</form>
		</view>
		<canvas canvas-id="canvas" v-if="canvasStatus"
			:style="{width: canvasWidth + 'px', height: canvasHeight + 'px',position: 'absolute',left:'-100000px',top:'-100000px'}"></canvas>
		<view class="mask" @touchmove.prevent v-if="isShow" @click="closeAttr"></view>
	</view>
	</uni-popup>

</template>

<script>
	// import {
	// 	userEdit,
	// } from '@/api/user.js';
	export default {
		props: {
			isShow: {
				type: Number,
				value: 0
			}
		},
		data() {
			return {
				// defHead: require('@/static/images/def_avatar.png'),
				mp_is_new:false,
				userInfo: {
					avatar: 'https://manor.pingsuncloud.cn/uploads/wechat/touxiang.png',
					nickname: '',
					mobile:''
				},
				mpData: {
					site_logo: 'https://manor.pingsuncloud.cn/uploads/20231026/913c381908706281f7f33f86a480d12b.jpg',
					site_name: '节作&云庄'
				},
				canvasStatus: false,
			};
		},
		mounted() {
			const version = uni.getSystemInfoSync().SDKVersion;
			if(this.compareVersion(version, '2.21.2') >= 0){
				this.mp_is_new = true;
			}
		},
		methods: {
			async handelMpWeixinMobileLogin({ detail }) {
			     const app = this
								console.log(detail,'1111111111111111122');
								
								if(detail.errMsg == 'getPhoneNumber:ok') {
									this.code = detail.code
									let params = {
										code: detail.code,
									}
									this.$api.getMobile(params).then(res => { //调用封装的api
										console.log(res); //返回结果
										if(res.code == 1) {
											uni.setStorageSync('mobile', res.data);   //手机号码
											this.userInfo.mobile =  res.data
										 uni.showToast({
										 	title: '授权成功',
										 	duration: 1000,
										 })
										}  
									 
									}).catch((res) => {
									 
									})
									
								} else {
									uni.showToast({
										title: '您已拒绝',
										icon:"error",
										duration: 2000,
									})
								}
								uni.setStorageSync('codeZhi',detail.code);
								},
			/**
			 * 小程序比较版本信息
			 * @param v1 当前版本
			 * @param v2 进行比较的版本 
			 * @return boolen
			 * 
			 */
			compareVersion(v1, v2) {
				v1 = v1.split('.')
				v2 = v2.split('.')
				const len = Math.max(v1.length, v2.length)
			
				while (v1.length < len) {
					v1.push('0')
				}
				while (v2.length < len) {
					v2.push('0')
				}
			
				for (let i = 0; i < len; i++) {
					const num1 = parseInt(v1[i])
					const num2 = parseInt(v2[i])
			
					if (num1 > num2) {
						return 1
					} else if (num1 < num2) {
						return -1
					}
				}
				return 0
			},
			uploadpic: function() {
				//自定义上传头像的方法，根据自己的业务需求上传图片
			},
			// 微信头像获取
			onChooseAvatar(e) {
				const {
					avatarUrl
				} = e.detail
				this.userInfo.avatar = avatarUrl
				
				this.urlTobase64()
				
			},
			urlTobase64(url){
			                // #ifdef MP-WEIXIN
					uni.getFileSystemManager().readFile({
						filePath: this.userInfo.avatar, //选择图片返回的相对路径
						encoding: 'base64', //编码格式
						success: res => { //成功的回调
							let base64 = 'data:image/jpeg;base64,' + res.data //不加上这串字符，在页面无法显示的哦
							this.userInfo.avatar = base64
							uni.setStorageSync('avatar',this.userInfo.avatar);   //头像
						// let params = {
						// 	file:base64
						// }
						// this.$api.tokenTimeabc(params).then(res => { 
						// 	console.log(res,'123123123123123')
						// })
						},fail: (e) => {
							console.log(e)
						}
					})
			                // #endif
			                // #ifndef MP-WEIXIN
			                    uni.request({
			                        url: 'https://manor.pingsuncloud.cn/api/Common/upload',
			                        method:'GET',
			                        responseType:'arraybuffer',
			                        success: ress => {
			                            let base64 = uni.arrayBufferToBase64(ress.data); //把arraybuffer转成base64 
			                            base64 = 'data:image/jpeg;base64,' + base64 //不加上这串字符，在页面无法显示的哦
										console.log(base64,'123123123123123123123123123')
			                        },fail: (e) => {
			                        }
			                    })
			                // #endif
			            },
			closeAttr: function() {
				this.$emit('closeEdit');
			},
			/**
			 * 提交修改
			 */
			formSubmit(e) {
				
				
			// if(this.userInfo.mobile == '') {
			// 	uni.showToast({
			// 		title: '请授权手机号',
			// 		icon: 'none',
			// 		duration: 1000
			// 	})
			// 	return
			// }
				
				// if(this.userInfo.avatar == 'https://manor.pingsuncloud.cn/uploads/wechat/touxiang.png') {
				// 	uni.showToast({
				// 		title: '请选择头像',
				// 		icon: 'none',
				// 		duration: 1000
				// 	})
				// 	return
				// }
				// if(e.detail.value.nickname == '') {
				// 	uni.showToast({
				// 		title: '请输入昵称',
				// 		icon: 'none',
				// 		duration: 1000
				// 	})
				// }
				let that = this
				if (!this.userInfo.avatar) return 	
				if (!e.detail.value.nickname) return 
				this.userInfo.nickname = e.detail.value.nickname;
				this.userInfo.nickname = e.detail.value.nickname;
				
				this.$emit('editSuccess',this.userInfo)
			}
		}
	}
</script>
<style>
	.pl-sty {
		color: #999999;
		font-size: 30rpx;
	}
</style>
<style scoped lang="scss">
	
	.btn-normal {
		    width: 120rpx !important;
		    margin-left: 0%;
		    background: #07C160;
		    font-size: 22rpx;
		    border-radius: 10rpx !important;
		    height: 50rpx !important;
		    color: #fff;
	} 
	
	.product-window.on {
		transform: translate3d(0, 0, 0);
	}

	.mask {
		z-index: 100;
	}

	.product-window {
		position: fixed;
		top:400rpx;
		width: 79%;
		left: 5%;
		background-color: #fff;
		z-index: 1000;
		border-radius: 20rpx ;
		transform: translate3d(0, 100%, 0);
		transition: all .3s cubic-bezier(.25, .5, .5, .9);
		padding: 38rpx 40rpx;
		padding-bottom: 80rpx;
		padding-bottom: calc(40rpx + constant(safe-area-inset-bottom)); ///兼容 IOS<11.2/
		padding-bottom: calc(40rpx + env(safe-area-inset-bottom)); ///兼容 IOS>11.2/
				padding-top: 80rpx;
		.icon-guanbi {
			position: absolute;
			top: 30rpx;
			right: 30rpx;
			font-size: 24rpx;
			font-weight: bold;
			color: #999;
			padding: 10rpx;
		}
		.mp-data {
			display: flex;
			align-items: center;
			margin-bottom: 30rpx;
			.mp-name {
				font-size: 28rpx;
				font-weight: bold;
				color: #000000;
			}
			image {
				width: 48rpx;
				height: 48rpx;
				border-radius: 50%;
				margin-right: 16rpx;
			}
		}
		.trip-msg {
			padding-bottom: 32rpx;
			border-bottom: 1px solid #F5F5F5;
			.title {
				font-size: 30rpx;
				font-weight: bold;
				color: #000;
				margin-bottom: 6rpx;
			}
			.trip {
				font-size: 26rpx;
				color: #777777;
			}
		}
		.edit {
			border-bottom: 1px solid #F5F5F5;

			.avatar {
				border-bottom: 1px solid #F5F5F5;
			}

			.nickname {
				.input {
					// width: 100%;
				}

				input {
					height: 80rpx;
				}
			}

			.edit-box {
				display: flex;
				justify-content: space-between;
				align-items: center;
				font-size: 30rpx;
				border-bottom: 1px solid #F5F5F5;
				padding: 22rpx 0;

				.left {
					display: flex;
					align-items: center;
					flex: 1;
					.head {
						color: rgba(0, 0, 0, 0.9);
						white-space: nowrap;
						text-align-last: justify;
						margin-right: 60rpx;
						width: 150rpx;
					}

					button {
						display: flex;
						align-items: center;
						justify-content: center;
						width: 84rpx;
						height: 84rpx;
						border-radius: 6rpx;
						margin: unset;
						padding: unset;
						border: unset;
					}
				}

				image {
					width: 80rpx;
					height: 80rpx;
					border-radius: 6rpx;
				}
			}

			.icon-xiangyou {
				color: #cfcfcf;
			}
		}

		.bottom {
			display: flex;
			align-items: center;
			justify-content: center;

			.save {
				border: 1px solid #fff;
				display: flex;
				align-items: center;
				justify-content: center;
				width: 368rpx;
				margin-left: 115rpx;
				height: 80rpx;
				border-radius: 12rpx;
				margin-top:80rpx;
				background-color: #07C160;
				color: #fff;
				font-size: 30rpx;
				font-weight: bold;
			}

			// .save.open {
			// 	border: 1px solid #fff;
			// 	background-color: #07C160;
			// 	color: #fff;
			// }
		}
	}
	.avatar-box {
		display: flex;
		align-items: center;
	
		image {
			width: 30rpx;
			height: 30rpx;
			border-radius: 50%;
		}
	}
</style>
