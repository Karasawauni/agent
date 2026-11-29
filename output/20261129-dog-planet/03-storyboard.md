# 03-storyboard: おみやげの棚（19ショット・76秒・Reels 9:16）

- 作成日: 2026-11-29
- 前段: `01-research.md`、`02-script.md`（どちらも全文を読んだ）。`docs/RETRO-01video-elevetor.md` と `prompt-recipes` スキルの方針に従う。
- 画面: 9:16（1080×1920）、音はオフで生成（音は編集で付ける）。
- この文書では画像・動画を生成しない。コストの見積りと生成の承認は visual-generator の担当。
- 位置の書き方: 画面の左上を (x 0%, y 0%)、右下を (x 100%, y 100%) とする。「大きさ」は、特に書かなければ画面の高さに対する割合。
- レンズは、フルサイズ換算の焦点距離の目安。

---

## 0. 作り方の前提（台本から変えた点・決めた点）

### 0-1. 2つの方式
`prompt-recipes` と振り返り（RETRO）の方針どおり、動き・空間の変化は文章でなく参照動画で渡すのが基本。ただし、使うモデル（MAGI-2 など）では「最初のフレーム」と「参照動画」を同時に使えない場合がある（**モデルごとの制約は生成前に `models_explore` の `get` で要確認**）。そこで、ショットごとに方式を決めた。

| 方式 | 中身 | 使うショット |
|---|---|---|
| **F（1枚目方式）** | 1枚目の画像（Blender の構図から作る）＋短い動きの文章 | カメラが固定か、ごくゆっくりの前進・ティルトで、動くものが1つだけのショット。#1・#2・#3・#6・#7・#8・#9・#11・#12・#14・#16・#17・#18・#19 |
| **R（参照動画方式）** | Blender の色分けの参照動画＋参照画像（キャラクターシート、そのショットの静止画）＋色と実物の対応表 | 背景の流れる向きや、多数の物の動きが大事なショット。#5・#13・#15。#4・#10 は F で始め、崩れたら R に切り替える |

- R のショットでも、そのショットの静止画（1枚目と同じ内容）は作る。最初のフレームとしてではなく、「場所・光・色の参照画像」として渡す。
- 各ショットは、使う秒数より少し長く生成して切る（モデルの最短の長さと刻みは要確認）。

### 0-2. 台本から調整した点
1. **#17 の時間帯**: 台本は「夜の暖色」だが、#16・#18・#19 が夕暮れなので、#17 の窓の外も「深い夕暮れの青」にそろえた（真っ暗な夜にしない）。
2. **#2/#16 の家の大きさ**: 台本の比（茎の高さ 300 以上）を画面に全部入れると、家が幅の 3〜4% になり、スマホで読めない。家（デッキの幅）を画面の幅の約15%にし、茎の下の方は霧に消えて、はるか下に葉の海の頭だけが見える構図にした。高さは霧の層（空気遠近）で出す。
3. **#15 の犬の向き**: #5 と同じカメラ（Blender のシーンを共有）で、犬は同じく右向き。上昇は「葉が上から下へ流れる」ことで伝える。
4. **#1 の始まりの頭の向き**: ループのつなぎ目をそろえるため、#1 の1枚目は「頭を少し下げて遠くを見ている」姿勢にした。#19 の終わり（下の森を見る）からの段差が小さくなる。
5. **#13 のティルトの量**: 犬が画面から出ないように、ティルトは約20度にとどめた。
6. **#14 は #7 と同じカメラ**: 同じ根の橋を、同じカメラで、時間帯を夕方にして撮る。行きは奥へ、帰りは手前へ。夕日は奥のアーチの向こうにあるので、自然に逆光になる。
7. **前のショットの最後のコマ**: RETRO の方針（つなぎは同じ参照の共有で保ち、ハードカットにする）に従い、最後のコマを「次の動画の最初のフレーム」にするつなぎ（連鎖生成）は使わない。最後のコマは「次のショットの1枚目を作るときの参照」または「編集のもと」として使う（4章）。

---

## 1. 固定する要素のシート

**最初に作る参照画像**（各ショットの1枚目の前に作り、すべてのショットで同じものを渡す）
- **参照1: 犬のキャラクターシート** 1枚。正面・横（右向き）・3/4後ろ・後ろ姿・座った姿の5つを、同じ光（白っぽい均一な光）で並べる。ヘルメットは付けたまま。
- **参照2: 家の参照** 1式（正面・3/4・真横の3面）。夜明けの青の光で、窓の灯りあり。
- **参照3: 小物シート** 1枚。種、おみやげ3つ、棚（くぼみ4つ）、昇降機の円盤。
- 作ったらすぐにドライブの `assets/` に保存し、ファイル名とリンクを作品リポジトリの記録（`shots/` と `04-assets.md`）に残す。

### 1-1. 柴犬（主人公）
| 項目 | 決まり |
|---|---|
| 犬種・体格 | 小柄な成犬の柴犬。引き締まった体、短い脚ではない普通の比率。座ったときの頭の高さ ≒ 40cm（全体の大きさの基準「1」） |
| 毛色 | 赤毛（赤みのある橙茶）。口元・頬・のど・胸は白っぽいクリーム色（裏白）。目は濃い茶色のアーモンド形、鼻は黒 |
| 耳 | 小さな三角の立ち耳。ヘルメットの中に収まる |
| 宇宙服 | 生成り〜オフホワイトのやわらかい素材、薄い詰め物のある布。縫い目はシンプルな線だけ。**ロゴ・文字・国旗・数字・パッチなし** |
| 足 | 4本とも、丸いオフホワイトのブーツ |
| 背中 | 小さなオフホワイトのパック1つ（ホースやアンテナなし） |
| 尻尾 | 服の中に収める（見せない。振らない） |
| ヘルメット | 透明な丸いガラスのドーム1枚。頭と耳が全部入る。首元に鈍い真鍮色の単純なリング。映り込みは光1つ〜4つまで |
| 決まりごと | 家の中でもヘルメットは外さない。前足・口で物を扱わない。走らない・跳ばない |

### 1-2. 家（居住プラットフォーム）
| 項目 | 決まり |
|---|---|
| シルエット | 巨大な茎1本の頂上に、蓮の葉のような浅い円盤のデッキ。デッキの上に低い丸いドームの小屋1つ。デッキの縁に低い腰壁（犬の肩くらいの高さ、手すりの棒はなし）。茎はデッキの下で蓮のがくのように広がってデッキを支える |
| 大きさ（犬=1） | ドームの高さ 5、デッキの直径 12、茎の太さ 6、茎の高さ（森の天井からデッキまで）300以上、昇降機の円盤の直径 2 |
| 素材と色 | 外殻は生成りのなめらかなセラミック風。縁と窓枠は鈍い真鍮色のリング。デッキの床は淡い灰色の石の板。茎は半透明の青緑 |
| 窓 | 丸窓は**1つだけ**（ドームの正面、やや大きめ、真鍮の枠）。灯りは暖色（電球色） |
| 扉 | 丸い開口だけ。扉の板はない |
| 昇降機 | デッキの縁の切り欠きに収まる、真鍮色の縁の円盤。縁から細い真鍮のレールが、がくの面を伝って茎へ下りる。ボタン・操作盤なし。横に小さな暖色の灯り1つ |
| 向き（外からの画） | 丸窓は常に画面の左寄り、昇降機の灯りは右寄り |
| 室内 | 丸窓の下に弧の形の棚。浅い丸いくぼみが4つ。左から「淡く光る青緑の葉のかけら」「透明な石」「真珠色の小さな巻き貝のような殻」「空き（右端）」 |

### 1-3. 青い星
- 小さな淡い青の円盤に、ごく薄い光のにじみ。大きさは画面の幅の約4%（窓越しの画では窓の幅の約8%）。
- **常に空の右上**（外からの画では x 75〜85%、y 8〜16%。窓越しの画では窓の中の右上）。
- 輪・模様・月などは足さない。星はこの1つだけ目立たせる（ほかの星は描かないか、ごく小さく少なく）。

### 1-4. 種（今日のおみやげ）
- 人の手のひらほどの大きさ（直径は犬の頭の高さの約5分の1）。なめらかな丸い形。
- 中から淡い金色にやわらかく光り、ゆっくり明滅する（速く点滅しない）。表面に模様・文字に見える線はない。
- 浮くときは「ゆっくり漂う」。犬の肩〜ヘルメットの高さで、犬の少し後ろ・横に付いてくる。

### 1-5. 異星の世界
- 巨大な植物: 半透明の青緑の葉と茎。葉脈は淡く見える程度。花・実・目のような模様はない。葉1枚は犬の数十倍。
- 森の底: やわらかい苔、霧、漂う光の粒（綿毛のよう）。
- 遺跡: 苔むした灰色〜黄土色の石。風化したなめらかな形。**彫刻・記号・文字に見える模様はなし**（単純な溝だけ）。中は琥珀色の光。
- 生き物は犬以外に出さない。

### 1-6. 全プロンプトに入れる共通の文（英語。そのまま貼る）
各ショットのプロンプトの `[DOG]` などは、下の文に置き換える。

- `[DOG]` = A small adult Shiba Inu with a red-orange coat and cream-white markings on the muzzle, cheeks, throat and chest, dark almond-shaped eyes, black nose, small upright triangular ears, wearing a soft off-white padded space suit with plain seams and no markings, rounded off-white boots, a small off-white backpack, tail tucked inside the suit, and one clear round glass dome helmet enclosing the whole head and ears, sealed by a plain dull-brass ring at the neck.
- `[HOUSE]` = a small home on top of a single colossal, straight, semi-translucent blue-green plant stem: a shallow round deck like a lotus leaf with a low solid wall around its rim, one low rounded dome hut of smooth off-white ceramic, exactly one large round window with a dull-brass frame glowing warm amber, a round open doorway with no door, and one small warm lamp on the right side of the rim beside a brass-rimmed elevator disc.
- `[WORLD]` = an alien world of colossal semi-translucent blue-green leaves and stems, soft drifting mist, no animals.
- `[PLANET]` = one small pale-blue planet in the upper right of the sky.
- `[SEED]` = a palm-sized smooth round seed, softly glowing pale gold from within, slowly pulsing, no surface pattern.
- `[SHELF]` = a curved shelf under the round window with exactly four shallow round hollows; from left to right: a softly glowing pale-teal leaf fragment, a clear transparent stone, a small pearly spiral shell, and an empty hollow on the far right.
- `[STYLE]` = Photorealistic cinematic film still, natural soft light, subtle film grain, quiet and vast mood. Vertical 9:16.
- `[NEG]` = No logos, no signs, no numbers, no readable text anywhere.
- `[KEEP]`（動画用）= The dog, suit, helmet and surroundings stay exactly as in the first frame.
- `[REFS]`（画像用）= Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = house reference (shape and materials only). Image 3 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else in the references.
  - 家が映らないショットでは Image 2 を外し、番号を詰める。小物が映るショットは小物シートを足す。
- 記録映像に見せかけないため、手持ちの揺れ・タイムコード・録画マーク・監視カメラ風・ニュース風の言葉は書かない。固定のショットに揺れの言葉は書かない。

---

## 2. 全体の色と光の流れ

| 区間 | ショット | 時間帯 | 基調色（目安） | アクセント | 光の向き | コントラスト |
|---|---|---|---|---|---|---|
| 夜明けの青 | #1〜#4 | 日の出前の薄明 | 空 #1F3550 → 地平 #A9BCD0（淡い青ラベンダー） | 窓の暖色 #FFB766（電球色）、昇降機の灯り | 空の光が右から（冷たい）、窓の光が左から（暖かい） | 低め。暗部は青に沈む |
| 移り変わり | #5 | 降下中 | 青 → 青緑 | 白い光の筋 | 上から | 中 |
| 昼の青緑 | #6〜#8 | 森の底の昼 | 青緑 #2F6F6A、葉 #7FC4B0 | 白い光の筋 #F2F5EC、光の粒 | 左上から斜めに差す | 中。霧で奥を薄く |
| 遺跡の琥珀 | #9〜#13 | 遺跡の中 | 琥珀 #C98A3A、暗部 #3A2A1C | 苔 #5E6B3A、種の金 #F4D27A、#13 の光の柱は淡い金白 | 奥から（逆光）。#11・#12 は種の光が下から。#13 は真上の穴から | 高め。暗部を深く |
| 夕方の金 | #14〜#15 | 日没前 | 金 #E8B04A、影 #7A4E2A | 逆光で透ける葉 | 画面の奥（アーチの向こう）の低い太陽 | 高い。犬はほぼシルエット |
| 夕暮れの青 | #15の終わり〜#19 | 日没後の薄明 | 空 #283C63 → 地平にごく薄いばら色 | 窓の暖色、4つの光 | 空の光が右から、窓の光が左から（#1 と同じ） | 低め。#1 と同じ |

- **ループの色**: #19 と #1 は、同じ色の配分にそろえる（青い空と暖色の窓）。違いは地平のごく薄い色味だけで、編集の色合わせで #19 の最後と #1 の最初をそろえる。
- 室内（#3・#17・#18）は暖色の中に、窓の外の青が入る。#3 は窓の外が夜明けの青、#17・#18 は夕暮れの青。

---

## 3. ショットの一覧

| # | 秒数 | 場所 | サイズ・アングル | レンズ | カメラの動き | 犬の大きさ | 方式 | Blender |
|---|---|---|---|---|---|---|---|---|
| 1 | 3 | デッキの縁 | medium shot, eye-level（犬の目の高さ） | 35mm | slow push in（ごく少し） | 20% | F | A: CAM_01_19 |
| 2 | 4 | 家の全景 | extreme wide shot, slight low angle | 70mm | static | 点 | F | A: CAM_02_16 |
| 3 | 4 | 室内の棚 | close-up, slight high angle | 50mm | static | ヘルメットの端 | F | B: CAM_03_17 |
| 4 | 4 | デッキの縁・横 | medium shot, eye-level | 50mm | static | 25% | F（崩れたら R） | A: CAM_04 |
| 5 | 4 | 降下 | medium shot, eye-level | 35mm | 円盤と一緒に下降（犬は画面内で止まる） | 22% | R | A: CAM_05_15 |
| 6 | 4 | 森の底 | full shot, low angle | 24mm | slow tilt up（約25度） | 13% | F | C: CAM_06 |
| 7 | 4 | 根の橋の谷 | extreme wide shot, slight high angle | 24mm | slow push in | 5% | F | C: CAM_07_14 |
| 8 | 4 | 木漏れ日 | medium shot, eye-level | 50mm | static | 30% | F | なし |
| 9 | 4 | 遺跡の入口 | full shot, eye-level（犬の高さ） | 24mm | static | 12% | F | C: CAM_09 |
| 10 | 4 | 遺跡の通路 | wide shot, eye-level（犬の高さ） | 35mm | tracking shot（後ろから前へ） | 12% | F（崩れたら R） | D: CAM_10 |
| 11 | 4 | 遺跡の奥の床 | close-up（マクロ）, low angle | 85〜100mm | static | 顔 40% | F | なし |
| 12 | 4 | 同じ床 | medium shot, eye-level | 50mm | static | 35% | F | なし |
| 13 | 5 | 大広間 | extreme wide shot, low angle | 24mm | slow tilt up（約20度） | 6% | R | D: CAM_13 |
| 14 | 4 | 根の橋の谷（夕方） | extreme wide shot, slight high angle | 24mm | static | 5→8% | F | C: CAM_07_14 |
| 15 | 4 | 上昇 | medium shot, eye-level | 35mm | 円盤と一緒に上昇 | 22% | R | A: CAM_05_15 |
| 16 | 4 | 家の全景（夕暮れ） | extreme wide shot, slight low angle | 70mm | static | 見えない | F | A: CAM_02_16 |
| 17 | 4 | 室内の棚（夕暮れ） | close-up, slight high angle | 50mm | static | ヘルメットの端 | F | B: CAM_03_17 |
| 18 | 4 | 室内・肩越し | medium shot, eye-level | 35mm | slow push in | 手前 45% | F | B: CAM_18 |
| 19 | 4 | デッキの縁（夕暮れ） | medium shot, eye-level | 35mm | slow push in（ごく少し） | 20% | F | A: CAM_01_19 |

**画面の向きの決まり（つなぎの軸）**
- 外のデッキでは、犬は**右を向く**（#1・#4・#5・#15・#19）。右上に青い星があるので、視線が星へ向かう。
- 出かけるときは**奥へ**（#7・#9・#10 は後ろ姿）、帰るときは**手前へ**（#14 は正面寄り）。
- 降下は「葉が下から上へ流れる」（#5）、上昇は「葉が上から下へ流れる」（#15）。
- 種は、浮いてからは犬の**画面の左側**、ヘルメットの高さに付いてくる（#13 の終わり・#14・#15）。

---

## 4. 参照の計画

### 4-1. Blender で組むショット
`blender-composition-builder` スキルで、色分けの構図を作ることを提案する（Blender の作業はユーザーの判断で始める）。4つのシーンを作り、カメラを共有する。

| シーン | 中身 | カメラ（共有） | 優先度 |
|---|---|---|---|
| A: 家の外 | デッキ、ドーム、丸窓、腰壁、昇降機と灯り、茎とがく、下の葉の海と霧の層、青い星 | CAM_01_19（#1・#19）、CAM_02_16（#2・#16）、CAM_04（#4）、CAM_05_15（#5・#15、アニメーション付き） | 必須 |
| B: 室内 | 丸窓、弧の棚、くぼみ4つ、おみやげ3つ、ヘルメットの代わりの透明な球 | CAM_03_17（#3・#17）、CAM_18（#18） | 必須（#18 は推奨） |
| C: 森の底と谷 | 巨大な葉と茎、苔の床、根の橋、遠くのアーチ、手前の葉1枚、入口のアーチと段 | CAM_06（#6）、CAM_07_14（#7・#14）、CAM_09（#9） | 推奨（#7/#14 は必須寄り。同じカメラを共有するため） |
| D: 遺跡の中 | 通路の柱の列、大広間、天井の穴、光の柱、種の粒子 | CAM_10（#10）、CAM_13（#13、アニメーション付き） | #13 は必須、#10 は推奨 |

**大きさ（Blender の単位 1 = 1m）**
- 犬の箱: 幅0.25 × 長さ0.45 × 高さ0.40（座った頭の高さ）。立った姿は長さ0.55 × 高さ0.45。
- ドームの高さ 2.0、デッキの直径 4.8、茎の太さ 2.4、茎の高さ（森の天井から）120 以上、円盤の直径 0.8、腰壁の高さ 0.25。
- 丸窓の直径 0.9（下端は床から0.45）。棚の上面は床から0.35、くぼみの直径 0.10、種の直径 0.08。
- 葉1枚 長さ 10〜15、遺跡のアーチの高さ 8 以上、通路の柱の高さ 6・間隔 3、大広間の高さ 40 以上、天井の穴の直径 8。

**色と実物の対応表**（参照動画と一緒にプロンプトに書く）
| 色 | 実物 |
|---|---|
| 赤 | 犬 |
| 白 | ドームの小屋・デッキ |
| 橙（発光） | 丸窓、昇降機の灯り |
| 黄（輪） | 昇降機の円盤 |
| 緑 | 茎 |
| 水色 | 巨大な葉 |
| 灰 | 遺跡の石 |
| 黄（発光する粒） | 光る種（のぼるもの） |
| 赤紫（発光する粒） | 犬のそばに残る種 |
| 白（半透明の柱） | 光の柱 |
| 青（円） | 青い星 |

**参照動画を書き出すショット**: #5、#13、#15（必須）。#4、#10 は予備（F が崩れたときに使う）。

### 4-2. 前のショットのコマを使うショット
連鎖生成（最後のコマをそのまま次の動画の最初のフレームにする）はしない。下の使い方に限る。使うコマは、取り出したらすぐにドライブの `frames/` に入れる。入れていなければ、次のショットを始める前に入れる。

| 使う先 | もとのコマ | 使い方 |
|---|---|---|
| #17 の1枚目 | #3 の**最後のコマ**（ヘルメットが入り、空いたくぼみを見ている） | 編集のもと。窓の外を夕暮れにして、空いたくぼみの上に種を足す |
| #18 の1枚目 | #17 の**最後のコマ**（4つの光が並ぶ） | 参照画像。棚の4つの光の並びと見た目をそろえる |
| #12 の1枚目 | #11 の**最後のコマ** | 参照画像。苔・種・顔・光をそろえる |
| #13・#14・#15・#17 | #12 の**最後のコマ**（浮いた種） | 参照画像。種の見た目・光の強さをそろえる |
| #15 | #14 の**最後のコマ** | 参照画像。種の位置（犬の左、ヘルメットの高さ）と夕方の色 |
| #5 | #4 の**最初のコマ** | 参照画像。円盤に座った犬の姿勢・向き |
| #1 の確認 | #19 の**最後のコマ** | ループのつなぎ目の色合わせ。#1 の1枚目と並べ、違えば編集で色を合わせる（必要なら #1 の1枚目を直す） |
| #19 の1枚目 | #1 の**1枚目** | 編集のもと（同じカメラ）。時間を夕暮れにし、頭を水平にする |
| #16 の1枚目 | #2 の**1枚目** | 編集のもと（同じカメラ）。時間を夕暮れにし、昇降機の灯りを縁の少し下へ |

---

## 5. ショットごとの絵コンテ

各ショットの「画像」は1枚目の画像のプロンプト、「動画」は image-to-video（R 方式は参照動画つき）のプロンプト。英語で使い、日本語の訳を添える。

---

### #1（0:00–0:03, 3秒）フック: デッキの縁、夜明け前
- **方式**: F。Blender A の CAM_01_19 の構図から1枚目を作る。生成は最短の長さで、3秒使う。
- **構図**:
  - 前景: デッキの床（淡い灰色の石の板）が画面の下 18%。腰壁が左下から右へ、y 70〜75% を横切る。
  - 中景: 犬が x 58% を中心に、y 60〜80%（高さ 20%）に座る。3/4 の後ろ姿で右を向く。昇降機の小さな灯りが右端（x 92%, y 72%）の腰壁の上に。
  - 左: ドームの小屋が x 0〜35%、y 20〜75%（左端で切れる）。丸窓は x 18%, y 45% に暖色で光る。見え方の高さは犬の約3倍。窓の中の棚は見せない。
  - 背景: 腰壁の向こう、はるか下に巨大な葉の海と霧（y 55〜68%、地平線は y 55%）。空の右上（x 80%, y 14%）に青い星。
- **カメラ**: 35mm、高さは犬の頭の高さ（約0.45m）、水平（上へ2度ほど）。slow push in、3秒で画面の約5%寄る。
- **被写体の動き**: 座ったまま、頭をゆっくり右上の空へ上げる。体と足は動かさない。
- **光と色**: 日の出前の薄明。空の冷たい光が右から、窓の暖かい光が左後ろから入り、ヘルメットの左の縁と真鍮のリングに暖色が乗る。
- **つなぎ**: 前は #19（ループ。同じカメラ、同じ配色、頭は下向きから）。後ろは #2（家の全景へ引く。窓は左、灯りは右で同じ）。
- **1枚目で決めるもの**: 犬の位置・大きさ・向き・頭の高さ（少し下げて遠くを見る）、ドームと窓の位置、地平線の高さ、星の位置、色の配分。
- **動画で動かすもの**: 犬の頭（上げる）、カメラの前進（ごく少し）、はるか下の霧。
- **参照**: キャラクターシート、家の参照、Blender の CAM_01_19 の画。後で #19 の最後のコマと色を合わせる。
- **画像**:
  ```
  [REFS] [DOG] It sits calmly on the rim of the deck of [HOUSE], seen from behind in a three-quarter view, facing right toward the open sky, its head slightly lowered, gazing into the distance. Medium shot from a low camera at the dog's head height, 35mm lens, level. The dome hut fills the left edge of the frame, its single round window glowing warm. Beyond the low wall, far below, a sea of colossal translucent leaves fades into mist. [PLANET] Blue hour before dawn: cool sky light from the right, warm window light rimming the left edge of the helmet. [STYLE] Only one window. [NEG]
  ```
  訳: デッキの縁に座る犬を3/4の後ろ姿で。右の空を向き、頭は少し下げて遠くを見る。犬の頭の高さの低いカメラ、35mm、水平。左端にドーム、丸窓が暖かく光る。腰壁の向こう、はるか下に巨大な半透明の葉の海が霧に消える。右上に青い星。夜明け前の薄明、右から冷たい空の光、左から窓の暖色がヘルメットの縁に。窓は1つだけ。
- **動画**:
  ```
  The dog slowly raises its head to look up at the sky toward the upper right; its body and paws stay still. Slow push in, very slight. Mist drifts slowly far below. Blue hour before dawn, warm window glow on the left. Calm and quiet. [KEEP] [NEG]
  ```
  訳: 犬がゆっくり頭を上げて右上の空を見る。体と足は動かない。ごくわずかなゆっくりした前進。はるか下で霧がゆっくり流れる。夜明け前の薄明、左に窓の暖色。静か。

---

### #2（0:03–0:07, 4秒）家の全景
- **方式**: F。Blender A の CAM_02_16。
- **構図**:
  - 茎が x 45% あたりを縦に貫く（上は家、下は霧へ）。
  - デッキとドームが y 25〜30% に。デッキの幅は画面の幅の約15%。ドームの左寄りに丸窓の暖色の点、デッキの右の縁に昇降機の灯りの点。犬はデッキの右の縁の小さな影（#1 と同じ位置）。
  - y 60% から下は濃い霧。y 75〜100% に巨大な葉の海の頭が霧から出る。
  - 右上（x 82%, y 10%）に青い星。上半分は青い空のグラデーション。
- **カメラ**: 70mm前後の望遠寄りで、約150m離れた位置から。デッキより少し低い位置から、わずかに見上げる（slight low angle）。static（locked off）。望遠にするのは、茎がゆがまず、まっすぐ立つため。
- **被写体の動き**: 霧がゆっくり右へ流れる。家・灯り・星は動かない。
- **光と色**: #1 と同じ薄明。暖色は窓と灯りの2点だけ。
- **つなぎ**: #1 から引きへのハードカット。窓は左、灯りは右。後ろは #3（室内へ）。#16 と同じカメラ。
- **1枚目で決めるもの**: 家のシルエットと大きさ、茎の位置、2つの灯りの位置、霧の層の高さ、星。
- **動画で動かすもの**: 霧だけ（シネマグラフ）。
- **参照**: 家の参照、Blender の CAM_02_16 の画。この1枚目は #16 の1枚目のもとになる。
- **画像**:
  ```
  [REFS] Extreme wide shot of [HOUSE] standing alone above [WORLD]. The stem rises vertically through the frame slightly left of center; the deck and dome sit in the upper third, small, about one seventh of the frame width. The warm round window shows on the left of the dome and the small rim lamp on the right: two tiny points of warm light. A tiny dark figure of the dog sits on the right edge of the deck. Below, the stem fades into thick mist above the tops of colossal leaves far below. [PLANET] Blue hour before dawn. Long lens from far away, slight low angle, no distortion. [STYLE] Only one window. [NEG]
  ```
  訳: 異星の上に1本だけ立つ家の超引き。茎は中央やや左を縦に。デッキとドームは上の3分の1に小さく（画面の幅の約7分の1）。ドームの左に窓、縁の右に灯りの2つの暖色の点。デッキの右の縁に小さな犬の影。下で茎は濃い霧に消え、はるか下に巨大な葉の頭。右上に青い星。夜明け前。遠くから望遠、わずかに見上げ、ゆがみなし。
- **動画**:
  ```
  Static camera, locked off. The scene is still; only the mist below the deck drifts slowly to the right, and the leaf tops far below sway very slightly. Blue hour before dawn. Quiet and vast. [KEEP] [NEG]
  ```
  訳: カメラ固定。画面は静止し、デッキの下の霧だけがゆっくり右へ流れ、はるか下の葉の頭がわずかに揺れる。夜明け前。静かで広大。

---

### #3（0:07–0:11, 4秒）室内の棚と、空いた場所
- **方式**: F。Blender B の CAM_03_17。
- **構図**:
  - 下半分: 弧の棚が x 5〜95%、y 55〜68% に横たわる（ゆるく手前に弧を描く）。くぼみ4つの中心は x 18%・38%・58%・78%。おみやげはそれぞれ画面の幅の約8%。右端（x 78%）が空き。
  - 上半分: 丸窓の下の部分（y 10〜50%）。窓の外は夜明けの青、窓の中の右上（x 70%, y 20%）に青い星。
  - 手前の右端: ヘルメットのドームの縁が、x 92〜100% にぼけて入っている。
- **カメラ**: 50mm、棚の高さ（約0.40m）から10度ほど見下ろす。浅い被写界深度（ピントは棚）。static。
- **被写体の動き**: ヘルメットのドームが右端からゆっくり入ってくる（犬が空いたくぼみの方へ顔を向ける）。ドームにおみやげの光が映る。
- **光と色**: 室内は暖色（電球色）。おみやげがやわらかく光る（葉は青緑、石は白いきらめき、殻は真珠色）。窓の外は青。
- **つなぎ**: #2（外の引き）から室内の寄りへ。後ろは #4（外の横の画）。**この最後のコマは #17 の1枚目のもと**になるので、ヘルメットが右から入ったところで終わる画を確保する。
- **1枚目で決めるもの**: くぼみ4つの位置、おみやげ3つの見た目と並び、空いたくぼみ、窓と星、ヘルメットの端の位置。
- **動画で動かすもの**: ヘルメット（右から入る）、ドームへの映り込み。
- **参照**: 小物シート、Blender の CAM_03_17 の画。キャラクターシートはヘルメットの見た目だけに使う。
- **画像**:
  ```
  Image 1 = props sheet (shelf, hollows, souvenirs only). Image 2 = dog character sheet (helmet only). Image 3 = Blender layout render (composition and camera only; ignore its flat colors). Ignore anything else. Close-up inside the dome hut, warm amber interior. [SHELF] The souvenirs glow softly. Above, the lower part of the round window shows the blue dawn sky, with the small pale-blue planet at the window's upper right. At the right edge of the frame, out of focus, the curved edge of a clear glass dome helmet just enters. 50mm lens, eye level with the shelf, looking slightly down, shallow depth of field. [STYLE] [NEG]
  ```
  訳: ドームの小屋の中の寄り、暖色の室内。窓の下の弧の棚にくぼみ4つ、左から光る葉のかけら・透明な石・真珠色の巻き貝・右端は空き。おみやげはやわらかく光る。上に丸窓の下の部分、夜明けの青い空、窓の右上に青い星。右端に、ぼけた透明なヘルメットの縁が入る。50mm、棚の高さから少し見下ろし、浅い被写界深度。
- **動画**:
  ```
  The clear helmet dome slowly moves in from the right edge toward the empty hollow, as the dog turns its head to look at it; the glow of the souvenirs reflects softly on the glass. Static camera. Warm interior light, blue dawn outside the window. Very subtle motion. The shelf, the three souvenirs and the empty hollow stay exactly as in the first frame. [NEG]
  ```
  訳: 透明なヘルメットが右端から空いたくぼみの方へゆっくり入ってくる（犬が顔を向ける）。おみやげの光がガラスにやわらかく映る。カメラ固定。室内は暖色、窓の外は夜明けの青。ごく穏やかな動き。棚・おみやげ3つ・空いたくぼみは最初のフレームのまま。

---

### #4（0:11–0:15, 4秒）昇降機で降りる
- **方式**: F。崩れたら R（Blender A の CAM_04 で、円盤と犬の箱が一緒に下がる参照動画）。
- **構図**:
  - 空が上の約60%。
  - デッキの右の縁（腰壁）が y 78% を水平に走る。縁の左の奥に、ドームの側面がぼけて見える（x 0〜40%, y 40〜78%）。
  - 犬は昇降機の円盤に座り、x 62%、y 55〜80%（高さ 25%）。真横の姿で右を向き、外を見下ろす。円盤の横に暖色の灯り（x 75%, y 76%）。
  - y 80〜100%: デッキの下のがくの面と、細い真鍮のレール。はるか下に霧。
- **カメラ**: 50mm、デッキの高さで、縁の外側（空中）約3mから。水平。static。
- **被写体の動き**: 円盤が犬を乗せたまま、まっすぐゆっくり下へ沈み、画面の下へ出ていく。犬は動かない。最後に、縁・切り欠き・灯り・空が残る。
- **光と色**: 夜明けの青。灯りの暖色が円盤の真鍮に映る。
- **つなぎ**: 犬は右向き（#1 と同じ）。下へ出る → #5 で画面の中央に下降中の犬。向きと下へ動く方向がつながる。
- **1枚目で決めるもの**: 円盤と犬の位置・姿勢、縁の高さ、灯り。
- **動画で動かすもの**: 円盤＋犬の下降だけ。
- **参照**: キャラクターシート、家の参照、小物シート（円盤）、Blender の CAM_04 の画。この1枚目は #5 の参照画像にもなる。
- **画像**:
  ```
  [REFS] Side view, medium shot, of the right rim of the deck of [HOUSE] against the blue dawn sky. [DOG] It sits upright on the brass-rimmed elevator disc set into a notch in the rim, in profile, facing right, looking out and down. The low wall runs horizontally across the lower part of the frame; the curved side of the dome hut is soft in the background on the left; the small warm lamp glows on the rim beside the disc. Below the rim, the deck's underside curves away, and mist lies far below. Camera level with the deck, just outside it, 50mm lens. [STYLE] [NEG]
  ```
  訳: 夜明けの青い空を背に、デッキの右の縁を横から中景で。犬は縁の切り欠きにある真鍮の縁の円盤に座り、真横で右を向き、外を見下ろす。腰壁が画面の下の方を水平に走り、左奥にドームの側面がぼける。円盤の横に小さな暖色の灯り。縁の下はデッキの裏の曲面、はるか下に霧。デッキの高さ、縁のすぐ外から、50mm。
- **動画**:
  ```
  The elevator disc slowly sinks straight down below the rim, carrying the seated dog as one rigid piece, and leaves the bottom of the frame. Static camera, locked off. The rim, the lamp and the sky remain. Blue hour before dawn. Smooth and calm. [NEG]
  ```
  訳: 円盤が、座った犬ごと一体のまま、縁の下へまっすぐゆっくり沈み、画面の下へ出ていく。カメラ固定。縁・灯り・空が残る。夜明け前。滑らかで落ち着いた動き。

---

### #5（0:15–0:19, 4秒）葉の層を抜けて降りる
- **方式**: R。Blender A の CAM_05_15（カメラが円盤と同じ速さで下降する参照動画）。#15 は同じシーンを逆再生に近い形で使う。
- **構図**:
  - 犬は円盤に座り、画面の中央（x 50%, y 50〜72%、高さ 22%）。真横で右を向く。
  - 左 x 0〜30%: 巨大な茎の表面（半透明の青緑）と、細い真鍮のレール。
  - 奥と手前を、巨大な葉が重なって通り過ぎる（手前の葉は大きくぼける）。
- **カメラ**: 35mm、犬の高さ、水平。円盤と一緒に下降。4秒で、葉が画面の高さの約1.5倍ぶん流れる速さ。
- **被写体の動き**: 犬と円盤は画面の中で止まっている。葉が**下から上へ**流れる（降りているので、下にあるものが上へ上がってくる）。
- **光と色**: 降りるにつれて、夜明けの青 → 青緑、白い光の筋が上から差すようになる。
- **つなぎ**: #4 で下へ出た犬が、同じ右向きで画面の中央に。後ろは #6（森の底）。
- **1枚目（参照画像）で決めるもの**: 犬の姿勢と向き、茎とレールの位置、葉の見た目、終わりの色（青緑）。
- **動画で動かすもの**: 背景の葉の流れ（参照動画）、光の移り変わり。
- **参照**: キャラクターシート、#4 の最初のコマ（姿勢）、このショットの静止画、参照動画。
- **画像（参照画像用の静止画）**:
  ```
  Image 1 = dog character sheet. Image 2 = first frame of the previous elevator shot (pose and disc only). Image 3 = Blender layout render (composition only; ignore its flat colors). Ignore anything else. [DOG] It sits in profile on a small brass-rimmed elevator disc, facing right, centered in the frame, beside a colossal semi-translucent blue-green stem on the left with a slim brass rail. Colossal translucent leaves are layered above and below, some soft in the foreground. Blue-green light with white shafts from above. Medium shot, 35mm lens, level. [STYLE] [NEG]
  ```
  訳: 犬が小さな真鍮の縁の円盤に真横で座り、右を向く。画面の中央。左に巨大な半透明の青緑の茎と細い真鍮のレール。上下に巨大な半透明の葉が重なり、手前はぼける。青緑の光に、上から白い光の筋。中景、35mm、水平。
- **動画（参照動画つき）**:
  ```
  Image 1 = dog character sheet. Image 2 = still of this shot (environment, light and colors). Follow the reference video for all camera and object motion. In the reference video: red = the dog, yellow ring = the disc, green = the stem, light blue = the leaves. [DOG] It sits in profile on the disc, facing right. The camera descends together with the disc, so the dog and the disc stay fixed in the center of the frame while the colossal translucent leaves rise past from the bottom of the frame to the top. As they descend, the light gradually turns from dawn blue to blue-green with white shafts from above. Smooth and calm. [NEG]
  ```
  訳: 動きはすべて参照動画に従う（赤=犬、黄色の輪=円盤、緑=茎、水色=葉）。犬は円盤に真横で座り右を向く。カメラは円盤と一緒に下降し、犬と円盤は画面の中央に止まったまま、巨大な葉が画面の下から上へ通り過ぎる。降りるにつれて、光は夜明けの青から、上から白い光の筋が差す青緑へ、だんだん変わる。滑らかで落ち着いた動き。

---

### #6（0:19–0:23, 4秒）森の底で見上げる
- **方式**: F。Blender C の CAM_06。
- **構図**:
  - 前景: 苔の床（y 85〜100%）。小さな光の粒がいくつか。
  - 中景: 犬が x 50%、y 72〜85%（高さ 13%）に立つ。3/4 の後ろ姿で、奥（やや左）を向き、頭を少し上げている。
  - 背景・上: 巨大な半透明の葉と茎が画面の上端を越えて伸びる。葉1枚（犬の約30倍）が x 0〜70%、y 15〜40% に頭上をアーチ状に覆う。左上から白い光の筋が霧を通って斜めに落ちる。
- **カメラ**: 24mm、地面から約0.2m、上へ10度。slow tilt up で、4秒で約25度上へ（終わりに犬は画面の下の端近くに残る）。
- **被写体の動き**: カメラのティルトが主。犬は頭をゆっくり上げる（わずか）。
- **光と色**: 昼の青緑。左上からの白い光。霧で奥を薄く。
- **つなぎ**: #5 の終わりの青緑の光を引き継ぐ。下降の終わり → 地面で見上げる。後ろは #7（奥へ歩き出す）。
- **1枚目で決めるもの**: 犬と頭上の葉の大きさの比、光の筋の向き、霧の濃さ。
- **動画で動かすもの**: カメラのティルト、犬の頭、光の粒。
- **参照**: キャラクターシート、Blender の CAM_06 の画。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Low angle full shot on the forest floor of [WORLD]. [DOG] It stands on soft moss in the lower third, seen from behind in a three-quarter view, facing into the distance slightly left, head slightly raised. Behind and above it, colossal semi-translucent leaves and stems rise past the top of the frame; one leaf blade, about thirty times the dog's size, arches overhead. White shafts of light fall from the upper left through the mist; tiny glowing motes drift. Camera 20 cm above the ground, 24mm lens. Blue-green daylight. [STYLE] [NEG]
  ```
  訳: 異星の森の底を低いアングルの全身で。犬は下の3分の1の苔の上に立ち、3/4の後ろ姿で奥（やや左）を向き、頭を少し上げる。背後と頭上に巨大な半透明の葉と茎が画面の上端を越えて伸び、犬の約30倍の葉が頭上を覆う。左上から白い光の筋が霧を通って落ち、小さな光の粒が漂う。地面から20cm、24mm。青緑の昼の光。
- **動画**:
  ```
  Slow tilt up from the dog toward the colossal leaves overhead, while the dog slowly lifts its head to look up. Tiny glowing motes drift slowly upward. White light shafts from the upper left, blue-green daylight. Calm, awe. [KEEP] [NEG]
  ```
  訳: 犬から頭上の巨大な葉へ、ゆっくりティルトアップ。犬はゆっくり頭を上げて見上げる。光の粒がゆっくり上へ漂う。左上から白い光の筋、青緑の昼の光。静かな畏れ。

---

### #7（0:23–0:27, 4秒）根の橋の谷を奥へ
- **方式**: F。Blender C の CAM_07_14（#14 と共有）。崩れたら R（犬の箱が根の上を奥へ進む参照動画）。
- **構図**:
  - 前景: 中くらいの半透明の葉1枚が左下（x 0〜35%, y 70〜100%）にぼけて入る（大きさの基準）。
  - 中景: 巨大な根が橋のように何本も重なる谷。主の根が画面の下の中央から奥のアーチへ伸びる。犬は x 50%、y 62〜67%（高さ 5%）、後ろ姿。
  - 背景: 霧にかすむ石のアーチ（遺跡）が x 50%、y 30〜50%。
- **カメラ**: 24mm、根の上約1.5m（犬の約4倍の高さ）、8度ほど見下ろす（slight high angle）。slow push in、4秒で約2m前へ。
- **被写体の動き**: 犬が根の上を奥へゆっくり歩く（小さいので脚の細部は見えない）。
- **光と色**: 昼の青緑、白いもや。光は左上から。
- **つなぎ**: 出かける方向 = 奥へ。#14 は同じカメラで、手前へ戻る。後ろは #8。
- **1枚目で決めるもの**: 根の橋の形、犬の位置と大きさ、アーチの位置、手前の葉。**#14 の1枚目と同じ配置**にするため、Blender の画を共通にする。
- **動画で動かすもの**: 犬の歩き、カメラの前進、霧。
- **参照**: キャラクターシート、Blender の CAM_07_14 の画。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Extreme wide shot of a valley where colossal roots cross like bridges, in [WORLD]. [DOG] It is tiny, in the lower center, standing on the main root, seen from behind, facing away toward a mist-veiled ancient stone arch far ahead in the center of the frame. A medium-sized translucent leaf fills the lower left foreground, out of focus. Hazy daylight from the upper left, blue-green and white. 24mm lens, slight high angle. [STYLE] [NEG]
  ```
  訳: 巨大な根が橋のように重なる谷の超引き。犬は画面の下の中央に小さく、主の根の上に後ろ姿で立ち、奥の中央の、霧にかすむ古い石のアーチの方を向く。左下の手前に中くらいの半透明の葉がぼけて入る。左上からのもやのかかった昼の光、青緑と白。24mm、わずかに見下ろす。
- **動画**:
  ```
  The tiny dog walks slowly away along the root toward the distant stone arch. Slow push in. Mist drifts slowly between the roots. Soft hazy daylight, blue-green palette. Calm. [KEEP] [NEG]
  ```
  訳: 小さな犬が、根の上を奥の石のアーチへ向かってゆっくり歩いていく。ゆっくり前進。根の間を霧がゆっくり流れる。やわらかいもやの昼の光、青緑。静か。

---

### #8（0:27–0:31, 4秒）漂う光の粒
- **方式**: F。Blender なし。
- **構図**:
  - 犬が x 45%、y 50〜80%（高さ 30%）に苔の上で座る。3/4 の横顔で右を向き、ドーム越しに顔が見える。
  - 周りに綿毛のような光の粒が6〜10個（大きさは種より小さい）。1つがヘルメットのガラスに映る。
  - 背景: 巨大な葉の青緑のぼけ、木漏れ日。
- **カメラ**: 50mm、犬の目の高さ（約0.35m）、水平。static。浅い被写界深度。
- **被写体の動き**: 光の粒がゆっくり上へ漂い、犬が頭をゆっくり上へ向けて追う。
- **光と色**: 昼。左上からのまだらな白い光。青緑。
- **つなぎ**: 犬は右向き（#1 と同じ向きの横顔）。「重力が弱い」の前ふりで、#12 の浮く種につながる。尺を詰めるときに抜ける候補。
- **1枚目で決めるもの**: 粒の数と位置、犬の顔の向き、背景のぼけ。
- **動画で動かすもの**: 粒（上へ）、犬の頭。
- **参照**: キャラクターシート。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, suit and helmet only). Ignore anything else. Medium shot in a sunlit clearing of [WORLD]. [DOG] It sits on moss, in a three-quarter profile facing right, its face visible through the clear dome. Around it, six to ten fluffy glowing motes like dandelion seeds float in the air; one mote is reflected on the helmet glass. Dappled white sunlight from the upper left; soft blue-green bokeh of giant leaves behind. 50mm lens, eye level with the dog, shallow depth of field. [STYLE] [NEG]
  ```
  訳: 異星の木漏れ日の空き地の中景。犬は苔の上に座り、右向きの3/4の横顔、透明なドーム越しに顔が見える。周りに綿毛のような光の粒が6〜10個浮かび、1つがヘルメットのガラスに映る。左上からまだらな白い日の光、背景は巨大な葉の青緑のぼけ。50mm、犬の目の高さ、浅い被写界深度。
- **動画**:
  ```
  The glowing motes float slowly upward, and the dog slowly turns its head up to follow them. Static camera. Dappled daylight. Very gentle, weightless. [KEEP] [NEG]
  ```
  訳: 光の粒がゆっくり上へ漂い、犬がゆっくり頭を上へ向けて追う。カメラ固定。まだらな昼の光。ごく穏やか、重さのない感じ。

---

### #9（0:31–0:35, 4秒）遺跡の入口
- **方式**: F。Blender C の CAM_09。
- **構図**:
  - 苔むした巨大な石のアーチが画面の中央（x 15〜85%, y 5〜80%）。犬の20倍以上の高さ。中から琥珀色の光が漏れる。
  - アーチと犬の間に、苔むした石の段（1段は犬の高さくらい。大きさの基準）。
  - 犬は後ろ姿で座り、x 50%、y 74〜86%（高さ 12%）。犬はアーチより手前にいる。
  - 画面の端は青緑の昼の光が残る。
- **カメラ**: 24mm、犬の頭の高さ（約0.4m）、水平〜わずかに見上げる。static。
- **被写体の動き**: 犬が頭を少しだけ傾ける。琥珀の光の中でちりがゆっくり漂う。
- **光と色**: 昼の青緑（外）と琥珀（中）の境目。琥珀の光が犬の輪郭を縁取る（逆光）。
- **つなぎ**: #7 で奥に見えていたアーチに着いた。後ろ姿・奥向きが続く。後ろは #10（中へ）。
- **1枚目で決めるもの**: アーチと犬の大きさの比、段、青緑と琥珀の配分。
- **動画で動かすもの**: 犬の頭（わずか）、ちり。
- **参照**: キャラクターシート、Blender の CAM_09 の画。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Full shot at the entrance of ancient ruins in [WORLD]. A colossal mossy stone arch, more than twenty times the dog's height, fills the center of the frame; warm amber light glows from inside. Worn plain stone, no carvings, no symbols. Mossy stone steps lie between the dog and the arch. [DOG] It sits in the lower center in front of the steps, seen from behind, small against the arch, rim-lit in amber. Blue-green daylight at the edges of the frame, amber in the center. 24mm lens, camera at the dog's head height, level. [STYLE] [NEG]
  ```
  訳: 異星の古い遺跡の入口の全身。犬の20倍以上の高さの、苔むした巨大な石のアーチが画面の中央を占め、中から暖かい琥珀色の光。風化した無地の石、彫刻や記号はなし。犬とアーチの間に苔むした石の段。犬は下の中央、段の手前に後ろ姿で座り、アーチに比べて小さく、輪郭が琥珀色に光る。画面の端は青緑の昼の光、中央は琥珀。24mm、犬の頭の高さ、水平。
- **動画**:
  ```
  The dog slowly tilts its head slightly to one side. Static camera, locked off. Dust motes drift slowly in the amber light from the arch. Hushed, solemn. [KEEP] [NEG]
  ```
  訳: 犬がゆっくり、少しだけ頭を傾ける。カメラ固定。アーチからの琥珀の光の中を、ちりがゆっくり漂う。静かで厳か。

---

### #10（0:35–0:39, 4秒）遺跡の長い通路
- **方式**: F。崩れたら R（Blender D の CAM_10。犬の箱とカメラが同じ速さで進む参照動画）。
- **構図**:
  - 一点透視。左右に巨大な無地の石の柱の列が奥へ並ぶ。消失点は x 50%, y 45%。奥の突き当たりに琥珀色の光。
  - 犬は x 50%、y 65〜78%（高さ 12%）、後ろ姿で奥へ歩く。
  - 床は磨かれた石に苔の筋。琥珀のもや。
- **カメラ**: 35mm、犬の頭の高さ、犬の約1.2m後ろ。tracking shot（犬と同じ速さで前へ。犬の大きさは変わらない）。
- **被写体の動き**: 犬が奥へゆっくり歩く。
- **光と色**: 琥珀。奥から逆光、柱の影が手前へ伸びる。
- **つなぎ**: #9 のアーチの中へ。奥へ向かう後ろ姿が続く。後ろは #11（奥で見つける）。
- **1枚目で決めるもの**: 柱の列、消失点、犬の位置、光の向き。
- **動画で動かすもの**: 犬の歩き、カメラの追従。
- **参照**: キャラクターシート、Blender の CAM_10 の画。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Wide shot down a long corridor inside ancient ruins: rows of colossal plain stone pillars on both sides recede toward a warm amber glow at the far end, in symmetric one-point perspective. No carvings, no symbols. [DOG] It is small, in the center of the lower third, seen from behind, walking away. Polished stone floor with lines of moss, soft amber haze, long shadows of the pillars toward the camera. 35mm lens, camera low behind the dog at its head height. [STYLE] [NEG]
  ```
  訳: 古い遺跡の中の長い通路の引き。左右に巨大な無地の石の柱の列が、奥の暖かい琥珀色の光へ向かって並ぶ、左右対称の一点透視。彫刻や記号はなし。犬は下の3分の1の中央に小さく、後ろ姿で奥へ歩く。苔の筋のある磨かれた石の床、やわらかい琥珀のもや、柱の長い影が手前へ。35mm、犬のすぐ後ろ、犬の頭の高さ。
- **動画**:
  ```
  The dog walks slowly away down the corridor; the camera tracks slowly forward behind it at the same pace, keeping the dog the same size in the frame. Amber light ahead. Quiet, reverent. [KEEP] [NEG]
  ```
  訳: 犬が通路の奥へゆっくり歩き、カメラは同じ速さで後ろからゆっくり付いていく（犬の大きさは変わらない）。前方に琥珀の光。静かで敬虔。

---

### #11（0:39–0:43, 4秒）光る種を見つける
- **方式**: F。Blender なし。
- **構図**:
  - 種が x 45%、y 70% の苔の上（直径は画面の幅の約12%）。
  - ヘルメットのドームが右上から近づいた状態で入っている（y 15〜55%）。ドーム越しに柴犬の顔が 3/4 の角度で見え、目と黒い鼻が種を見下ろす。
  - ガラスへの映り込みは、種の光1つだけ。背景は暗い琥珀のぼけ。
- **カメラ**: 85〜100mm のマクロ、苔から約0.1m、20度ほど見下ろす。static。非常に浅い被写界深度（ピントは種と犬の鼻先）。
- **被写体の動き**: 犬が鼻先をゆっくり種へ近づけ、そっと嗅ぐ（小さな動き）。種がゆっくり明滅する。
- **光と色**: 種の金色の光が下から顔を照らす。周りは琥珀の暗がり。
- **つなぎ**: 犬の頭は右上から左下へ向く。#12 で犬は画面の右、種は左にいて、向きがそろう。後ろは #12。
- **1枚目で決めるもの**: 顔の角度、目と鼻のはっきりした見え方、種の見た目、映り込みの数。
- **動画で動かすもの**: 犬の鼻先（わずか）、種の明滅。
- **参照**: キャラクターシート（顔の正面・3/4 を特に）、小物シート（種）。最後のコマを `frames/` に入れ、#12 の参照にする。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, face, suit and helmet only). Image 2 = props sheet (seed only). Ignore anything else. Macro close-up at floor level deep inside ancient ruins. [SEED] It rests on soft moss in the lower center. From the upper right, the dog's clear glass dome helmet leans in; through the glass, the Shiba Inu's face is clearly visible in a three-quarter view, its dark eyes and black nose looking down at the seed. The seed's golden glow lights the face from below and shows as one small reflection on the glass. Dark amber bokeh behind. 85mm macro lens, camera 10 cm above the moss, very shallow depth of field. [STYLE] [NEG]
  ```
  訳: 遺跡の奥、床の高さのマクロの寄り。手のひらほどの光る種が、下の中央のやわらかい苔の上に。右上から透明なヘルメットが近づき、ガラス越しに柴犬の顔が3/4の角度ではっきり見え、濃い目と黒い鼻が種を見下ろす。種の金色の光が下から顔を照らし、ガラスに小さく1つ映る。背景は暗い琥珀のぼけ。85mmマクロ、苔から10cm、非常に浅い被写界深度。
- **動画**:
  ```
  The dog slowly lowers its nose toward the seed and sniffs gently, a small movement. The seed pulses softly. Static camera. Warm golden underlight in amber darkness. Intimate, hushed. [KEEP] [NEG]
  ```
  訳: 犬がゆっくり鼻先を種へ下げて、そっと嗅ぐ（小さな動き）。種がやわらかく明滅する。カメラ固定。琥珀の暗がりに、下からの暖かい金色の光。親密で静か。

---

### #12（0:43–0:47, 4秒）種が浮き上がる
- **方式**: F。Blender なし。
- **構図**:
  - 犬が画面の右（x 62%、y 45〜80%、高さ 35%）に座る。3/4 の正面寄りで左を向き、ドーム越しに顔が見える。
  - 種は左（x 32%、y 75%）の苔の上、犬の少し前。浮いた後は x 32%、y 42%（犬の目の高さ）で漂う。
  - 背景: 琥珀の暗がり、奥に柱の影がぼける。
- **カメラ**: 50mm、犬の目の高さ（約0.3m）、水平。static。
- **被写体の動き**: 種がゆっくり苔から浮き上がり、犬の目の高さで止まって漂う（主の動き）。犬は目で追い、頭を少し傾ける。
- **光と色**: 琥珀。種の金色が犬の顔とドームに映る（映り込みは1つ）。
- **つなぎ**: #11 と同じ場所・同じ光。犬は右、種は左で、#11 の向きと合う。後ろは #13（大広間の引き）。最後のコマの種を、以後の種の見た目の基準にする。
- **1枚目で決めるもの**: 犬と種の位置関係、顔の角度、苔と光（#11 の最後のコマに合わせる）。
- **動画で動かすもの**: 種（浮き上がる）、犬の頭（わずか）。
- **参照**: キャラクターシート、#11 の最後のコマ。最後のコマを `frames/` に入れる（#13・#14・#15・#17 の種の参照）。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, face, suit and helmet only). Image 2 = last frame of the previous close-up (moss, seed, light and colors). Ignore anything else. Medium shot on the same mossy floor deep inside the ruins. [DOG] It sits on the right side of the frame in a three-quarter front view, facing left, its face visible through the dome. [SEED] It rests on the moss on the left, a little in front of the dog. Amber ambient light from behind, golden glow from the seed on the dog's face. 50mm lens, camera at the dog's eye level, level. [STYLE] [NEG]
  ```
  訳: 遺跡の奥の、同じ苔の床の中景。犬は画面の右に座り、3/4の正面寄りで左を向き、ドーム越しに顔が見える。光る種は左の苔の上、犬の少し前。後ろから琥珀の光、種の金色が犬の顔に。50mm、犬の目の高さ、水平。
- **動画**:
  ```
  The seed slowly lifts off the moss and floats up to the dog's eye level, where it hovers gently. The dog follows it with its eyes and tilts its head slightly. Static camera. Weightless, gentle. [KEEP] [NEG]
  ```
  訳: 種がゆっくり苔から浮き上がり、犬の目の高さまで漂って、そこでやさしく浮かぶ。犬は目で追い、頭を少し傾ける。カメラ固定。重さのない、やさしい動き。

---

### #13（0:47–0:52, 5秒）中盤の山: のぼっていく種
- **方式**: R。Blender D の CAM_13（ティルトと種の粒子の参照動画）。
- **構図（始まり）**:
  - 円い大広間。高さは犬の約100倍。床の中央に、天井の穴から淡い金色の光の柱が真下へ落ちる（x 50%、柱の幅は画面の幅の約20%）。
  - 犬は小さなシルエットで、x 50%、y 82〜90%（高さ 6%）、後ろ姿で座り見上げる。光の柱は犬の少し奥に落ちる。
  - 床のあちこちに光る種（参照動画では20〜30粒）。犬のヘルメットの左に1粒（残る種）。
  - 壁は琥珀の暗がり。
- **構図（終わり）**: ティルトアップで、天井の丸い穴が画面の上（y 10〜25%）に入る。犬は画面の下の端（y 90〜97%）に残る。
- **カメラ**: 24mm、床から約0.3m、上へ15度から始めて、5秒で約20度ティルトアップ。
- **被写体の動き**: 種が床から浮き上がり、光の柱に沿って、みな同じ向きに、同じゆっくりした速さで、まっすぐ上へのぼる。1粒だけ犬のそばに残る。犬は顔を上へ向けていく。
- **光と色**: 琥珀の広間に、淡い金白の光の柱。種の金色。いちばん明るいショット。
- **つなぎ**: #12 で浮いた種が、#13 の終わりに犬のそばに残る1粒になる（犬の左）。後ろは #14（帰り道、種は犬の左に付いてくる）。
- **1枚目（参照画像）で決めるもの**: 広間の高さと穴、光の柱の位置、犬の大きさ、種の数と分布。
- **動画で動かすもの**: ティルト、種ののぼり（参照動画）、犬の頭。
- **参照**: キャラクターシート、#12 の最後のコマ（種）、このショットの静止画、参照動画。
- **画像（参照画像用の静止画）**:
  ```
  Image 1 = dog character sheet (identity only). Image 2 = props sheet (seed only). Image 3 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Extreme wide shot, low angle, of a vast circular hall inside ancient ruins, about a hundred times taller than the dog. A round opening in the ceiling sends a single vertical column of pale gold light down to the floor. Dozens of small glowing seeds rest on the floor around it. [DOG] It is a tiny silhouette sitting at the bottom center, seen from behind, looking up; one glowing seed hovers beside the left side of its helmet. Amber walls, plain stone, no carvings. 24mm lens, camera near the floor. [STYLE] [NEG]
  ```
  訳: 遺跡の中の、犬の約100倍の高さの円い大広間の超引き、低いアングル。天井の丸い穴から、淡い金色の光の柱が1本、床へ真下に落ちる。周りの床に何十粒もの小さな光る種。犬は下の中央の小さなシルエットで、後ろ姿で座って見上げる。ヘルメットの左に光る種が1粒浮かぶ。琥珀の壁、無地の石、彫刻なし。24mm、床の近く。
- **動画（参照動画つき）**:
  ```
  Image 1 = dog character sheet. Image 2 = still of this hall (environment, light and colors). Image 3 = the floating seed (look only). Follow the reference video for all camera and object motion. In the reference video: red = the dog, yellow particles = the rising seeds, magenta = the one seed that stays, white column = the light, gray = the hall. The camera slowly tilts up from the tiny dog toward the round opening in the ceiling. Dozens of glowing seeds slowly rise from the floor, all in the same direction, straight up along the column of light toward the opening, at the same slow speed. One seed stays hovering beside the dog. The dog slowly turns its face upward. Amber hall, pale gold light. Serene, awe. [NEG]
  ```
  訳: 動きはすべて参照動画に従う（赤=犬、黄色の粒=のぼる種、赤紫=残る1粒、白い柱=光、灰=広間）。カメラは小さな犬から天井の丸い穴へゆっくりティルトアップ。何十粒もの光る種が床からゆっくり浮き上がり、みな同じ向きに、同じゆっくりした速さで、光の柱に沿ってまっすぐ穴へのぼる。1粒だけ犬のそばに残って浮かぶ。犬はゆっくり顔を上へ向ける。琥珀の広間、淡い金色の光。穏やかな畏れ。

---

### #14（0:52–0:56, 4秒）夕方の帰り道
- **方式**: F。Blender C の CAM_07_14（#7 の始まりの位置と同じ）。
- **構図**:
  - #7 と同じ配置（手前左下のぼけた葉、根の橋、奥の中央のアーチ）。
  - 低い太陽が奥のアーチのあたりに。巨大な葉が逆光で金色に透ける。
  - 犬は主の根の上を手前へ歩く。始まり x 50%、y 62〜67%（高さ 5%）→ 終わり y 64〜72%（高さ 8%）。ほぼシルエット、ヘルメットの縁に金色の光。
  - 種は犬の左（画面の左側）、ヘルメットの高さに浮く。
- **カメラ**: 24mm、#7 と同じ位置・高さ・角度。static。
- **被写体の動き**: 犬が手前へゆっくり歩き、種が同じ高さで付いてくる。犬は一度だけ種を見上げてもよい（崩れたら、この指示を消す）。
- **光と色**: 夕方の金、逆光、長い影が手前へ伸びる。
- **つなぎ**: #7 と同じ場所を逆向きに（奥へ → 手前へ）。種は #13 の終わりと同じく犬の左。後ろは #15（上昇）。
- **1枚目で決めるもの**: #7 と同じ構図、夕方の色、種の位置。
- **動画で動かすもの**: 犬の歩き、種の付いてくる動き。
- **参照**: キャラクターシート、Blender の CAM_07_14 の画、#7 の1枚目（場所の見た目）、#12 の最後のコマ（種）。最後のコマを `frames/` に入れる（#15 の参照）。
- **画像**:
  ```
  Image 1 = dog character sheet (identity only). Image 2 = first frame of the earlier valley shot (place, roots, arch and foreground leaf; ignore its light). Image 3 = the floating seed (look only). Image 4 = Blender layout render (composition and camera only). Ignore anything else. The same valley of colossal root bridges, now at golden hour. The low sun glows behind the distant stone arch at the center, backlighting the colossal translucent leaves in gold. [DOG] It walks along the main root toward the camera, small in the lower center, almost a silhouette, with a golden rim of light on the helmet. [SEED] It floats beside the dog at helmet height, on the left side of the frame. The same out-of-focus leaf in the lower left foreground. Long shadows toward the camera. 24mm lens, slight high angle. [STYLE] [NEG]
  ```
  訳: 同じ巨大な根の橋の谷、夕方の金色の時間。低い太陽が奥の中央の石のアーチの向こうで光り、巨大な半透明の葉を金色に透かす。犬は主の根の上を手前へ歩き、下の中央に小さく、ほぼシルエットで、ヘルメットの縁に金色の光。光る種が犬の左、ヘルメットの高さに浮かぶ。左下の手前に同じぼけた葉。長い影が手前へ。24mm、わずかに見下ろす。
- **動画**:
  ```
  The dog walks slowly toward the camera along the root; the glowing seed floats along beside it at the same height. Static camera. Golden backlight, long shadows toward the camera. Warm and gentle. [KEEP] [NEG]
  ```
  訳: 犬が根の上を手前へゆっくり歩き、光る種が同じ高さで横に付いて漂う。カメラ固定。金色の逆光、手前へ長い影。暖かくやさしい。
  - 見上げる動きを足す場合は、2文目の後に `Once, the dog briefly looks up at the seed.` を加える。

---

### #15（0:56–1:00, 4秒）上昇
- **方式**: R。Blender A の CAM_05_15（#5 と同じシーン。カメラと円盤が上昇する参照動画）。
- **構図**: #5 と同じ。犬は画面の中央に真横で右向き、円盤の上。種は犬の左（後ろ）、ヘルメットの高さ。左に茎とレール。
- **カメラ**: 35mm、犬の高さ、水平。円盤と一緒に上昇（#5 と同じ速さ）。
- **被写体の動き**: 犬・円盤・種は画面の中で止まる。葉が**上から下へ**流れる（上っているので、上にあるものが下へ降りてくる）。
- **光と色**: 上るにつれて、金色がだんだん夕暮れの青へ変わる。
- **つなぎ**: #5 の逆（同じカメラ、同じ向き、流れが逆）。後ろは #16（家の全景、灯りが縁に着く）。
- **1枚目（参照画像）で決めるもの**: #5 と同じ構図に、種と夕方の色を足したもの。
- **動画で動かすもの**: 葉の流れ（参照動画）、光の移り変わり、種のわずかな漂い。
- **参照**: キャラクターシート、#5 の静止画、#14 の最後のコマ（種の位置と色）、参照動画。
- **画像（参照画像用の静止画）**:
  ```
  Image 1 = dog character sheet. Image 2 = still of the descending elevator shot (composition, stem and disc; ignore its light). Image 3 = last frame of the golden valley shot (seed and colors). Ignore anything else. [DOG] It sits in profile on the small brass-rimmed elevator disc, facing right, centered in the frame, beside the colossal semi-translucent stem on the left with a slim brass rail. [SEED] It floats just behind the dog on the left, at helmet height. Colossal translucent leaves layered above and below, glowing gold, fading into blue dusk at the top of the frame. Medium shot, 35mm lens, level. [STYLE] [NEG]
  ```
  訳: 犬が小さな真鍮の縁の円盤に真横で座り、右を向く。画面の中央、左に巨大な半透明の茎と細い真鍮のレール。光る種が犬のすぐ後ろ（左）、ヘルメットの高さに浮かぶ。上下に巨大な半透明の葉が重なり、金色に光り、画面の上の方は夕暮れの青へ。中景、35mm、水平。
- **動画（参照動画つき）**:
  ```
  Image 1 = dog character sheet. Image 2 = still of this shot (environment, light and colors). Follow the reference video for all camera and object motion. In the reference video: red = the dog, yellow ring = the disc, magenta = the seed, green = the stem, light blue = the leaves. [DOG] It sits in profile on the disc, facing right, with the glowing seed floating just behind it. The camera rises together with the disc, so the dog, the disc and the seed stay fixed in the frame while the colossal translucent leaves pass from the top of the frame down to the bottom. As they rise, the golden light gradually fades into the blue of dusk. Smooth and calm. [NEG]
  ```
  訳: 動きはすべて参照動画に従う（赤=犬、黄色の輪=円盤、赤紫=種、緑=茎、水色=葉）。犬は円盤に真横で座って右を向き、すぐ後ろに光る種が浮かぶ。カメラは円盤と一緒に上昇し、犬・円盤・種は画面の中で止まったまま、巨大な葉が画面の上から下へ通り過ぎる。上るにつれて、金色の光がだんだん夕暮れの青へ変わる。滑らかで落ち着いた動き。

---

### #16（1:00–1:04, 4秒）夕暮れの家の全景
- **方式**: F。Blender A の CAM_02_16（#2 と同じカメラ）。
- **構図**: #2 と同じ。ちがいは、時間が夕暮れ、昇降機の灯りがデッキの縁の少し下（茎の右側、y 33%）にあること。デッキの上に犬はいない。
- **カメラ**: #2 と同じ。static。
- **被写体の動き**: 昇降機の小さな暖色の灯りが、茎の右側をゆっくり上がり、デッキの縁で止まる（画面の高さの約3%ぶん）。霧がゆっくり流れる。
- **光と色**: 夕暮れの青、地平にごく薄いばら色。暖色は窓と灯りの2点。
- **つなぎ**: #15 の上昇の続き（灯りが着く）。#2 と同じ画で「帰ってきた」と読める。後ろは #17。
- **1枚目で決めるもの**: #2 と同じ家・茎・星・霧。灯りの位置。
- **動画で動かすもの**: 灯り（上へ、短く）、霧。
- **参照**: #2 の1枚目（編集のもと）。
- **画像（#2 の1枚目の編集）**:
  ```
  This is an edit of Image 1 (the dawn wide shot of the house). Keep the camera, the house, the stem, the mist, the leaf tops, the planet's position and all sizes exactly the same. Change only: the time becomes blue dusk after sunset, with a faint rose tint at the low horizon; the round window still glows warm; the small warm elevator lamp is now slightly below the rim on the right side of the stem; no dog on the deck. Only one window. [NEG]
  ```
  訳: これは画像1（夜明けの家の全景）の編集。カメラ・家・茎・霧・葉の頭・星の位置・すべての大きさはそのまま。変えるのは、時間を日没後の夕暮れの青にし、低い地平にごく薄いばら色を入れること。丸窓は暖かく光ったまま。昇降機の小さな暖色の灯りを、茎の右側の、縁の少し下に移す。デッキに犬はいない。窓は1つだけ。
- **動画**:
  ```
  Static camera, locked off. The small warm light of the elevator slowly rises along the right side of the stem and stops at the rim of the deck. The mist drifts slowly. Blue dusk. Quiet. [KEEP] [NEG]
  ```
  訳: カメラ固定。昇降機の小さな暖色の灯りが、茎の右側をゆっくり上がり、デッキの縁で止まる。霧がゆっくり流れる。夕暮れの青。静か。

---

### #17（1:04–1:08, 4秒）空いた場所が埋まる
- **方式**: F。Blender B の CAM_03_17（#3 と同じカメラ）。
- **構図**: #3 の最後のコマと同じ（ヘルメットが右から入り、空いたくぼみの方を向いている）。ちがいは、窓の外が深い夕暮れの青、空いたくぼみ（x 78%）の真上（y 40%）に種が浮いていること。
- **カメラ**: #3 と同じ。static。
- **被写体の動き**: 種がゆっくりくぼみへ降りて止まる（1動作だけ）。光が落ち着き、4つの光が並ぶ。ヘルメットはわずかに下へ（種を追う）。
- **光と色**: 室内の暖色、窓の外は深い夕暮れの青。4つの光がドームに映る。
- **つなぎ**: #3 と同じ画で、問いの答え。後ろは #18（4つの光が窓辺に並ぶ画）。
- **1枚目で決めるもの**: #3 と同じ棚・おみやげ・ヘルメット・暖色。種の位置（くぼみの真上）。
- **動画で動かすもの**: 種（降りて止まる）、ヘルメット（わずか）。
- **参照**: #3 の最後のコマ（編集のもと）、#12 の最後のコマ（種）。最後のコマを `frames/` に入れる（#18 の参照）。
- **画像（#3 の最後のコマの編集）**:
  ```
  This is an edit of Image 1 (the last frame of the dawn shelf shot). Image 2 = the floating seed (look only). Keep the camera, the shelf, the three souvenirs, the empty hollow on the right, the out-of-focus helmet at the right edge and the warm interior light exactly the same. Change only: the sky in the window becomes deep blue dusk, with the small pale-blue planet still at the window's upper right; add [SEED] hovering just above the empty hollow on the right. [NEG]
  ```
  訳: これは画像1（夜明けの棚のショットの最後のコマ）の編集。画像2は浮く種（見た目だけ）。カメラ・棚・おみやげ3つ・右の空いたくぼみ・右端のぼけたヘルメット・室内の暖色はそのまま。変えるのは、窓の空を深い夕暮れの青にし（青い星は窓の右上のまま）、右の空いたくぼみのすぐ上に、浮いている光る種を足すこと。
- **動画**:
  ```
  The glowing seed slowly descends into the empty hollow on the right and settles there; its glow steadies, and now four soft lights sit in a row, reflected on the helmet glass. The helmet moves down very slightly, following it. Static camera. Warm interior, blue dusk outside. Very subtle motion. The shelf and the three souvenirs stay exactly as in the first frame. [NEG]
  ```
  訳: 光る種が右の空いたくぼみへゆっくり降りて、そこに収まる。光が落ち着き、4つのやわらかい光が並んで、ヘルメットのガラスに映る。ヘルメットは種を追ってわずかに下へ。カメラ固定。室内は暖色、外は夕暮れの青。ごく穏やかな動き。棚とおみやげ3つは最初のフレームのまま。

---

### #18（1:08–1:12, 4秒）窓の向こうの青い星
- **方式**: F。Blender B の CAM_18。
- **構図**:
  - 前景: 犬の後ろ姿（ヘルメットの後ろと肩）が右下（x 55〜100%, y 50〜100%）に大きく、やわらかいピント。
  - 中景: 丸窓が中央やや左（x 25〜70%, y 18〜55%）。窓の下の棚に4つの光（y 58〜62%）。
  - 背景（窓の外）: 夕暮れの青い空、窓の中の右上に青い星。
- **カメラ**: 35mm、犬の頭の高さ（約0.45m）、すぐ後ろ。slow push in、4秒で約0.3m窓へ。
- **被写体の動き**: カメラの前進が主。犬は頭をゆっくり上げて青い星を見る（わずか）。
- **光と色**: 室内の暖色、窓の外の夕暮れの青。少し切ない。
- **つなぎ**: #17 の4つの光が、引いた画で窓辺に並ぶ。星は右上（全ショット共通）。後ろは #19（外のデッキへ）。尺を詰めるときに抜ける候補。
- **1枚目で決めるもの**: 肩越しの配置、窓と星、4つの光の並び（#17 の最後のコマに合わせる）。
- **動画で動かすもの**: カメラの前進、犬の頭。
- **参照**: キャラクターシート、家の参照（窓）、#17 の最後のコマ、Blender の CAM_18 の画。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = last frame of the shelf shot (the shelf with four lights). Image 3 = Blender layout render (composition and camera only; ignore its flat colors). Ignore anything else. Over-the-shoulder medium shot inside the dome hut. [DOG] It sits in the right foreground, seen from behind, the back of its clear dome helmet and its shoulders softly out of focus, facing the single round window at the center left. On the curved shelf under the window, four soft lights sit in a row: the glowing leaf fragment, the clear stone, the pearly shell and the golden seed on the far right. Through the window, the blue dusk sky with the small pale-blue planet at the window's upper right. Warm amber interior. 35mm lens, camera just behind the dog at its head height. [STYLE] Only one window. [NEG]
  ```
  訳: ドームの小屋の中、肩越しの中景。犬は右手前に後ろ姿で座り、透明なヘルメットの後ろと肩がやわらかくぼける。中央やや左の1つの丸窓の方を向く。窓の下の弧の棚に、4つのやわらかい光（光る葉のかけら、透明な石、真珠色の殻、右端の金色の種）が並ぶ。窓の外は夕暮れの青い空、窓の右上に青い星。暖色の室内。35mm、犬のすぐ後ろ、頭の高さ。窓は1つだけ。
- **動画**:
  ```
  Slow push in toward the window, while the dog slowly lifts its head to look at the pale-blue planet. Warm interior, blue dusk outside. Quiet, a little wistful. [KEEP] [NEG]
  ```
  訳: 窓へゆっくり前進。犬はゆっくり頭を上げて青い星を見る。室内は暖色、外は夕暮れの青。静かで、少し切ない。

---

### #19（1:12–1:16, 4秒）ループの画
- **方式**: F。Blender A の CAM_01_19（#1 と同じカメラ）。
- **構図**: #1 と同じ（犬の位置・大きさ・向き、ドームと窓、地平線、星）。ちがいは、時間が夕暮れ、犬の頭が水平（地平を見る）。
- **カメラ**: #1 と同じ。35mm、犬の頭の高さ、水平。slow push in（#1 と同じ速さ。ループで速さの段差を出さない）。
- **被写体の動き**: 座ったまま、頭をゆっくり下の森の方へ向ける（「明日もまた行く」）。
- **光と色**: 夕暮れの青と窓の暖色。#1 と同じ配分。
- **つなぎ**: 最後のコマ（頭が下向き）→ #1 の最初のコマ（頭が少し下向き）で、頭の高さの段差が小さい。最後のコマを `frames/` に入れ、#1 の1枚目と色を比べる。
- **1枚目で決めるもの**: #1 と同じ構図、夕暮れの色、頭の水平の姿勢。
- **動画で動かすもの**: 犬の頭（下げる）、カメラの前進、はるか下の霧。
- **参照**: #1 の1枚目（編集のもと）。
- **画像（#1 の1枚目の編集）**:
  ```
  This is an edit of Image 1 (the dawn frame of the dog on the deck rim). Keep the camera, the dog's position, size, body and suit, the dome, the window, the low wall, the leaf sea, the mist and the planet exactly the same. Change only: the time becomes blue dusk after sunset, with the same deep blue tone and the same warm window glow; the dog's head is raised to level, gazing at the horizon. Only one window. [NEG]
  ```
  訳: これは画像1（デッキの縁の犬の夜明けの画）の編集。カメラ・犬の位置と大きさと体と服・ドーム・窓・腰壁・葉の海・霧・星はそのまま。変えるのは、時間を日没後の夕暮れの青にし（同じ深い青と同じ窓の暖色）、犬の頭を水平に上げて地平を見る姿勢にすること。窓は1つだけ。
- **動画**:
  ```
  The dog slowly lowers its head to look down at the forest far below; its body and paws stay still. Slow push in, very slight. Mist drifts slowly far below. Blue dusk, warm window glow on the left. Calm, quiet, loopable. [KEEP] [NEG]
  ```
  訳: 犬がゆっくり頭を下げて、はるか下の森を見る。体と足は動かない。ごくわずかなゆっくりした前進。はるか下で霧がゆっくり流れる。夕暮れの青、左に窓の暖色。静かで、ループできる終わり。

---

## 6. 生成の順番

1. **確認**（生成の前）: 使うモデルの入力制約（最初のフレームと参照動画を同時に使えるか、最短の長さと刻み、縦横比）を `models_explore` の `get` で確認する。visual-generator が見積りを出し、ユーザーの承認を得る。
2. **参照画像**: 犬のキャラクターシート → 家の参照（3面）→ 小物シート。犬と家は、ここで気に入るまで直す（以後の全ショットの土台）。できたらすぐドライブの `assets/` へ。
3. **Blender の構図**: シーン A → B → C → D の順。各カメラの画（1枚目の構図用）を書き出し、#5・#13・#15 の参照動画を書き出す。`.blend` はドライブの `blend/`、書き出しは `renders/` へ。
4. **各ショットの1枚目**（依存の順）:
   - #1 → #19（#1 の編集）／ #2 → #16（#2 の編集）
   - #3、#4、#6、#7、#8、#9、#10、#11
   - #5・#13・#15 の参照画像用の静止画（#13 と #15 は種の見た目が決まった後で直してよい）
   - #12（#11 の動画の後）、#14（#12 の動画の後。種の参照）、#17（#3 の動画の後）、#18（#17 の動画の後）
5. **動画**: 36秒の短縮版に使うショットを先に作る。予算が途中で止まっても、短縮版は組める。
   - 第1陣（短縮版）: #1、#2、#3、#4、#7、#11、#13、#14、#17、#19
     - 依存: #3 の動画 → #17 の1枚目。#12 の最後のコマが #13・#14・#17 の種の参照なので、**#12 を第1陣の #11 の直後に入れる**（短縮版では使わないが、種の基準のため）。
   - 第2陣: #5、#6、#8、#9、#10、#12（第1陣で済んでいなければ）、#15、#16、#18
   - 各動画の最後のコマで、次に参照するもの（#3・#11・#12・#14・#17・#19）は、取り出したらすぐ `frames/` へ。
6. **ループの確認**: #19 の最後のコマと #1 の最初のコマを並べ、色と頭の高さを比べる。違えば編集で色を合わせる。
7. 生成した画像・動画の URL、job ID、ファイル名、ドライブのリンクは、visual-generator が `04-assets.md` と作品リポジトリの `shots/` に残す。

---

## 7. 崩れやすいショットと予備案

| 順位 | # | 崩れ方の予想 | 予備案 |
|---|---|---|---|
| 1 | #13 | 種がちらつく・消える・速くなる・向きがばらばら。犬が画面から出る | (1) 参照動画の種を10粒前後に減らし、残りは光の柱の中の光の粒（ぼけ）で量感を出す。(2) カメラを固定にして、種がのぼる動きだけにする（シネマグラフ）。(3) 種を2回に分けず、山の秒数（5秒）を守る |
| 2 | #4 | 犬が円盤から浮く・すべる・円盤と別に動く | (1) R 方式（Blender の円盤と犬の箱が一緒に下がる参照動画）。(2) 台本の代案: 「円盤に座った犬の固定の画」と「何もない縁の画」をハードカットでつなぐ（どちらも動きは霧だけ） |
| 3 | #5・#15 | 犬が画面の中で動く、葉の流れる向きが逆、速さがばらつく | (1) 参照動画の速さを下げる。(2) 犬を円盤ごと止まった画にして、背景の葉を手前のぼけた葉1〜2枚だけにする。(3) #15 の光の変化が崩れたら、金色のままにして、夕暮れの青は #16 に任せる |
| 4 | #17 | 種が跳ねる・消える・くぼみの外に止まる。おみやげ3つの形が変わる | (1) 種の動きを「降りて止まる」だけに保ち、ヘルメットの動きの文を消す。(2) 1枚目で種をくぼみのすぐ上（距離を短く）に置き直す。(3) 最後の手段: 種がくぼみに収まった静止画を作り、光だけ明滅させる |
| 5 | #11・#12 | ヘルメット越しの顔がゆがむ、映り込みが増える、目が増える | (1) 映り込みを「1つだけ」と書き直し、光を弱める。(2) 顔の角度を横顔寄りにする。(3) #12 は犬の頭の動きの文を消し、種の動きだけにする |
| 6 | #7・#10・#14 | 脚の動きが崩れる、すべるように進む、向きが変わる | (1) R 方式（犬の箱の道筋の参照動画）。(2) #10 はカメラを固定にして、犬が奥へ小さくなっていく画にする。(3) #14 は犬をもっと小さく、もっとシルエットにする |
| 7 | #16 | 灯りが消える・増える・茎から離れる | 灯りを最初から縁に着いた画にし、霧だけ動かす（#2 と同じ動き） |
| 8 | #3 | ヘルメットの形が変わる・顔が出てくる・おみやげが動く | ヘルメットの動きを「ほんの少し入る」にし、映り込みだけで見せる。崩れたら、ヘルメットなしで棚だけの固定の画にし、おみやげの光だけ明滅させる |
| 9 | 家の外の画（#1・#2・#4・#16・#19） | 窓が増える、ドームの形が変わる、灯りの位置が逆 | 全プロンプトに「Only one window.」。QA で #2 と並べて家のシルエットを確認する。編集のもと（#2 → #16、#1 → #19）を使い、描き直しの量を減らす |

- 作り直しの余裕は、台本の見積り（#4・#5・#13・#15・#17 の5本は2回目が要る前提）に、#11 を足して6本で見ておくとよい。

---

## 8. 36秒の短縮版

台本の並びをそのまま使い、各ショットの使う秒数を決めた（追加の生成なし）。

| 順 | # | 使う秒数 | 中身 |
|---|---|---|---|
| 1 | #1 | 3.0 | フック（デッキの縁） |
| 2 | #2 | 3.0 | 家の全景 |
| 3 | #3 | 3.5 | 空いた場所（問い） |
| 4 | #4 | 3.5 | 昇降機で降りる |
| 5 | #7 | 3.5 | 根の橋の谷を奥へ |
| 6 | #11 | 3.5 | 光る種を見つける |
| 7 | #13 | 5.0 | 山（のぼる種） |
| 8 | #14 | 3.5 | 夕方の帰り道 |
| 9 | #17 | 4.0 | 空いた場所が埋まる（答え） |
| 10 | #19 | 3.5 | ループの画 |
| | | **36.0** | |

- 色の流れ: 夜明けの青（#1〜#4）→ 昼の青緑（#7）→ 遺跡の琥珀（#11・#13）→ 夕方の金（#14）→ 室内の暖色と夕暮れの青（#17・#19）。長尺と同じ順が保たれる。
- つなぎの注意: #4（降りる）→ #7（谷）は降下の途中を飛ばすが、ハードカットで読める。#14 → #17 は上昇と家の全景を飛ばすので、#17 の頭に家の外の風の音を少し残すと、帰ってきたことが伝わる（音は編集で）。
- ループの仕組み（#19 → #1）は、長尺と同じ。
