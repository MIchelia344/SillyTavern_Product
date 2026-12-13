# 构建产物（自动发布）

这个仓库存放酒馆助手（Tavern Helper）的正式脚本和楼层界面。
源码不在仓库里，请回主仓库修改。

最新版本：`v20261213-135618`（见 [`latest.json`](./latest.json)）

## 用法一：固定版本（不会自动更新）

### dist/CrazyME/手机PhoNE/index.js

```js
import 'https://testingcf.jsdelivr.net/gh/MIchelia344/SillyTavern_Product@v20261213-135618/dist/CrazyME/%E6%89%8B%E6%9C%BAPhoNE/index.js'
```

### dist/CrazyME/状态栏收纳/index.js

```js
import 'https://testingcf.jsdelivr.net/gh/MIchelia344/SillyTavern_Product@v20261213-135618/dist/CrazyME/%E7%8A%B6%E6%80%81%E6%A0%8F%E6%94%B6%E7%BA%B3/index.js'
```

### dist/CrazyME/世界书发送开关/index.js

```js
import 'https://testingcf.jsdelivr.net/gh/MIchelia344/SillyTavern_Product@v20261213-135618/dist/CrazyME/%E4%B8%96%E7%95%8C%E4%B9%A6%E5%8F%91%E9%80%81%E5%BC%80%E5%85%B3/index.js'
```

### dist/CrazyME/过滤其他角色世界书/index.js

```js
import 'https://testingcf.jsdelivr.net/gh/MIchelia344/SillyTavern_Product@v20261213-135618/dist/CrazyME/%E8%BF%87%E6%BB%A4%E5%85%B6%E4%BB%96%E8%A7%92%E8%89%B2%E4%B8%96%E7%95%8C%E4%B9%A6/index.js'
```

## 用法二：自动更新加载器（推荐，贴一次以后不用改）

打开项目旁边的 `loader.js`，将全文粘进酒馆助手脚本库。加载器会查询最新发布标签。

- [手机PhoNE](https://testingcf.jsdelivr.net/gh/MIchelia344/SillyTavern_Product@v20261213-135618/dist/CrazyME/%E6%89%8B%E6%9C%BAPhoNE/loader.js)
- [状态栏收纳](https://testingcf.jsdelivr.net/gh/MIchelia344/SillyTavern_Product@v20261213-135618/dist/CrazyME/%E7%8A%B6%E6%80%81%E6%A0%8F%E6%94%B6%E7%BA%B3/loader.js)
- [世界书发送开关](https://testingcf.jsdelivr.net/gh/MIchelia344/SillyTavern_Product@v20261213-135618/dist/CrazyME/%E4%B8%96%E7%95%8C%E4%B9%A6%E5%8F%91%E9%80%81%E5%BC%80%E5%85%B3/loader.js)
- [过滤其他角色世界书](https://testingcf.jsdelivr.net/gh/MIchelia344/SillyTavern_Product@v20261213-135618/dist/CrazyME/%E8%BF%87%E6%BB%A4%E5%85%B6%E4%BB%96%E8%A7%92%E8%89%B2%E4%B8%96%E7%95%8C%E4%B9%A6/loader.js)
## 缓存说明（实测）

- `@main`：`max-age=604800`（浏览器 7 天）、`s-maxage=43200`（CDN 12 小时）
- `@<tag>`：`max-age=31536000, immutable`（一年，且永不变）

所以「自动更新」不能靠 `@main`，要靠「每次取到新 tag 再 import」。
