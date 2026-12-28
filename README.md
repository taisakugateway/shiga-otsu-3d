# 大津駅から、滋賀めぐり

**公開ページ：https://taisakugateway.github.io/shiga-otsu-3d/**

JR大津駅（滋賀県）をブラウザの中で歩き、滋賀の名物を見つける3Dのページです。

![信楽焼のたぬきと撮った写真](screenshot.jpg)

## できること

- **自分で歩く**：駅前広場、改札、地下通路、ホーム、南口を歩けます。
- **滋賀みつけ**：信楽焼のたぬき、大津絵、鮒ずし、飛び出し坊や、彦根城の模型、空の大凧、街を歩く紫式部など、40種類の名物を探します。まだ見つけていない名物の方向は、画面の矢印で分かります。
- **自転車とビワイチ**：駅の外では、ヘルメットをかぶって自転車に乗れます。走った距離がびわ湖一周（ビワイチ、公式コースは約193km）の進み具合になり、通過する町や名所の案内が出ます。1m走ると地図の上で100m進みます。
- **写真**：右下のカメラボタン（パソコンは P キー）で撮影し、画像として保存できます。
- **滋賀めぐり**：びわ湖のまわりの略図から、各地の公式観光サイトへ行けます。
- **異変さがし**：地下通路で、いつもと違う所を探すゲームです。通路には滋賀の名物16種も並び、異変は全部で38種類あります。
- **絵はがき**：滋賀みつけ、異変さがし、ビワイチの達成ごとに、近江八景を版画風に描いた絵はがきがもらえます。全部で11枚あり、画像として保存できます。8枚の絵には、信楽のたぬきが1匹ずつかくれています。集めた記録は、使っているブラウザに残ります。

## 公開のしかた（GitHub Pages）

1. リポジトリの Settings → Pages を開く
2. Source を「Deploy from a branch」にする
3. Branch を `main`、フォルダを `/ (root)` にして Save

数分で https://taisakugateway.github.io/shiga-otsu-3d/ に表示されます。ビルドは不要です。

## 手元で動かす

```
python3 -m http.server 8000
```

`http://localhost:8000/` を開きます。`index.html` を直接開くと、データを読み込めません。

## 実物とのちがい

建物の形、道路、線路、地形は公開データから作っています。名物の置き場所、絵柄、店内、車、人、列車の時刻は創作です。JR西日本、自治体、各観光協会、登場する人物とは関係のない非公式のページです。営業日や料金は各公式サイトで確かめてください。

## 出典とライセンス

- 建物・道路・線路：[Overture Maps](https://overturemaps.org)、© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。`buildings.json` `roads.json` `lines.json` `trees.json` `ground.json` のうち地図由来のデータは [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) に従います。
- 標高：[AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)
- 外観の参考：[Wikimedia Commons の大津駅の写真](https://commons.wikimedia.org/wiki/Category:%C5%8Ctsu_Station)（写真そのものは含みません）
- [three.js](https://threejs.org) r147（`three.min.js`、`OrbitControls.js`）：MIT License（`LICENSE-three.js.txt`）
