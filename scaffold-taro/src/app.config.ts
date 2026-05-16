export default {
  pages: [
    'pages/home/index',
    'pages/chapter/index',
    'pages/simulator/index',
    'pages/twist/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#0a1628',
    navigationBarTitleText: '互动书',
    navigationBarTextStyle: 'white',
    backgroundColor: '#0a1628'
  },
  tabBar: {
    color: '#7a8aa3',
    selectedColor: '#f0b429',
    backgroundColor: '#0a1628',
    borderStyle: 'black',
    list: [
      { pagePath: 'pages/home/index',      text: '目录' },
      { pagePath: 'pages/simulator/index', text: '模拟器' },
      { pagePath: 'pages/twist/index',     text: '反预期' }
    ]
  }
}
