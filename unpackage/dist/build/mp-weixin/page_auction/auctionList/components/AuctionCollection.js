(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["page_auction/auctionList/components/AuctionCollection"],{1135:function(t,n,e){"use strict";e.d(n,"b",(function(){return o})),e.d(n,"c",(function(){return a})),e.d(n,"a",(function(){}));var o=function(){var t=this.$createElement;this._self._c},a=[]},"3c00":function(t,n,e){"use strict";Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var o=e("6e4d"),a={props:{DataList:Object},data:function(){return{}},onShareAppMessage:function(){return{title:DataList.goods_name,path:"page_auction/auctionList/auctionList?id="+DataList.goods_id,imageUrl:DataList.goods_image}},methods:{collectClick:function(t){var n=this,e={auction_type:1,goodsId:t.goods_id,type:1===t.is_collect?2:1};(0,o.goodsCollect)(e).then((function(e){n.$emit("setCollect",1===t.is_collect?2:1)}))}}};n.default=a},"432e":function(t,n,e){"use strict";var o=e("e5da"),a=e.n(o);a.a},"445b":function(t,n,e){"use strict";e.r(n);var o=e("1135"),a=e("9c5a");for(var i in a)["default"].indexOf(i)<0&&function(t){e.d(n,t,(function(){return a[t]}))}(i);e("432e");var c=e("828b"),u=Object(c["a"])(a["default"],o["b"],o["c"],!1,null,"1d6142aa",null,!1,o["a"],void 0);n["default"]=u.exports},"9c5a":function(t,n,e){"use strict";e.r(n);var o=e("3c00"),a=e.n(o);for(var i in o)["default"].indexOf(i)<0&&function(t){e.d(n,t,(function(){return o[t]}))}(i);n["default"]=a.a},e5da:function(t,n,e){}}]);
;(global["webpackJsonp"] = global["webpackJsonp"] || []).push([
    'page_auction/auctionList/components/AuctionCollection-create-component',
    {
        'page_auction/auctionList/components/AuctionCollection-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('df3c')['createComponent'](__webpack_require__("445b"))
        })
    },
    [['page_auction/auctionList/components/AuctionCollection-create-component']]
]);
