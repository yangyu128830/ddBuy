import Mock from 'mockjs';

// 首页数据
Mock.mock('https://mock.cangdu.org/mock/618e583a3eb147186086b507/api/homeApi', 'get', {
  code: 0,
  msg: 'success',
  data: {
    sowing_list: [
      { id: 1, image_url: 'https://via.placeholder.com/375x150', link: '/home', type: 1 },
      { id: 2, image_url: 'https://via.placeholder.com/375x150', link: '/home', type: 1 },
      { id: 3, image_url: 'https://via.placeholder.com/375x150', link: '/home', type: 1 }
    ],
    nav_list: [
      { id: 1, icon: 'iconfont icon-shouye', title: '首页' },
      { id: 2, icon: 'iconfont icon-fenlei', title: '分类' },
      { id: 3, icon: 'iconfont icon-gouwuche', title: '购物车' },
      { id: 4, icon: 'iconfont icon-wode', title: '我的' },
      { id: 5, icon: 'iconfont icon-huodong', title: '活动' },
      { id: 6, icon: 'iconfont icon-youhuiquan', title: '优惠券' },
      { id: 7, icon: 'iconfont icon-kefu', title: '客服' },
      { id: 8, icon: 'iconfont icon-setting', title: '设置' }
    ],
    flash_sale_product_list: Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      name: `限时抢购商品${i + 1}`,
      price: (Math.random() * 100).toFixed(2),
      original_price: (Math.random() * 200).toFixed(2),
      image: `https://via.placeholder.com/100x100?text=Product${i + 1}`,
      flash_end_time: Date.now() + 3600000 * Math.random() * 24
    })),
    tabbar_all_product_list: Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      name: `商品${i + 1}`,
      price: (Math.random() * 100).toFixed(2),
      image: `https://via.placeholder.com/100x100?text=Product${i + 1}`,
      sales: Math.floor(Math.random() * 1000)
    })),
    specialZone: {
      title: '特色专区',
      list: Array.from({ length: 5 }, (_, i) => ({
        id: i + 1,
        name: `特色商品${i + 1}`,
        image: `https://via.placeholder.com/150x150?text=Special${i + 1}`
      }))
    },
    home_ad: 'https://via.placeholder.com/375x100?text=Ad'
  }
});