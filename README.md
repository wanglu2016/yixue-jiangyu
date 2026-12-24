# 医学疆域图

把人间的病痛画成一块会动的国土。拖动年龄，从出生走到老，看主人怎样一次次更换；拖动年代，看医学怎样把它们一种一种攻下。

**在线打开：https://wanglu2016.github.io/yixue-jiangyu/**　·　[下载离线版](https://github.com/wanglu2016/yixue-jiangyu/raw/main/download/yixue-jiangyu-site.zip)（解压后双击 `index.html`）

[![病域](assets/preview.jpg)](https://wanglu2016.github.io/yixue-jiangyu/)

## 四页

**[病域](https://wanglu2016.github.io/yixue-jiangyu/)**　171 种病因，面积严格按死亡人数或健康损失。可以选全世界、四个收入组或 183 个国家，2000–2023 年，男女，20 个年龄段。颜色可以换成“医学进度”或“2000 年来”的涨落。勾上“细胞核看论文”，每个细胞里出现一个核，大小是这种病占全部论文的份额。

**[开疆](https://wanglu2016.github.io/yixue-jiangyu/kaijiang.html)**　225 种病、829 个条目，从 1500 年到 2026 年。找到病因，细胞核亮起；有了办法，整个细胞由暗转亮。

[![开疆](assets/preview-kaijiang.jpg)](https://wanglu2016.github.io/yixue-jiangyu/kaijiang.html)

**[风土](https://wanglu2016.github.io/yixue-jiangyu/fengtu.html)**　每个国家一个细胞。看各年龄的头号死因，或任意一种病在各国的轻重；点一个国家，看那里的人一生各阶段最常死于什么。

[![风土](assets/preview-fengtu.jpg)](https://wanglu2016.github.io/yixue-jiangyu/fengtu.html#a=6)

**[读图](https://wanglu2016.github.io/yixue-jiangyu/dutu.html)**　九处发现，每张图都附数字。

## 操作

- 点一个细胞看详情；滚轮或双指缩放，拖动平移。
- 左右方向键换年龄或年代，空格播放，Esc 复位。
- 网址会记住当前的选择，可以直接发给别人。

## 数据与来源

| 内容 | 来源 | 许可 |
|---|---|---|
| 死亡、伤残调整寿命年、人口 | [世界卫生组织《全球健康估计》2023 版](https://www.who.int/data/global-health-estimates)，2026 年 10 月发布 | CC BY-NC-SA 3.0 IGO |
| 论文数 | PubMed，按主要主题词检索，2026 年 12 月 24 日 | 公有领域 |
| 收入分组 | 世界银行 | CC BY 4.0 |
| 美国 1900–2018 年死亡率 | 美国国家卫生统计中心 | 公有领域 |
| 陆地轮廓 | Natural Earth | 公有领域 |
| 字体 | 思源黑体、朱雀仿宋，按用字裁剪 | SIL OFL 1.1 |
| 解压库 | fflate | MIT |

世卫组织的数据经过重新分组、汇总和压缩（压缩误差不超过千分之三）。世卫组织没有参与也没有认可本项目。因数据许可的限制，含这些数据的文件只能用于非商业用途。

## 要当心的地方

- 死亡数字是估计值。许多低收入国家没有完整的死亡登记，数字主要由模型推算，误差可能很大。
- “全世界”是 183 个会员国之和。世卫组织没有单独列出的地区，图上也没有。
- “医学进度”的分级、“开疆”里的条目和全部解说由 AI（Claude）撰写。2026 年的多数进展查过新闻或官方公告，更早的年份和归属凭其知识整理，没有逐条核对，也没有请专家审过。发现错误请提 [Issue](https://github.com/wanglu2016/yixue-jiangyu/issues)。
- 本站只供了解，不能代替看病。

## 面积为什么是准的

地图用加权沃罗诺伊图划分，权重由阻尼牛顿法求解，动画的每一帧都解到收敛。边界的弯曲用一串剪切变换得到，剪切不改变面积。随机抽查 70 种“地方、年龄、性别、指标”的组合，画出的份额和数据的差都在千分之二以内。份额不到万分之几的病不画出来。

## 目录

```
index.html kaijiang.html fengtu.html dutu.html
assets/      脚本、样式、字体、数据（d/ 各国，w/ 各年）
data/        论文数、收入分组、分析结果
tools/       取数、打包、分析脚本，src/ 是可以直接编辑的条目
download/    离线包
```

本地运行：直接双击 `index.html`，或在目录里执行 `python3 -m http.server`。重新生成见 [tools/README.md](tools/README.md)。

同系列：[知识疆域图](https://github.com/wanglu2016/zhishi-jiangyu)、[数学疆域图](https://github.com/wanglu2016/shuxue-jiangyu)、[文学疆域图](https://github.com/wanglu2016/wenxue-jiangyu)、[佛教疆域图](https://github.com/wanglu2016/fojiao-jiangyu)。

代码采用 MIT 许可。
