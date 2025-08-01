<template>
    <view class="index">
		<!--  -->
        <view v-if="showInfo">
			 
            <view class='personal-data'>
                <view class="list">
                    <view class='item acea-row row-between-wrapper'>
                        <view>头像</view>
                        <view class="avatar-box">
                            <image :src="userInfo.avatar"></image>
                        </view>
                    </view>
                    <view class='item acea-row row-between-wrapper'>
                        <view>昵称</view>
                        <view class='input'><input type='nickname' name='nickname' :value='userInfo.nickname' maxlength="6"></input>
                        </view>
                    </view>
					<view class='item acea-row row-between-wrapper'>
					    <view>手机号码</view>
					    <view class='input'><input type='nickname' name='mobile' :value='userInfo.mobile' maxlength="6"></input>
					    </view>
					</view>
                </view>
            </view>
        </view>
        <!-- #ifdef MP -->
        <editUserModal :isShow="editModal" @closeEdit="closeEdit" @editSuccess="editSuccess" ></editUserModal>
        <!-- #endif -->
    </view>
</template>
<script>
	// #ifdef MP
	import editUserModal from './components/xghc-editUserModal/new_file.vue'; 
	// #endif
	import {updateUser} from '../../../api/user.js'
	export default {
	    data() {
	        return {
				titleName:'个人信息',
				color:'#FAFAFA',
	            editModal:true,
	            showInfo:false,
	            userInfo:{
	                avatar:'',
	                nickname:'',
					mobile:''
	            },
				code:''
	        }
	    },
	    components:{
	        // #ifdef MP
	        editUserModal
	        // #endif
	    },
	    methods: {
	        // #ifdef MP
	        editSuccess(data) {
	            // this.editModal = false;
	            this.userInfo = data;
	            // this.showInfo = true;
				this.tokenCode()
	        },
	        closeEdit() {
	            // this.editModal = false;
	        },
	        // #endif
			tokenCode() { //  获取code --- 登录
			
			uni.showLoading({})
			let data={
				nickname:this.userInfo.nickname,
				avatar:this.userInfo.avatar
			}
			updateUser(data).then(res=>{
				console.log('123123123',res)
				if(res.data.status == '200'){
					 uni.showToast({
					 	title:'修改成功',
						duration:2000,
						icon:"none",
						success() {
							uni.navigateBack(1)
						}
					 })
				}else{
					 
				}
				uni.hideLoading()
			})
			
				// let params = {
				// 	token:uni.getStorageSync('token'),
				// 	nickname:this.userInfo.nickname,
				// 	avatar:this.userInfo.avatar
				// }
				// this.$api.profile(params).then(res => {
				// 		// uni.setStorageSync('grxx', res.data);
						
						
						 
				// }).catch((res) => {
					
				// 	uni.showToast({
				// 		title: res.msg,
				// 		duration: 2000,
				// 		icon:'error',
				// 		})
				// })
				
			},
	    },
	}
	
</script>
<style scoped>
	 
	 
</style>







 