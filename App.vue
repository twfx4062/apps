<style lang="scss">
	
	/* 注意要写在第一行，同时给style标签加入lang="scss"属性 */
	@import "uview-ui/index.scss";
	
	
</style>
<script>
	export default {
		onLaunch: function() {
			//console.log('App Launch')
		},
		onShow: function() {
			//console.log('App Show')

			uni.getSystemInfo({
				success: (result) => {
					// console.log("App.vue.uni.getSystemInfo: " , result,uni)
					
					// console.log("-------getSystemInfoSync.return.screenWidth: " + uni.canIUse('getSystemInfoSync.return.screenWidth'))
					// console.log("-------showToast.object.image: " + uni.canIUse('showToast.object.image'))
					// console.log("-------request.object.method.GET: " + uni.canIUse('request.object.method.GET')  )
					// console.log("-------live-player: " + uni.canIUse('live-player')  )
					// console.log("-------uni.getMenuButtonBoundingClientRect: " + uni.canIUse('uni.getMenuButtonBoundingClientRect')  )
					
					
					
					
					// 获取手机系统的状态栏高度（不同手机的状态栏高度不同）  （ 不要使用uni-app官方文档的var(--status-bar-height) 官方这个是固定的20px  不对的 ）
					// console.log('当前手机的状态栏高度',result.statusBarHeight)
					let statusBarHeight = result.statusBarHeight + 'px'
					var _menuButtonInfo_
					// 获取右侧胶囊的信息 单位px
					var menuButtonInfo
					if(uni.canIUse('uni.getMenuButtonBoundingClientRect')){
						menuButtonInfo = uni.getMenuButtonBoundingClientRect()
					}else{
						menuButtonInfo = {width:0,height:0,top:0,right:0,bottom:0,left:0}
						////return;
					}
					//const menuButtonInfo = _menuButtonInfo_
					
					//bottom: 胶囊底部距离屏幕顶部的距离
					//height: 胶囊高度
					//left:   胶囊左侧距离屏幕左侧的距离
					//right:  胶囊右侧距离屏幕左侧的距离
					//top:    胶囊顶部距离屏幕顶部的距离
					//width:  胶囊宽度
					// console.log(menuButtonInfo.width, menuButtonInfo.height, menuButtonInfo.top)
					// console.log('计算胶囊右侧距离屏幕右边距离', result.screenWidth - menuButtonInfo.right)
					let menuWidth = menuButtonInfo.width 
					let menuHeight = menuButtonInfo.height 
					let menuBorderRadius = menuButtonInfo.height / 2 
					let menuRight = result.screenWidth - menuButtonInfo.right 
					let menuTop = menuButtonInfo.top 
					let contentTop = result.statusBarHeight + 44 
					
					if( menuTop<26) menuTop = 26;
					
					console.log("menuTop: " + menuTop)
					
					let menuInfo = {
						statusBarHeight: statusBarHeight, //状态栏高度----用来给自定义导航条页面的顶部导航条设计padding-top使用：目的留出系统的状态栏区域
						menuWidth: menuWidth, //右侧的胶囊宽度--用来给自定义导航条页面的左侧胶囊设置使用
						menuHeight: menuHeight, //右侧的胶囊高度--用来给自定义导航条页面的左侧胶囊设置使用
						menuBorderRadius: menuBorderRadius, //一半的圆角--用来给自定义导航条页面的左侧胶囊设置使用
						menuRight: menuRight, //右侧的胶囊距离右侧屏幕距离--用来给自定义导航条页面的左侧胶囊设置使用
						menuTop: menuTop, //右侧的胶囊顶部距离屏幕顶部的距离--用来给自定义导航条页面的左侧胶囊设置使用
						contentTop: contentTop, //内容区距离页面最上方的高度--用来给自定义导航条页面的内容区定位距离使用
					}
					console.log("menuHeight: " + menuInfo.menuHeight)
					uni.setStorageSync('menuInfo', menuInfo)
				},
				fail: (error) => {
					console.log(error)
				}
			})
		
		uni.switchTab({
			url:'/pages/user/index/index'
		})
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>


<style>
	page {
		background-color: #f5f7f9;
	}
	.ctpd32
	{
		padding: 18rpx 32rpx;
	}
	[nvue] .p-r-m
	{
    position: absolute;
    right: 0;
    top: 0;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
	flex-direction: row;
	}
	
	
	.pg-card
	{
    box-sizing: border-box;
    margin-left: 2%;
    width: 96%;
    background-color: #fff;
    border-radius: 7px;
    padding: 24px;
	}
	
	
	
	
	
	
	
	/*每个页面公共css */
</style> 