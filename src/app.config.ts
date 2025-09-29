export default defineAppConfig({
  pages: ["pages/index/index"],
  window: {
    backgroundTextStyle: "light",
    navigationBarBackgroundColor: "#fff",
    navigationBarTitleText: "WeChat",
    navigationBarTextStyle: "black",
  },
  /**
   * 微信官方新的渲染引擎，渲染性能比webview更好，不兼容的话要降低到页面的粒度
   * @link https://developers.weixin.qq.com/miniprogram/dev/framework/runtime/skyline/introduction.html
   */
  renderer: "skyline",
  rendererOptions: {
    skyline: {
      disableABTest: true,
      defaultDisplayBlock: true,
      defaultContentBox: true,
      tagNameStyleIsolation: "legacy",
      enableScrollViewAutoSize: true,
    },
  },
  componentFramework: "glass-easel",
  lazyCodeLoading: "requiredComponents",
});
