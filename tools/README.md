# 重新生成

1. 在 GitHub 的 Actions 里手动运行“取数”。它从世卫组织接口、PubMed、世界银行和美国疾控中心取数，约 40 分钟，结果推到 `raw-data` 分支。
2. 把该分支的 `data/raw` 取到本地：`*.csv.gz` 放进 `原始目录/ghe/`，其余 json 放在 `原始目录/`。
3. `python3 tools/build_shi.py`　校验并打包医学史条目（`tools/src/shi-*.txt`）。
4. `python3 tools/build_data.py 原始目录`　打包各国数据。病因的中文名、所属国、医学分级和 PubMed 检索式都在 `tools/src/causes.tsv`。
5. `python3 tools/analyze.py 原始目录`　算出“读图”页的全部数字，并打印要点。
6. `node tools/geo.mjs`　生成陆地轮廓和各国中心（需要 npm 包 world-atlas、topojson-client、d3-geo）。
7. `python3 tools/fonts.py 思源黑体目录 朱雀仿宋分片目录`　按实际用字裁剪字体。
8. `python3 tools/make_zip.py`　打离线包。

依赖：Python 3、numpy、pandas、fonttools、brotli。

`tools/src/shi-*.txt` 的格式：`@国`、`#代号 病名 分量`，下面每行是 `年份 级别 事件`。级别 K1 认出，K2 找到病因，T1 能减轻，T2 能长期控制，T3 能治愈或预防，T4 绝迹或接近绝迹，`-` 是普通条目。
