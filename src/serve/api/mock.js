// 本地模拟数据

// 导入本地图片
const productImgLoad = require('@/images/placeholderImg/product-img-load.png');
const backImage = require('@/images/home/backImage.png');
const defaultAvatar = require('@/images/mine/defaultImg.jpeg');

// Home模块模拟数据
export const mockHomeData = {
  success: true,
  data: {
    list: [
      {
        icon_list: [
          { image_url: backImage },
          { image_url: backImage },
          { image_url: backImage }
        ]
      },
      {},
      {
        icon_list: [
          { name: '分类', image_url: productImgLoad },
          { name: '超市', image_url: productImgLoad },
          { name: '生鲜', image_url: productImgLoad },
          { name: '食品', image_url: productImgLoad },
          { name: '电器', image_url: productImgLoad },
          { name: '服装', image_url: productImgLoad },
          { name: '家居', image_url: productImgLoad },
          { name: '母婴', image_url: productImgLoad }
        ]
      },
      { product_list: [
          { id: 1, name: '限时商品1', price: 9.9, small_image: productImgLoad },
          { id: 2, name: '限时商品2', price: 19.9, small_image: productImgLoad },
          { id: 3, name: '限时商品3', price: 29.9, small_image: productImgLoad },
          { id: 4, name: '限时商品4', price: 39.9, small_image: productImgLoad }
        ] },
      {}, {}, {}, {}, {}, {}, {}, {},
      { product_list: [
          { id: 5, name: '商品5', price: 49.9, small_image: productImgLoad },
          { id: 6, name: '商品6', price: 59.9, small_image: productImgLoad },
          { id: 7, name: '商品7', price: 69.9, small_image: productImgLoad },
          { id: 8, name: '商品8', price: 79.9, small_image: productImgLoad }
        ] }
    ],
    special_zone: {},
    home_ad: { image_url: productImgLoad }
  }
};

// 登录模块模拟数据
export const mockLoginData = {
  success: true,
  data: {
    userInfo: {
      phone: '13800138000',
      nickName: '测试用户',
      avatar: defaultAvatar
    }
  }
};

// 分类模块模拟数据
export const mockCategoryData = {
  success: true,
  data: {
    categories: [
      { id: 1, name: '分类1', image_url: productImgLoad },
      { id: 2, name: '分类2', image_url: productImgLoad },
      { id: 3, name: '分类3', image_url: productImgLoad }
    ]
  }
};

// 吃什么模块模拟数据
export const mockTodayMenuCategoryList = {
  success: true,
  data: {
    scene: [
      { id: 'lk01', name: '早餐' },
      { id: 'lk02', name: '午餐' },
      { id: 'lk03', name: '晚餐' }
    ]
  }
};

export const mockTodayMenuDetail = {
  success: true,
  data: {
    big_recommend: {
      list: [
        { id: 1, name: '菜品1', image: productImgLoad, author_avatar: defaultAvatar, author_name: '作者1' },
        { id: 2, name: '菜品2', image: productImgLoad, author_avatar: defaultAvatar, author_name: '作者2' },
        { id: 3, name: '菜品3', image: productImgLoad, author_avatar: defaultAvatar, author_name: '作者3' },
        { id: 4, name: '菜品4', image: productImgLoad, author_avatar: defaultAvatar, author_name: '作者4' }
      ]
    }
  }
};

// 购物车模块模拟数据
export const mockGuessYouLike = {
  success: true,
  data: {
    list: [
      { id: 9, name: '猜你喜欢1', price: 89.9, small_image: 'https://via.placeholder.com/100x100?text=猜你喜欢1' },
      { id: 10, name: '猜你喜欢2', price: 99.9, small_image: 'https://via.placeholder.com/100x100?text=猜你喜欢2' }
    ]
  }
};

// 个人中心模块模拟数据
export const mockVipContent = {
  success: true,
  data: {
    today_ticket: { tickets: [] },
    week_ticket: { tickets: [] },
    cate: [],
    cate_detail: []
  }
};