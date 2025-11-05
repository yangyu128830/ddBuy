import Mock from 'mockjs';

// 模拟获取手机验证码
Mock.mock('https://mock.cangdu.org/mock/618e583a3eb147186086b507/api/send_code', 'get', (options) => {
  const { phoneNumber } = JSON.parse(options.body || '{}');
  return {
    code: 0,
    msg: '验证码发送成功',
    data: {
      captcha: '1234', // 固定验证码便于测试
      phone: phoneNumber
    }
  };
});

// 手机验证码登录
Mock.mock('https://mock.cangdu.org/mock/618e583a3eb147186086b507/api/login_code', 'post', (options) => {
  const { phone, captcha } = JSON.parse(options.body || '{}');
  if (captcha === '1234') {
    return {
      code: 0,
      msg: '登录成功',
      data: {
        token: 'mock_token_123456',
        user_name: `用户${phone.slice(-4)}`,
        phone: phone,
        user_image: 'https://via.placeholder.com/100x100?text=Avatar',
        sex: 1,
        brithday: '1990-01-01'
      }
    };
  } else {
    return {
      code: 1,
      msg: '验证码错误',
      data: null
    };
  }
});

// 账号密码登录
Mock.mock('https://mock.cangdu.org/mock/618e583a3eb147186086b507/api/login_pwd', 'post', (options) => {
  const { phone, pwd, captcha } = JSON.parse(options.body || '{}');
  if (captcha === '1234' && pwd.length >= 6) {
    return {
      code: 0,
      msg: '登录成功',
      data: {
        token: 'mock_token_123456',
        user_name: `用户${phone.slice(-4)}`,
        phone: phone,
        user_image: 'https://via.placeholder.com/100x100?text=Avatar',
        sex: 1,
        brithday: '1990-01-01'
      }
    };
  } else {
    return {
      code: 1,
      msg: '登录失败，验证码错误或密码长度不足',
      data: null
    };
  }
});

// 用户注册
Mock.mock('https://mock.cangdu.org/mock/618e583a3eb147186086b507/api/register', 'post', (options) => {
  const { phone, pwd } = JSON.parse(options.body || '{}');
  if (pwd.length >= 6) {
    return {
      code: 0,
      msg: '注册成功',
      data: {
        token: 'mock_token_123456',
        user_name: `用户${phone.slice(-4)}`,
        phone: phone,
        user_image: 'https://via.placeholder.com/100x100?text=Avatar',
        sex: 1,
        brithday: '1990-01-01'
      }
    };
  } else {
    return {
      code: 1,
      msg: '注册失败，密码长度不足6位',
      data: null
    };
  }
});