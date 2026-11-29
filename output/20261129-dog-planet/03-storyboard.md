# 03-storyboard: おみやげの棚（19ショット・76秒・Reels 9:16）

- 作成日: 2026-11-29
- **改訂: 2026-11-29 家を地上のプレハブ小屋に変更**（ユーザー承認済み。前の版は git に残っている）
  - 家: 茎の上のドームの家 → **苔の生えた平らな開けた場所に建つ、普通のプレハブ小屋**（幅2.4m・奥行き4.5m・高さ2.6m、後ろへゆるく傾いた平らな屋根、正面の左にアルミ枠の引き違い窓が1つだけ、右にいつも半分開いた引き戸、入口に小さな踏み台）。
  - 周り: 小屋の正面の前を横切る幅約2.5mの浅い小川（飛び石・丸い石）、苔、低い草、地面近くの霧。
  - 背景: 小屋を囲んで高さ数百mの半透明の巨大植物が空までそびえる。小川の上流のはるか奥に、霧にかすむ石の遺跡。空の右上に青い星。
  - 全面的に描き直したショット: #1・#2・#3・#4・#5・#15・#16・#17・#18・#19。場所の記述だけ直したショット: #6・#7・#9・#14（小川でつなぐ）。
  - 取り除いたもの: 昇降機・円盤・レール・茎の上の家・デッキ・腰壁・ドーム・丸窓。#5 は「降下」から「小川沿いのトラッキング」、#15 は「上昇」から「小川沿いに小屋へ帰る」に変わった。
  - Blender のシーン分けを A=小屋の外と小川、B=室内、C=森と谷、D=遺跡 に変え、カメラの共有を見直した（4-1）。作品リポジトリの既存のシーンA（`shots/layout_scene_a.md`、`blender/scene_a_exterior.py`、ドライブの `renders/layout/scene_a/`）は**古い設定（茎の上の家）なので、作り直しが要る**。
  - 歩くショットが増えたので、歩きが崩れにくい見せ方を 0-3 にまとめた。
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
| **F（1枚目方式）** | 1枚目の画像（Blender の構図から作る）＋短い動きの文章 | カメラが固定か、ごくゆっくりの前進・ティルトで、動くものが1つだけのショット。#1・#2・#3・#6・#7・#8・#9・#11・#12・#14・#15・#16・#17・#18・#19 |
| **R（参照動画方式）** | Blender の色分けの参照動画＋参照画像（キャラクターシート、そのショットの静止画）＋色と実物の対応表 | カメラと犬が一緒に動く、または多数の物の動きが大事なショット。#5・#13。#4・#10・#15 は F で始め、崩れたら R に切り替える |

- R のショットでも、そのショットの静止画（1枚目と同じ内容）は作る。最初のフレームとしてではなく、「場所・光・色の参照画像」として渡す。
- 各ショットは、使う秒数より少し長く生成して切る（モデルの最短の長さと刻みは要確認）。

### 0-2. 台本から調整した点
1. **#17 の時間帯**: 台本どおり「深い夕暮れの青」。#16・#18・#19 と同じで、真っ暗な夜にしない。
2. **#2/#16 の小屋の大きさ**: 小屋を画面の幅の約14%にした。これより小さいとスマホで窓の灯りが読めない。巨大植物は画面の上端で切って、全体を入れない（切れていることで高さを出す）。高さは霧の層（空気遠近）と、上へ行くほど薄くなる色で出す。
3. **#4 の始まり**: 「戸をくぐる」「踏み台を降りる」は崩れやすいので映さない。犬は、戸の前・踏み台の横の苔の上に立った姿から歩き出す（「出てきたところ」と読める）。飛び石を渡る動作も映さない（手前で止まる）。
4. **#5 の岸**: 犬は小屋の側の岸を歩き、カメラは向こう岸から撮る（手前に水を入れるため）。犬は水を渡らない。
5. **#15 のカメラ**: 小屋の窓が見えるよう、#1・#2 と同じ側（小屋の正面の斜め前）から、上流の方を向いて撮る。犬は奥から手前へ帰ってくる（帰り道は手前へ、の決まりと合う）。
6. **#1 と #19 の頭の向き**: #1 は「右奥の森（小川の上流）を水平に見ている → 空へ上げる」。#19 は「空を見上げている → 右奥の森へ水平に向ける」。#19 の終わりと #1 の始まりが同じ姿勢になる。
7. **室内の腰かけ台**: 普通のプレハブの窓は床から高いので、窓の下に低い腰かけ台を置き、犬はそこに座る（#3・#17・#18 で犬の頭が棚と窓の高さに来る）。
8. **#13 のティルトの量**: 犬が画面から出ないように、ティルトは約20度にとどめた。
9. **#14 は #7 と同じカメラ**: 同じ根の橋を、同じカメラで、時間帯を夕方にして撮る。行きは奥へ、帰りは手前へ。夕日は奥のアーチの向こうにあるので、自然に逆光になる。
10. **前のショットの最後のコマ**: RETRO の方針（つなぎは同じ参照の共有で保ち、ハードカットにする）に従い、最後のコマを「次の動画の最初のフレーム」にするつなぎ（連鎖生成）は使わない。最後のコマは「次のショットの1枚目を作るときの参照」または「編集のもと」として使う（4-2）。

### 0-3. 歩きの見せ方（歩くショット: #4・#5・#7・#10・#14・#15）
AI動画では、犬の脚の動き（何本の脚がどう出るか）が最も崩れやすい。次の決まりで、脚の細部が目に入らない画にする。

| 決まり | 中身 | 当てはめ |
|---|---|---|
| 小さく映す | 歩く犬は、画面の高さの**15%以下**。脚の1本1本が読めない大きさにする | #4 8%、#5 13%、#7 5%、#10 12%、#14 5→8%、#15 5→7% |
| 後ろ姿か、横からの遠め | 後ろ姿（脚が体に隠れる）か、横からの遠め。斜め前からの寄りで歩かせない | 後ろ姿: #7・#10。横からの遠め: #4・#5。手前へ: #14・#15（逆光・薄暗い光で、ほぼシルエット） |
| 足先を隠す | 低い草・苔・手前のぼけた水や石で、足先（ブーツ）が隠れるか、ぼけるようにする | #4・#5・#15 は低い草（高さ5〜15cm）。#5 は手前の水と丸い石のぼけ |
| 光で隠す | 逆光や薄暗い光で、脚をシルエットにする | #14（金色の逆光）、#15（日没後の薄明） |
| 動作は1つ | 1ショットで「ゆっくり歩く」だけ。止まる・頭を向けるは、最後に1つまで。走る・小走り・跳ぶ・向きを変える・段差を上り下りする・水を渡る、は映さない（カットで省く） | #4 は「歩いて止まる」まで。#14 の「見上げる」は崩れたら消す |
| 速さを一定に | 「ゆっくり、一定の速さで」と書く。歩く距離は4秒で約2m（犬の体長の4倍）まで | 全歩きショット |
| トラッキングは犬を止める | カメラが犬と同じ速さで動き、犬の画面の位置は変わらない。背景だけが流れる。速さと向きは参照動画で渡す | #5（R 方式）、#10（崩れたら R） |
| 寄りでは歩かせない | 顔が見える寄り（#8・#11・#12）では、座る・頭を動かすだけ | — |

- 動画のプロンプトでは、歩きを `walks slowly at a steady, even pace` と書く。`trot`、`run`、`hop`、`bounce` は書かない。
- 崩れたときの順番: (1) R 方式（Blender の犬の箱の道筋と速さを渡す）→ (2) 犬をさらに小さく、さらに暗く → (3) 歩きを省き、「立ち止まって見ている画」2つをハードカットでつなぐ。
- 安全の見え方: 小川は浅く穏やかに。犬が水際ぎりぎりを歩く・水に入る・足を滑らせそうに見える画は作らない（危機の連想を避ける）。

---

## 1. 固定する要素のシート

**最初に作る参照画像**（各ショットの1枚目の前に作り、すべてのショットで同じものを渡す）
- **参照1: 犬のキャラクターシート** 1枚。正面・横（右向き）・3/4後ろ・後ろ姿・座った姿の5つを、同じ光（白っぽい均一な光）で並べる。ヘルメットは付けたまま。
- **参照2: 小屋の参照** 1式（正面・斜め前（正面と左の側面）・真横の3面）。夜明けの青の光で、窓の灯りあり、戸は半分開いた状態。周りの苔と踏み台も入れる。
- **参照3: 小物シート** 1枚。種、おみやげ3つ、棚板（くぼみ4つ）、引き違い窓（室内側）。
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
| 決まりごと | 家の中でもヘルメットは外さない。前足・口で物を扱わない。走らない・跳ばない・水に入らない |

### 1-2. 家（プレハブ小屋）
| 項目 | 決まり |
|---|---|
| シルエット | 低い箱形。屋根は平らで、後ろへゆるく傾く（片流れ。前の高さ2.6m、後ろ2.4m）。屋根の縁が壁から少し（約15cm）出る。低いブロックの上に、床が地面から約30cm浮いて建つ |
| 大きさ | 幅 2.4m（正面）× 奥行き 4.5m × 高さ 2.6m。犬（座った頭の高さ0.4m）を1とすると、高さ 6.5、幅 6 |
| 壁・屋根 | 生成り〜明るい灰色の鋼板パネル。縦の継ぎ目がうっすら見える程度。屋根の縁は灰色。少し古びて、壁の下の方にうっすら苔 |
| 窓 | **1つだけ**。正面の左寄り。アルミ枠（銀色）の引き違い窓（ガラス2枚）。幅1.1m × 高さ0.9m、下の縁は地面から約0.9m。夜明け・夕暮れは室内の灯りで暖色（電球色）に光る。昼は光らない |
| 戸 | 正面の右寄り。アルミ枠の引き戸（幅0.85m × 高さ1.9m）。**いつも半分開いている**（開いたすきまの幅 約0.45m）。開け閉めしない。暗い時間は、すきまから暖色が少しもれる |
| 踏み台 | 戸の前に、コンクリートのブロックの踏み台1つ（幅0.6m × 奥行き0.35m × 高さ0.15m）。犬が座れる |
| 付けないもの | 看板、文字、番号、メーカー名、室外機、アンテナ、配管、雨どいの目立つ管、照明器具（外）、ほかの窓 |
| 向き（外からの画） | すべて小屋の正面の斜め前の、同じ側から撮る。小屋は画面の左寄り。窓は戸の左。小川の上流（森の奥）は画面の右か奥 |
| 室内 | 狭く飾り気がない。明るい合板の壁と床。天井から裸電球が1つ下がり、暖色に灯る。窓の下に棚板（奥行き0.2m、上面は床から0.6m＝窓の下の縁の高さ）。棚板に浅い丸いくぼみが4つ。左から「淡く光る青緑の葉のかけら」「透明な石」「真珠色の小さな巻き貝のような殻」「空き（右端）」。棚の手前に低い腰かけ台（高さ0.35m）。犬はここに座る（頭は床から約0.75m、棚より少し上） |

### 1-3. 小川と開けた場所
| 項目 | 決まり |
|---|---|
| 開けた場所 | 苔の生えた平らな地面（半径 約40m）。低い草（高さ5〜15cm）がまばらに。地面近く（高さ0〜1m）に薄い霧。奥ほど霧が濃い |
| 小川 | 幅 約2.5m、深さ20〜40cmの浅い流れ。澄んだ水、底になめらかな丸い石。流れはゆっくり、水しぶきなし。小屋の正面の前、約3.5m（正面の壁から小川の中心まで）を横切る。上流は森の奥へ、遺跡の方へ続く。下流は小屋の先で、ゆるく曲がる |
| 飛び石 | 戸の正面の先に、平たい丸い飛び石が4〜5個、小川を渡るように並ぶ（直径0.4〜0.6m、間隔0.5m）。犬は渡らない（渡る動作を映さない） |
| 岸 | 苔と低い草、丸い石。岸は低く、なだらか（落ちそうに見えない） |
| 生き物 | いない（犬だけ） |

### 1-4. 背景（巨大植物・遠くの遺跡）
| 項目 | 決まり |
|---|---|
| 巨大植物 | 半透明の青緑の茎と葉。開けた場所を囲んで、120〜400m離れたところから、高さ**数百m**（250〜500m）までそびえる。茎の太さ10〜30m。巨大な葉（長さ50〜100m）は高いところで空を半分おおう。葉脈は淡く見える程度。花・実・目のような模様はない。上へ行くほど霞んで薄くなる |
| 大きさの見せ方 | 小屋（高さ2.6m）がものさし。外からの画では、巨大植物は必ず画面の上端で切れる（全体を入れない） |
| 遠くの遺跡 | 小川の上流のはるか奥（約800m）に、霧にかすむ石のアーチと塔の影。高さ30〜60m。灰色〜黄土色の無地の石。外からの引きの画（#2・#16、必要なら #15）でだけ、薄く見せる |
| 森の底・遺跡（近く） | 1-7 を参照 |

### 1-5. 青い星
- 小さな淡い青の円盤に、ごく薄い光のにじみ。大きさは画面の幅の約4%（窓越しの画では窓の幅の約8%）。
- **常に空の右上**（外からの画では x 75〜85%、y 8〜16%。巨大植物の間の空のすきまに置く。窓越しの画では窓の中の右上）。
- 輪・模様・月などは足さない。星はこの1つだけ目立たせる（ほかの星は描かないか、ごく小さく少なく）。

### 1-6. 種（今日のおみやげ）
- 人の手のひらほどの大きさ（直径は犬の頭の高さの約5分の1）。なめらかな丸い形。
- 中から淡い金色にやわらかく光り、ゆっくり明滅する（速く点滅しない）。表面に模様・文字に見える線はない。
- 浮くときは「ゆっくり漂う」。犬の肩〜ヘルメットの高さで、犬のすぐ横に付いてくる。

### 1-7. 異星の世界（森の底と遺跡）
- 森の底: 巨大植物の根もと。やわらかい苔、霧、漂う光の粒（綿毛のよう）。小川が根の間を細く流れる。
- 遺跡: 苔むした灰色〜黄土色の石。風化したなめらかな形。**彫刻・記号・文字に見える模様はなし**（単純な溝だけ）。中は琥珀色の光。入口のアーチの下の石の間から、小川の源の細い流れが出る。
- 生き物は犬以外に出さない。

### 1-8. 全プロンプトに入れる共通の文（英語。そのまま貼る）
各ショットのプロンプトの `[DOG]` などは、下の文に置き換える。

- `[DOG]` = A small adult Shiba Inu with a red-orange coat and cream-white markings on the muzzle, cheeks, throat and chest, dark almond-shaped eyes, black nose, small upright triangular ears, wearing a soft off-white padded space suit with plain seams and no markings, rounded off-white boots, a small off-white backpack, tail tucked inside the suit, and one clear round glass dome helmet enclosing the whole head and ears, sealed by a plain dull-brass ring at the neck.
- `[HOUSE]` = a small, ordinary prefabricated cabin standing on flat mossy ground: a plain low box about 2.4 m wide, 4.5 m deep and 2.6 m tall, with off-white to light-gray steel wall panels with faint vertical seams, a flat roof sloping gently toward the back with a thin gray edge, raised slightly on low blocks. On its front face: exactly one aluminum-framed sliding window on the left, glowing warm amber from a light inside, and an aluminum sliding door on the right, left half open, with a small concrete step in front of it. Slightly weathered, a little moss at the base. No signs, no logos, no numbers, no air conditioner, no antenna, no pipes, no other windows.
- `[STREAM]` = a quiet shallow stream about 2.5 m wide crossing in front of the cabin, clear slow water over smooth round stones, a short line of flat round stepping stones across it, low gentle banks of soft moss and short grass, thin mist lying over the water.
- `[GIANTS]` = colossal semi-translucent blue-green plants, hundreds of meters tall, rising all around the clearing into the sky like towers, their huge leaves spreading high above, fading into pale haze toward the top; the cabin is tiny beneath them.
- `[RUINS_FAR]` = far away up the stream, the faint silhouettes of ancient stone arches and towers veiled in mist.
- `[WORLD]` = an alien world of colossal semi-translucent blue-green leaves and stems, soft drifting mist, no animals.
- `[PLANET]` = one small pale-blue planet in the upper right of the sky.
- `[SEED]` = a palm-sized smooth round seed, softly glowing pale gold from within, slowly pulsing, no surface pattern.
- `[INTERIOR]` = the plain, small interior of the prefab cabin: light plywood walls and floor, one bare warm bulb hanging from the ceiling, nothing else on the walls.
- `[SHELF]` = a plain wooden shelf board fixed just under the aluminum sliding window, with exactly four shallow round hollows; from left to right: a softly glowing pale-teal leaf fragment, a clear transparent stone, a small pearly spiral shell, and an empty hollow on the far right.
- `[STYLE]` = Photorealistic cinematic film still, natural soft light, subtle film grain, quiet and vast mood. Vertical 9:16.
- `[NEG]` = No logos, no signs, no numbers, no readable text anywhere.
- `[KEEP]`（動画用）= The dog, suit, helmet and surroundings stay exactly as in the first frame.
- `[WALK]`（歩くショットの動画用）= The dog walks slowly at a steady, even pace; no running, no hopping.
- `[REFS]`（画像用）= Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = cabin reference (shape, materials, window and door only). Image 3 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else in the references.
  - 小屋が映らないショットでは Image 2 を外し、番号を詰める。小物が映るショットは小物シートを足す。
- 記録映像に見せかけないため、手持ちの揺れ・タイムコード・録画マーク・監視カメラ風・ニュース風の言葉は書かない。固定のショットに揺れの言葉は書かない。
- 小屋が映るショットには、最後に `Only one window. The door stays half open.` を足す。

---

## 2. 全体の色と光の流れ

| 区間 | ショット | 時間帯 | 基調色（目安） | アクセント | 光の向き | コントラスト |
|---|---|---|---|---|---|---|
| 夜明けの青 | #1〜#4 | 日の出前の薄明 | 空 #1F3550 → 地平 #A9BCD0（淡い青ラベンダー） | 窓の暖色 #FFB766（電球色）、戸のすきまの暖色、小川に映る空の淡い光 | 空の光が右から（冷たい）、窓と戸の光が左から（暖かい） | 低め。暗部は青に沈む。巨大植物は青いシルエット |
| 朝の移り変わり | #5 | 日の出のころ | 淡い青 → 淡い青緑 #6FA8A0 | 水面の白い光、霧の白 #E6ECEA | 右上（森の奥）から、やわらかい朝の光 | 低め〜中 |
| 昼の青緑 | #6〜#8 | 森の底の昼 | 青緑 #2F6F6A、葉 #7FC4B0 | 白い光の筋 #F2F5EC、光の粒 | 左上から斜めに差す | 中。霧で奥を薄く |
| 遺跡の琥珀 | #9〜#13 | 遺跡の中 | 琥珀 #C98A3A、暗部 #3A2A1C | 苔 #5E6B3A、種の金 #F4D27A、#13 の光の柱は淡い金白 | 奥から（逆光）。#11・#12 は種の光が下から。#13 は真上の穴から | 高め。暗部を深く |
| 夕方の金 | #14 | 日没前 | 金 #E8B04A、影 #7A4E2A | 逆光で透ける葉、金色に光る小川 | 画面の奥（アーチの向こう）の低い太陽 | 高い。犬はほぼシルエット |
| 日没直後 | #15 | 日没の直後 | 空の低いところに金 #E8B04A の名残、上と地上は青 #283C63 | 窓の暖色、戸のすきま、種の金 | 空の光が奥と右から、窓の光が左から | 中。地上は暗く、脚は見えにくい |
| 夕暮れの青 | #16〜#19 | 日没後の薄明 | 空 #283C63 → 地平にごく薄いばら色 | 窓の暖色、4つの光 | 空の光が右から、窓の光が左から（#1 と同じ） | 低め。#1 と同じ |

- **ループの色**: #19 と #1 は、同じ色の配分にそろえる（青い空と暖色の窓）。違いは地平のごく薄い色味だけで、編集の色合わせで #19 の最後と #1 の最初をそろえる。
- 室内（#3・#17・#18）は暖色（裸電球）の中に、窓の外の青が入る。#3 は窓の外が夜明けの青、#17・#18 は夕暮れの青。
- 昼の間（#5 の終わり〜#14）、小屋の窓は映らない。窓が光るのは、夜明けと夕暮れの画だけ。

---

## 3. ショットの一覧

| # | 秒数 | 場所 | サイズ・アングル | レンズ | カメラの動き | 犬の大きさ | 方式 | Blender |
|---|---|---|---|---|---|---|---|---|
| 1 | 3 | 小屋の踏み台 | medium shot, slight low angle | 35mm | slow push in（ごく少し） | 16% | F | A: CAM_01_19 |
| 2 | 4 | 遠くからの全景 | extreme wide shot, low angle（見上げ） | 28mm | static | 見えない | F | A: CAM_02_16 |
| 3 | 4 | 室内の棚 | close-up, slight high angle | 50mm | static | ヘルメットの端 | F | B: CAM_03_17 |
| 4 | 4 | 小屋の前〜飛び石・横 | wide shot, eye-level（低め） | 35mm | static | 8% | F（崩れたら R） | A: CAM_04 |
| 5 | 4 | 小川沿い | wide shot, low angle（向こう岸から） | 50mm | tracking shot（右へ） | 13% | R | A: CAM_05 |
| 6 | 4 | 森の底（小川のほとり） | full shot, low angle | 24mm | slow tilt up（約25度） | 13% | F | C: CAM_06 |
| 7 | 4 | 根の橋の谷 | extreme wide shot, slight high angle | 24mm | slow push in | 5% | F | C: CAM_07_14 |
| 8 | 4 | 木漏れ日 | medium shot, eye-level | 50mm | static | 30% | F | なし |
| 9 | 4 | 遺跡の入口 | full shot, eye-level（犬の高さ） | 24mm | static | 12% | F | D: CAM_09 |
| 10 | 4 | 遺跡の通路 | wide shot, eye-level（犬の高さ） | 35mm | tracking shot（後ろから前へ） | 12% | F（崩れたら R） | D: CAM_10 |
| 11 | 4 | 遺跡の奥の床 | close-up（マクロ）, low angle | 85〜100mm | static | 顔 40% | F | なし |
| 12 | 4 | 同じ床 | medium shot, eye-level | 50mm | static | 35% | F | なし |
| 13 | 5 | 大広間 | extreme wide shot, low angle | 24mm | slow tilt up（約20度） | 6% | R | D: CAM_13 |
| 14 | 4 | 根の橋の谷（夕方） | extreme wide shot, slight high angle | 24mm | static | 5→8% | F | C: CAM_07_14 |
| 15 | 4 | 小川沿いに小屋へ（日没直後） | wide shot, eye-level（低め） | 35mm | static | 5→7% | F（崩れたら R） | A: CAM_15 |
| 16 | 4 | 遠くからの全景（夕暮れ） | extreme wide shot, low angle | 28mm | static | 見えない | F | A: CAM_02_16 |
| 17 | 4 | 室内の棚（夕暮れ） | close-up, slight high angle | 50mm | static | ヘルメットの端 | F | B: CAM_03_17 |
| 18 | 4 | 室内・肩越し | medium shot, eye-level | 35mm | slow push in | 手前 45% | F | B: CAM_18 |
| 19 | 4 | 小屋の踏み台（夕暮れ） | medium shot, slight low angle | 35mm | slow push in（ごく少し） | 16% | F | A: CAM_01_19 |

**画面の向きの決まり（つなぎの軸）**
- 外からの画は、すべて小屋の正面の斜め前の、同じ側から撮る（Blender では、小屋の正面が +X を向き、カメラはすべて小屋の南側＝ -Y 側か、小川の向こう岸＝ +X 側に置く。4-1）。小屋は画面の左、窓は戸の左。
- 出かけるときは**右へ、または奥へ**（#1 の犬は右を向く、#4・#5 は右へ歩く、#7・#9・#10 は後ろ姿で奥へ）。右上に青い星があるので、#1 の視線は星へ向かう。
- 帰るときは**手前へ**（#14・#15 は奥から手前へ歩く）。
- トラッキングの #5 は、犬が右へ進むので、背景は左へ流れる。
- 種は、浮いてからは犬の**画面の左側**、ヘルメットの高さに付いてくる（#13 の終わり・#14・#15）。

---

## 4. 参照の計画

### 4-1. Blender で組むショット
`blender-composition-builder` スキルで、色分けの構図を作ることを提案する（Blender の作業はユーザーの判断で始める）。4つのシーンを作り、カメラを共有する。

| シーン | 中身 | カメラ（共有） | 優先度 |
|---|---|---|---|
| A: 小屋の外と小川 | 小屋（箱、片流れ屋根、窓1つ、半分開いた戸、踏み台）、苔の開けた場所、小川（上流へ約80m）、飛び石、岸の丸い石、低い草の帯、地面近くの霧の層、周りの巨大植物（茎と高い葉）、遠くの遺跡の影、青い星（カメラごとに右上へ置く） | CAM_01_19（#1・#19）、CAM_02_16（#2・#16）、CAM_04（#4、犬の箱が歩くアニメーション付き）、CAM_05（#5、犬の箱とカメラが一緒に動くアニメーション付き）、CAM_15（#15、犬の箱が手前へ歩くアニメーション付き） | 必須 |
| B: 室内 | 引き違い窓、棚板、くぼみ4つ、おみやげ3つ、腰かけ台、裸電球、窓の外の景色の板（空と星と巨大植物の影）、ヘルメットの代わりの透明な球 | CAM_03_17（#3・#17）、CAM_18（#18） | 必須（#18 は推奨） |
| C: 森と谷 | 巨大な葉と茎の根もと、苔の床、根の間の小川、根の橋、手前の葉1枚、遠くのアーチ | CAM_06（#6）、CAM_07_14（#7・#14） | 推奨（#7/#14 は必須寄り。同じカメラを共有するため） |
| D: 遺跡 | 入口のアーチと段と細い流れ、通路の柱の列、大広間、天井の穴、光の柱、種の粒子 | CAM_09（#9）、CAM_10（#10）、CAM_13（#13、アニメーション付き） | #13 は必須、#9・#10 は推奨 |

**シーンAの配置（Blender の単位 1 = 1m、+Z が上）**
- 小屋: 正面が +X を向く。中心は原点。床の高さ 0.3。正面の壁は x = +2.25、幅は y = -1.2〜+1.2。
  - 窓: 正面の壁の南寄り（y = -0.9〜+0.2。カメラ側から見て左）、下の縁 z 0.9、上の縁 z 1.8。
  - 戸: 正面の壁の北寄り（y = +0.3〜+1.15）、開いたすきまは北側の 0.45。
  - 踏み台: 戸の前（x 2.25〜2.6、y +0.45〜+1.05、高さ 0.15）。
- 小川: 中心線は x = +5.75（正面の壁から3.5m）、南北（y 方向）に流れる。幅 2.5（x 4.5〜7.0）。上流は +Y（北）へ、約40m先から森へ入り、少し曲がって奥へ。下流は小屋の南で、ゆるく南東（CAM_02_16 の方）へ曲がる。飛び石は y = +0.75 の線上、x 4.5〜7.0 に5個。
- 開けた場所: 半径 約40m。その外の 120〜400m に巨大植物（茎 10〜15本、高さ 250〜500）。遠くの遺跡は +Y 方向、約800m。
- カメラは全部、小屋の南側（-Y）か、小川の向こう岸（+X 側）に置く。これで、小屋はいつも画面の左、窓は戸の左に来る。

| カメラ | 位置の目安 | 向き | レンズ | 動き |
|---|---|---|---|---|
| CAM_01_19 | 踏み台から南南東へ約3.2m（x 約+3.6、y 約-2.2。小川の手前の苔の上）、高さ 0.5 | 北北西（小屋の南の側面と正面の角が見え、小川は画面の右側を奥へ）、上へ約8度 | 35mm | 3秒（#19 は4秒）で約0.15m前へ |
| CAM_02_16 | 小屋から南東へ約45m（下流で手前へ曲がってきた小川の岸）、高さ 1.2 | 北西、上へ約18度 | 28mm | 固定 |
| CAM_04 | 戸から飛び石までの道の中ほどから、南（-Y）へ約6m、高さ 0.9 | 北（真横から） | 35mm | 固定。犬の箱が x 2.6 → 4.4（約1.8m）を4秒で歩き、止まる |
| CAM_05 | 小川の向こう岸（x 約+9.5）、高さ 0.6 | 西（-X）。犬は小屋の側の岸（x 約+4.0）を北へ | 50mm | 犬の箱とカメラが一緒に +Y へ約2m（4秒）。始まりは y +8 あたり（小屋は画面の外） |
| CAM_15 | 小屋から南南東へ約12m（x 約+4.0、y 約-11。小川の小屋側の岸）、高さ 1.0 | 北北西（左に小屋の正面と南の側面、右に上流へ続く小川） | 35mm | 固定。犬の箱が上流の y +25 → +20 あたりを手前へ歩く |

**シーンB の配置**
- 窓（室内側）: 幅1.1 × 高さ0.9、下の縁は床から0.6。棚板の上面は床から0.6、奥行き0.2。くぼみの直径 0.10、中心は窓の中心から -0.36・-0.12・+0.12・+0.36（左から）。種の直径 0.08。
- 腰かけ台: 高さ0.35、窓の壁から0.3離す。犬の座った頭の高さは床から約0.75。
- CAM_03_17: 棚の右手前、高さ 0.85、棚を約10度見下ろす、50mm。
- CAM_18: 腰かけ台の犬のすぐ後ろ（約0.5m）、高さ 0.8、35mm、窓へ4秒で約0.3m前へ。

**大きさ（共通）**
- 犬の箱: 幅0.25 × 長さ0.45 × 高さ0.40（座った頭の高さ）。立った姿は長さ0.55 × 高さ0.45。
- 葉1枚（森の底）長さ 10〜15、根の橋の太さ 3〜6、遺跡のアーチの高さ 8 以上、通路の柱の高さ 6・間隔 3、大広間の高さ 40 以上、天井の穴の直径 8。

**色と実物の対応表**（参照動画と一緒にプロンプトに書く）
| 色 | 実物 |
|---|---|
| 赤 | 犬の胴体と脚 |
| 黄 | 犬の頭（ヘルメット込み） |
| 黒 | 犬の鼻（顔の向き） |
| 白 | 小屋の壁 |
| 濃い灰 | 小屋の屋根の縁、戸のすきま（開いた部分） |
| 橙（発光） | 窓、裸電球 |
| 銀（明るい灰） | 窓と戸のアルミ枠 |
| 生成り | 踏み台、飛び石 |
| 水色（半透明） | 小川の水 |
| 緑 | 苔と低い草 |
| 青緑（奥ほど明るい） | 巨大植物 |
| 灰 | 遺跡の石、岸の丸い石 |
| 黄（発光する粒） | 光る種（のぼるもの） |
| 赤紫（発光する粒） | 犬のそばに残る種 |
| 白（半透明の柱） | 光の柱 |
| 青（円） | 青い星 |
| ごく明るい灰 | 霧、空 |

**参照動画を書き出すショット**: #5、#13（必須）。#4、#10、#15 は予備（F が崩れたときに使う）。#7/#14 も、歩きが崩れたときのために犬の箱の道筋だけ書き出しておくとよい。

### 4-2. 前のショットのコマを使うショット
連鎖生成（最後のコマをそのまま次の動画の最初のフレームにする）はしない。下の使い方に限る。使うコマは、取り出したらすぐにドライブの `frames/` に入れる。入れていなければ、次のショットを始める前に入れる。

| 使う先 | もとのコマ | 使い方 |
|---|---|---|
| #19 の1枚目 | #1 の**最後のコマ**（空を見上げた顔） | 編集のもと（同じカメラ）。時間を夕暮れにする。頭は見上げたまま |
| #1 の確認 | #19 の**最後のコマ** | ループのつなぎ目の色と頭の向きの確認。#1 の1枚目と並べ、違えば編集で色を合わせる（必要なら #1 の1枚目を直す） |
| #16 の1枚目 | #2 の**1枚目** | 編集のもと（同じカメラ）。時間を夕暮れにする |
| #5 の参照 | #4 の**最後のコマ**（飛び石の手前で止まった犬） | 参照画像。犬の姿・朝の光・小川と岸の見た目 |
| #15 の参照 | #4 の**1枚目**（小屋・戸・小川の見た目） | 参照画像。小屋と小川の見た目をそろえる（光は無視） |
| #17 の1枚目 | #3 の**最後のコマ**（ヘルメットが入り、空いたくぼみを見ている） | 編集のもと。窓の外を夕暮れにして、空いたくぼみの上に種を足す |
| #18 の1枚目 | #17 の**最後のコマ**（4つの光が並ぶ） | 参照画像。棚の4つの光の並びと見た目をそろえる |
| #12 の1枚目 | #11 の**最後のコマ** | 参照画像。苔・種・顔・光をそろえる |
| #13・#14・#15・#17 | #12 の**最後のコマ**（浮いた種） | 参照画像。種の見た目・光の強さをそろえる |
| #15 | #14 の**最後のコマ**（作っていれば） | 参照画像。種の位置（犬の左、ヘルメットの高さ） |

---

## 5. ショットごとの絵コンテ

各ショットの「画像」は1枚目の画像のプロンプト、「動画」は image-to-video（R 方式は参照動画つき）のプロンプト。英語で使い、日本語の訳を添える。

---

### #1（0:00–0:03, 3秒）フック: 小屋の踏み台、夜明け前
- **方式**: F。Blender A の CAM_01_19 の構図から1枚目を作る。生成は最短の長さで、3秒使う。
- **構図**:
  - 左 x 0〜50%: 小屋。南の側面が x 0〜18% に奥へ向かって細くなり、角が x 18%。正面が x 18〜50%（斜めから）。屋根の縁が y 8〜14% で右へゆるく下がる。
  - 窓: 正面の左寄り、x 22〜34%、y 40〜54%。暖色に光る（窓の中の棚は見せない。暖色の光とガラスの反射だけ）。
  - 戸: 正面の右寄り、x 38〜49%、y 28〜74%。半分開いたすきま（x 44〜49%）から暖色がもれ、踏み台と苔を照らす。
  - 踏み台: x 44〜62%、y 76〜81%。
  - 犬: 踏み台に座り、x 56% を中心に y 60〜76%（高さ 16%）。横顔で右を向く（体は少しカメラ寄り）。始まりは、右奥の森（小川の上流）を水平に見ている。
  - 右 x 55〜100%: 苔の開けた場所と低い草。小川が右端の手前（x 80〜100%, y 82〜100%）から奥（x 62〜75%, y 66%）へ、空を映して淡く光る。飛び石が2〜3個見える。その向こうに地面の霧。
  - 背景: 巨大植物の茎が x 60〜72%・x 88〜100% に、y 66% から画面の上端を越えてそびえる（青いシルエット、上ほど薄い）。茎の間の空のすきまの x 80%, y 14% に青い星。
- **カメラ**: 35mm、高さ 0.5m（犬の頭より少し低い）、上へ約8度（slight low angle）。slow push in、3秒で画面の約4%寄る。
- **被写体の動き**: 座ったまま、頭をゆっくり右上の空へ上げる。体と足は動かさない。
- **光と色**: 日の出前の薄明。空の冷たい光が右から、窓と戸のすきまの暖かい光が左から入り、ヘルメットの左の縁と真鍮のリングに暖色が乗る。
- **つなぎ**: 前は #19（ループ。同じカメラ、同じ配色、#19 の終わりの「森を水平に見る顔」から）。後ろは #2（全景へ引く。小屋は左、窓は戸の左で同じ）。
- **1枚目で決めるもの**: 犬の位置・大きさ・向き・頭の高さ（水平）、小屋の角・窓・戸・踏み台の位置、小川の位置、巨大植物の茎の位置、星の位置、色の配分。
- **動画で動かすもの**: 犬の頭（上げる）、カメラの前進（ごく少し）、地面の霧、水面のかすかなゆらぎ。
- **参照**: キャラクターシート、小屋の参照、Blender の CAM_01_19 の画。後で #19 の最後のコマと色を合わせる。最後のコマを `frames/` に入れる（#19 の1枚目のもと）。
- **画像**:
  ```
  [REFS] [DOG] It sits calmly on the small concrete step in front of the half-open door of [HOUSE], seen in profile facing right, gazing level toward the forest far away on the right. Medium shot from a low camera, slightly below the dog's head, 35mm lens, tilted up slightly. The cabin fills the left half of the frame at an angle; its single window glows warm and warm light spills from the gap of the half-open door onto the step and the moss. On the right, [STREAM] runs away into the distance, reflecting the pale sky. Beyond it, [GIANTS] rise past the top of the frame as blue silhouettes. [PLANET] Blue hour before dawn: cool sky light from the right, warm light from the window and door rimming the left edge of the helmet. [STYLE] Only one window. The door stays half open. [NEG]
  ```
  訳: 小屋の半分開いた戸の前の、小さなコンクリートの踏み台に、犬が落ち着いて座る。右を向いた横顔で、右の遠くの森を水平に見ている。犬の頭より少し低いカメラからの中景、35mm、少し見上げる。小屋は画面の左半分を斜めに占め、1つだけの窓が暖かく光り、半分開いた戸のすきまから暖かい光が踏み台と苔にもれる。右に、小川が空を映して奥へ続く。その向こうに、数百mの巨大植物が青いシルエットで画面の上端を越えてそびえる。右上に青い星。夜明け前の薄明、右から冷たい空の光、左から窓と戸の暖色がヘルメットの左の縁に。窓は1つだけ。戸は半分開いたまま。
- **動画**:
  ```
  The dog slowly raises its head to look up at the sky toward the upper right; its body and paws stay still. Slow push in, very slight. Thin mist drifts slowly over the ground and the stream. Blue hour before dawn, warm window glow on the left. Calm and quiet. [KEEP] [NEG]
  ```
  訳: 犬がゆっくり頭を上げて右上の空を見る。体と足は動かない。ごくわずかなゆっくりした前進。地面と小川の上を薄い霧がゆっくり流れる。夜明け前の薄明、左に窓の暖色。静か。

---

### #2（0:03–0:07, 4秒）遠くからの全景
- **方式**: F。Blender A の CAM_02_16。
- **構図**:
  - y 0〜70%: 巨大植物。太い茎が x 0〜14%・x 58〜72%・x 86〜100% に、霧の中から画面の上端を越えてそびえる。巨大な葉が y 0〜25% で空を半分おおう。茎と葉は上へ行くほど霞んで薄い。茎の間の空のすきまの x 80%, y 12% に青い星。
  - y 60〜72%: 奥の霧。x 38〜55%、y 62〜70% に遠くの遺跡のアーチと塔の影が薄くかすむ。
  - 小屋: x 33〜47%、y 79〜86%（画面の幅の約14%）。#1 と同じ側から見て、左に南の側面、右に正面。窓の暖色の点（x 39%, y 82%）と、戸のすきまのかすかな暖色。
  - 小川: 右下の手前（x 60〜100%, y 92〜100%）から曲がりながら、小屋の正面の前（y 87%）を通って奥の遺跡の方へ。空を映して淡く光る。
  - 前景: y 95〜100% に苔と丸い石（少しぼける）。
- **カメラ**: 28mm、小屋から約45m離れた、小川の岸から。高さ 1.2m、上へ約18度（low angle）。static（locked off）。見上げることで、巨大植物が画面の上端を越え、小屋は下に小さく残る。
- **被写体の動き**: 霧がゆっくり右へ流れる。水面がかすかにきらめく。小屋・灯り・星・植物は動かない。
- **光と色**: #1 と同じ薄明。暖色は窓の点と戸のすきまだけ。
- **つなぎ**: #1 から引きへのハードカット。小屋は左寄り、窓は戸の左で同じ。後ろは #3（室内へ）。#16 と同じカメラ。
- **1枚目で決めるもの**: 小屋の大きさと位置、巨大植物の茎の位置と切れ方、遺跡のかすみ方、小川の曲がり方、星。
- **動画で動かすもの**: 霧と水面だけ（シネマグラフ）。
- **参照**: 小屋の参照、Blender の CAM_02_16 の画。この1枚目は #16 の1枚目のもとになる。
- **画像**:
  ```
  Image 1 = cabin reference (shape, materials, window and door only). Image 2 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Extreme wide shot, low angle looking up. Tiny in the lower part of the frame, [HOUSE] stands beside [STREAM], about one seventh of the frame width; its single window is a small point of warm light. Above it, filling most of the frame, [GIANTS] Their stems rise out of the mist past the top of the frame, and their vast leaves spread across the upper sky. [RUINS_FAR] [PLANET], in a gap of sky between the stems. The stream winds from the lower right foreground past the front of the cabin into the misty distance, reflecting the pale sky. Blue hour before dawn. 28mm lens, camera low near the stream bank, tilted up. [STYLE] Only one window. The door stays half open. [NEG]
  ```
  訳: 見上げる超引き。画面の下の方に小さく、小川のほとりの小屋が建つ（画面の幅の約7分の1）。1つだけの窓が小さな暖色の点。その上、画面の大部分を、数百mの巨大植物が占める。茎は霧の中から画面の上端を越えてそびえ、巨大な葉が上の空に広がる。小川の上流の遠くに、霧にかすむ遺跡の影。茎の間の空のすきまに青い星。小川は右下の手前から小屋の前を通って霧の奥へ曲がり、淡い空を映す。夜明け前。28mm、小川の岸の低い位置から見上げる。窓は1つだけ。戸は半分開いたまま。
- **動画**:
  ```
  Static camera, locked off. The scene is still; only the thin mist drifts slowly to the right along the ground, and the surface of the stream glints faintly. Blue hour before dawn. Quiet and vast. [KEEP] [NEG]
  ```
  訳: カメラ固定。画面は静止し、地面の薄い霧だけがゆっくり右へ流れ、小川の水面がかすかにきらめく。夜明け前。静かで広大。

---

### #3（0:07–0:11, 4秒）室内の棚と、空いた場所
- **方式**: F。Blender B の CAM_03_17。
- **構図**:
  - 下半分: 棚板が x 5〜95%、y 56〜66% に横たわる（まっすぐな板を、右手前から少し斜めに見る）。くぼみ4つの中心は x 20%・40%・60%・80%。おみやげはそれぞれ画面の幅の約8%。右端（x 80%）が空き。
  - 上半分: 引き違い窓の下の部分（y 8〜54%）。銀色のアルミ枠と、2枚のガラスの合わせ目（x 50%）。窓の外は夜明けの青。外に、巨大植物の茎の青いシルエットが2本。窓の中の右上（x 72%, y 18%）に青い星。
  - 手前の右端: ヘルメットのドームの縁が、x 92〜100% にぼけて入っている。
- **カメラ**: 50mm、高さ 0.85m（棚の上 約0.25m）から10度ほど見下ろす。浅い被写界深度（ピントは棚）。static。
- **被写体の動き**: ヘルメットのドームが右端からゆっくり入ってくる（犬が空いたくぼみの方へ顔を向ける）。ドームにおみやげの光が映る。
- **光と色**: 室内は裸電球の暖色（電球色）。おみやげがやわらかく光る（葉は青緑、石は白いきらめき、殻は真珠色）。窓の外は青。アルミ枠に暖色が乗る。
- **つなぎ**: #2（外の引き）から室内の寄りへ。後ろは #4（外の横の画）。**この最後のコマは #17 の1枚目のもと**になるので、ヘルメットが右から入ったところで終わる画を確保する。
- **1枚目で決めるもの**: くぼみ4つの位置、おみやげ3つの見た目と並び、空いたくぼみ、窓の枠と外の景色と星、ヘルメットの端の位置。
- **動画で動かすもの**: ヘルメット（右から入る）、ドームへの映り込み。
- **参照**: 小物シート、Blender の CAM_03_17 の画。キャラクターシートはヘルメットの見た目だけに使う。
- **画像**:
  ```
  Image 1 = props sheet (shelf, hollows, souvenirs and window only). Image 2 = dog character sheet (helmet only). Image 3 = Blender layout render (composition and camera only; ignore its flat colors). Ignore anything else. Close-up inside [INTERIOR], warm amber light. [SHELF] The souvenirs glow softly. Above, the lower half of one aluminum sliding window with two glass panes shows the blue dawn sky and the faint blue silhouettes of colossal plant stems, with the small pale-blue planet at the window's upper right. At the right edge of the frame, out of focus, the curved edge of a clear glass dome helmet just enters. 50mm lens, slightly above the shelf, looking down a little, shallow depth of field. [STYLE] Only one window. [NEG]
  ```
  訳: 小屋の中の寄り、暖色の光。窓の下の棚板にくぼみ4つ、左から光る葉のかけら・透明な石・真珠色の巻き貝・右端は空き。おみやげはやわらかく光る。上に、ガラス2枚の引き違い窓1つの下半分。夜明けの青い空と、巨大植物の茎のかすかな青いシルエット、窓の右上に青い星。右端に、ぼけた透明なヘルメットの縁が入る。50mm、棚の少し上から少し見下ろし、浅い被写界深度。窓は1つだけ。
- **動画**:
  ```
  The clear helmet dome slowly moves in from the right edge toward the empty hollow, as the dog turns its head to look at it; the glow of the souvenirs reflects softly on the glass. Static camera. Warm interior light, blue dawn outside the window. Very subtle motion. The shelf, the three souvenirs and the empty hollow stay exactly as in the first frame. [NEG]
  ```
  訳: 透明なヘルメットが右端から空いたくぼみの方へゆっくり入ってくる（犬が顔を向ける）。おみやげの光がガラスにやわらかく映る。カメラ固定。室内は暖色、窓の外は夜明けの青。ごく穏やかな動き。棚・おみやげ3つ・空いたくぼみは最初のフレームのまま。

---

### #4（0:11–0:15, 4秒）小屋を出て、飛び石の前まで
- **方式**: F。崩れたら R（Blender A の CAM_04 で、犬の箱が右へ歩いて止まる参照動画）。
- **構図**:
  - 左 x 0〜18%: 小屋の正面の角と、南の側面の端。半分開いた戸のすきま（x 10〜16%, y 40〜76%）から暖色がもれ、踏み台（x 8〜18%, y 78〜81%）と苔を照らす。窓はほぼ真横になるので、ほとんど見えない（見えても細い暖色の線）。
  - 犬: 始まりは x 24%、y 72〜80%（高さ 8%）、苔の上に立ち、真横で右を向く。終わりは x 66%（飛び石の手前の岸）で止まる。
  - 右 x 72〜100%: 小川の岸と水（y 78〜90%）。飛び石の列が岸から右へ渡る（x 74〜100%, y 82%）。小川は手前（y 95%）から奥（y 66%）へ流れる。
  - 地面: 苔と低い草（y 78〜100%）。犬の足先は草にまぎれる。
  - 背景: 地面の霧（y 62〜72%）、その奥に巨大植物の茎が画面の上端を越えてそびえる。上の約40%は夜明けの空。青い星は右上（x 82%, y 12%）。
- **カメラ**: 35mm、高さ 0.9m、道の真横（南）約6mから、水平。static。
- **被写体の動き**: 犬が右へ、ゆっくり一定の速さで約1.8m歩き、飛び石の手前で止まる。止まった後、顔を少し右奥（上流の森）へ向けてよい（崩れたら消す）。戸をくぐる・踏み台を降りる・飛び石を渡る動作は映さない。
- **光と色**: 夜明けの青。戸のすきまの暖色が、犬の背中とヘルメットの左の縁に少し乗る。小川に空の淡い光。
- **つなぎ**: 犬は右向き（#1 と同じ）。右へ歩く → #5 でも右へ歩く。後ろは #5（小川沿い）。
- **1枚目で決めるもの**: 小屋の角と戸、踏み台、犬の始まりの位置と大きさ、小川と飛び石の位置、草の高さ。
- **動画で動かすもの**: 犬の歩き（右へ、止まる）、霧。
- **参照**: キャラクターシート、小屋の参照、Blender の CAM_04 の画。この1枚目は #15 の参照に、最後のコマは #5 の参照になる。
- **画像**:
  ```
  [REFS] Wide side view at dawn. On the left edge, the front corner of [HOUSE]; warm light spills from the gap of its half-open door onto the small concrete step and the moss. [DOG] It stands on the moss just beside the step, small in the frame, in profile, facing right. To the right, [STREAM] with its line of flat stepping stones leading across. Short grass and moss cover the ground, hiding the dog's boots a little. Low mist beyond the stream, and [GIANTS] rising past the top of the frame. [PLANET] Blue hour before dawn. 35mm lens, camera about six meters to the side, low, level. [STYLE] Only one window. The door stays half open. [NEG]
  ```
  訳: 夜明けの横からの引き。左端に小屋の正面の角。半分開いた戸のすきまから、暖かい光が小さなコンクリートの踏み台と苔にもれる。犬は踏み台のすぐ横の苔の上に、小さく、真横で右を向いて立つ。右に、飛び石の列が渡る小川。低い草と苔が地面をおおい、犬のブーツを少し隠す。小川の向こうに低い霧、その奥に巨大植物が画面の上端を越えてそびえる。右上に青い星。夜明け前。35mm、約6m横から、低く、水平。窓は1つだけ。戸は半分開いたまま。
- **動画**:
  ```
  [WALK] The dog walks to the right across the moss toward the stream and stops just before the first stepping stone, then turns its head slightly toward the far forest upstream. Static camera, locked off. Thin mist drifts slowly beyond the stream. Blue hour before dawn. Calm. [KEEP] [NEG]
  ```
  訳: 犬はゆっくり一定の速さで歩く（走らない・跳ねない）。苔の上を右へ、小川の方へ歩き、最初の飛び石の手前で止まって、顔を少し上流の遠い森の方へ向ける。カメラ固定。小川の向こうで薄い霧がゆっくり流れる。夜明け前。静か。

---

### #5（0:15–0:19, 4秒）小川に沿って森の奥へ
- **方式**: R。Blender A の CAM_05（犬の箱とカメラが同じ速さで右へ動く参照動画）。
- **構図**:
  - 前景 y 80〜100%: 手前の岸の水と丸い石が、大きくぼけて左へ流れる。
  - 中景: 小川の水面（y 72〜82%）、向こう岸の苔と低い草。犬は向こう岸を右へ歩く。x 45%、y 60〜73%（高さ 13%）、真横で右向き。足先は草と、手前の水のぼけに隠れる。
  - 背景: 巨大植物の根もとと茎（犬の数百倍）が霧の中に重なり、ゆっくり左へ流れる（遠いものほど遅い）。上の約35%は朝の空と、高い葉の影。
- **カメラ**: 50mm、小川の向こう岸（犬から約5.5m）、高さ 0.6m、少し見上げる。tracking shot。犬と同じ速さで右へ（4秒で約2m）。犬の画面の位置は変わらない。
- **被写体の動き**: 犬はゆっくり一定の速さで右へ歩く。犬の画面の位置は止まり、背景と手前の水・石が左へ流れる。
- **光と色**: 夜明けの青から、日の出のころの淡い青緑へ。右上（森の奥）からやわらかい朝の光が差し、水面と霧が白く光る。
- **つなぎ**: #4 の右へ歩く動きが続く（同じ右向き）。後ろは #6（森の底。小川が根もとへ入る）。
- **1枚目（参照画像）で決めるもの**: 犬の姿と向き、小川と岸の見た目、背景の根もとの大きさ、終わりの色（淡い青緑）。
- **動画で動かすもの**: カメラの横移動と犬の歩き（参照動画）、光の移り変わり、霧。
- **参照**: キャラクターシート、#4 の最後のコマ（犬の姿・小川）、このショットの静止画、参照動画。
- **画像（参照画像用の静止画）**:
  ```
  Image 1 = dog character sheet. Image 2 = last frame of the previous shot (dog, stream and banks only). Image 3 = Blender layout render (composition only; ignore its flat colors). Ignore anything else. Wide side view across a quiet shallow stream at sunrise. [DOG] It walks along the far bank in profile, facing right, small, in the center of the frame; short grass hides its boots. In the foreground, clear slow water and smooth round stones, out of focus. Behind the dog, the bases of colossal semi-translucent blue-green plants, hundreds of times its size, stand in the mist. Soft morning light from the upper right turns the mist and the water white. Pale blue to blue-green. 50mm lens, camera low on the near bank, level. [STYLE] [NEG]
  ```
  訳: 日の出のころ、静かな浅い小川を横から見る引き。犬は向こう岸を右向きの真横で歩き、小さく、画面の中央に。低い草がブーツを隠す。手前は澄んだゆっくりした水と丸い石、ぼけている。犬の後ろに、犬の数百倍の巨大な半透明の青緑の植物の根もとが、霧の中に立つ。右上からのやわらかい朝の光が、霧と水を白く光らせる。淡い青から青緑。50mm、手前の岸の低い位置、水平。
- **動画（参照動画つき）**:
  ```
  Image 1 = dog character sheet. Image 2 = still of this shot (environment, light and colors). Follow the reference video for all camera and object motion. In the reference video: red = the dog's body and legs, yellow = the dog's head, light blue = the stream, green = moss and grass, blue-green = the giant plants, gray = stones. [DOG] [WALK] It walks to the right along the far bank of the stream. The camera tracks sideways together with the dog at the same speed, so the dog stays in the same place in the frame while the stones and water in the foreground and the giant plants behind slide slowly to the left, the distant ones more slowly. As it walks, the light gradually turns from dawn blue to the pale blue-green of morning. Smooth and calm. [NEG]
  ```
  訳: 動きはすべて参照動画に従う（赤=犬の胴体と脚、黄=犬の頭、水色=小川、緑=苔と草、青緑=巨大植物、灰=石）。犬はゆっくり一定の速さで、小川の向こう岸を右へ歩く。カメラは犬と同じ速さで横に付いて動くので、犬は画面の同じ場所にいて、手前の石と水、後ろの巨大植物がゆっくり左へ流れる（遠いものほど遅い）。歩くにつれて、光は夜明けの青から朝の淡い青緑へ、だんだん変わる。滑らかで落ち着いた動き。

---

### #6（0:19–0:23, 4秒）森の底で見上げる
- **方式**: F。Blender C の CAM_06。
- **構図**:
  - 前景: 苔の床（y 85〜100%）。右下に小川が根の間へ入っていく（x 60〜100%, y 82〜100%）。小さな光の粒がいくつか。
  - 中景: 犬が x 48%、y 72〜85%（高さ 13%）、小川のほとりに立つ。3/4 の後ろ姿で、奥（やや左）を向き、頭を少し上げている。
  - 背景・上: 巨大な半透明の葉と茎が画面の上端を越えて伸びる。葉1枚（犬の約30倍）が x 0〜70%、y 15〜40% に頭上をアーチ状に覆う。左上から白い光の筋が霧を通って斜めに落ちる。
- **カメラ**: 24mm、地面から約0.2m、上へ10度。slow tilt up で、4秒で約25度上へ（終わりに犬は画面の下の端近くに残る）。
- **被写体の動き**: カメラのティルトが主。犬は頭をゆっくり上げる（わずか）。水面がかすかに光る。
- **光と色**: 昼の青緑。左上からの白い光。霧で奥を薄く。
- **つなぎ**: #5 の終わりの淡い青緑を引き継ぎ、小川に沿って森へ入った。後ろは #7（奥へ歩き出す）。
- **1枚目で決めるもの**: 犬と頭上の葉の大きさの比、小川の入り方、光の筋の向き、霧の濃さ。
- **動画で動かすもの**: カメラのティルト、犬の頭、光の粒。
- **参照**: キャラクターシート、Blender の CAM_06 の画。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Low angle full shot on the forest floor of [WORLD], where a small clear stream flows in among the roots. [DOG] It stands on soft moss beside the stream in the lower third, seen from behind in a three-quarter view, facing into the distance slightly left, head slightly raised. Behind and above it, colossal semi-translucent leaves and stems rise past the top of the frame; one leaf blade, about thirty times the dog's size, arches overhead. White shafts of light fall from the upper left through the mist; tiny glowing motes drift. Camera 20 cm above the ground, 24mm lens. Blue-green daylight. [STYLE] [NEG]
  ```
  訳: 小さな澄んだ小川が根の間へ流れ込む、異星の森の底を低いアングルの全身で。犬は下の3分の1、小川のそばの苔の上に立ち、3/4の後ろ姿で奥（やや左）を向き、頭を少し上げる。背後と頭上に巨大な半透明の葉と茎が画面の上端を越えて伸び、犬の約30倍の葉が頭上を覆う。左上から白い光の筋が霧を通って落ち、小さな光の粒が漂う。地面から20cm、24mm。青緑の昼の光。
- **動画**:
  ```
  Slow tilt up from the dog toward the colossal leaves overhead, while the dog slowly lifts its head to look up. Tiny glowing motes drift slowly upward; the stream glints softly. White light shafts from the upper left, blue-green daylight. Calm, awe. [KEEP] [NEG]
  ```
  訳: 犬から頭上の巨大な葉へ、ゆっくりティルトアップ。犬はゆっくり頭を上げて見上げる。光の粒がゆっくり上へ漂い、小川がやわらかく光る。左上から白い光の筋、青緑の昼の光。静かな畏れ。

---

### #7（0:23–0:27, 4秒）根の橋の谷を奥へ
- **方式**: F。Blender C の CAM_07_14（#14 と共有）。崩れたら R（犬の箱が根の上を奥へ進む参照動画）。
- **構図**:
  - 前景: 中くらいの半透明の葉1枚が左下（x 0〜35%, y 70〜100%）にぼけて入る（大きさの基準）。
  - 中景: 巨大な根が橋のように何本も重なる谷。主の根が画面の下の中央から奥のアーチへ伸びる。根の下を小川が細く流れ、ところどころ光る（y 75〜90%）。犬は x 50%、y 62〜67%（高さ 5%）、後ろ姿。
  - 背景: 霧にかすむ石のアーチ（遺跡）が x 50%、y 30〜50%。
- **カメラ**: 24mm、根の上約1.5m（犬の約4倍の高さ）、8度ほど見下ろす（slight high angle）。slow push in、4秒で約2m前へ。
- **被写体の動き**: 犬が根の上を奥へゆっくり歩く（小さい後ろ姿なので脚の細部は見えない）。
- **光と色**: 昼の青緑、白いもや。光は左上から。
- **つなぎ**: 出かける方向 = 奥へ。小川の上流へ向かう。#14 は同じカメラで、手前へ戻る。後ろは #8。
- **1枚目で決めるもの**: 根の橋の形、小川の位置、犬の位置と大きさ、アーチの位置、手前の葉。**#14 の1枚目と同じ配置**にするため、Blender の画を共通にする。
- **動画で動かすもの**: 犬の歩き、カメラの前進、霧。
- **参照**: キャラクターシート、Blender の CAM_07_14 の画。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Extreme wide shot of a valley where colossal roots cross like bridges, in [WORLD]; a thin clear stream winds below the roots. [DOG] It is tiny, in the lower center, standing on the main root, seen from behind, facing away toward a mist-veiled ancient stone arch far ahead in the center of the frame. A medium-sized translucent leaf fills the lower left foreground, out of focus. Hazy daylight from the upper left, blue-green and white. 24mm lens, slight high angle. [STYLE] [NEG]
  ```
  訳: 巨大な根が橋のように重なる谷の超引き。根の下を細い澄んだ小川が曲がりながら流れる。犬は画面の下の中央に小さく、主の根の上に後ろ姿で立ち、奥の中央の、霧にかすむ古い石のアーチの方を向く。左下の手前に中くらいの半透明の葉がぼけて入る。左上からのもやのかかった昼の光、青緑と白。24mm、わずかに見下ろす。
- **動画**:
  ```
  [WALK] The tiny dog walks away along the root toward the distant stone arch. Slow push in. Mist drifts slowly between the roots; the stream below glints. Soft hazy daylight, blue-green palette. Calm. [KEEP] [NEG]
  ```
  訳: 犬はゆっくり一定の速さで歩く。小さな犬が、根の上を奥の石のアーチへ向かって歩いていく。ゆっくり前進。根の間を霧がゆっくり流れ、下の小川が光る。やわらかいもやの昼の光、青緑。静か。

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

### #9（0:31–0:35, 4秒）遺跡の入口（小川の源）
- **方式**: F。Blender D の CAM_09。
- **構図**:
  - 苔むした巨大な石のアーチが画面の中央（x 15〜85%, y 5〜80%）。犬の20倍以上の高さ。中から琥珀色の光が漏れる。
  - アーチと犬の間に、苔むした石の段（1段は犬の高さくらい。大きさの基準）。段の右の端の石の間から、細い水の流れが出て、手前の右（x 70〜100%, y 85〜100%）へ流れる（小川の源）。
  - 犬は後ろ姿で座り、x 50%、y 74〜86%（高さ 12%）。犬はアーチより手前にいる。
  - 画面の端は青緑の昼の光が残る。
- **カメラ**: 24mm、犬の頭の高さ（約0.4m）、水平〜わずかに見上げる。static。
- **被写体の動き**: 犬が頭を少しだけ傾ける。琥珀の光の中でちりがゆっくり漂う。細い流れがかすかに光る。
- **光と色**: 昼の青緑（外）と琥珀（中）の境目。琥珀の光が犬の輪郭を縁取る（逆光）。
- **つなぎ**: #7 で奥に見えていたアーチに着いた。小川をたどって源まで来た。後ろ姿・奥向きが続く。後ろは #10（中へ）。
- **1枚目で決めるもの**: アーチと犬の大きさの比、段、細い流れ、青緑と琥珀の配分。
- **動画で動かすもの**: 犬の頭（わずか）、ちり、水の光。
- **参照**: キャラクターシート、Blender の CAM_09 の画。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Full shot at the entrance of ancient ruins in [WORLD]. A colossal mossy stone arch, more than twenty times the dog's height, fills the center of the frame; warm amber light glows from inside. Worn plain stone, no carvings, no symbols. Mossy stone steps lie between the dog and the arch; a thin trickle of clear water emerges from between the stones on the right and flows toward the lower right. [DOG] It sits in the lower center in front of the steps, seen from behind, small against the arch, rim-lit in amber. Blue-green daylight at the edges of the frame, amber in the center. 24mm lens, camera at the dog's head height, level. [STYLE] [NEG]
  ```
  訳: 異星の古い遺跡の入口の全身。犬の20倍以上の高さの、苔むした巨大な石のアーチが画面の中央を占め、中から暖かい琥珀色の光。風化した無地の石、彫刻や記号はなし。犬とアーチの間に苔むした石の段。右の石の間から細い澄んだ水が出て、右下へ流れる。犬は下の中央、段の手前に後ろ姿で座り、アーチに比べて小さく、輪郭が琥珀色に光る。画面の端は青緑の昼の光、中央は琥珀。24mm、犬の頭の高さ、水平。
- **動画**:
  ```
  The dog slowly tilts its head slightly to one side. Static camera, locked off. Dust motes drift slowly in the amber light from the arch; the thin trickle of water glints. Hushed, solemn. [KEEP] [NEG]
  ```
  訳: 犬がゆっくり、少しだけ頭を傾ける。カメラ固定。アーチからの琥珀の光の中を、ちりがゆっくり漂い、細い水の流れが光る。静かで厳か。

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
  [WALK] The dog walks away down the corridor; the camera tracks slowly forward behind it at the same pace, keeping the dog the same size in the frame. Amber light ahead. Quiet, reverent. [KEEP] [NEG]
  ```
  訳: 犬はゆっくり一定の速さで歩く。犬が通路の奥へ歩き、カメラは同じ速さで後ろからゆっくり付いていく（犬の大きさは変わらない）。前方に琥珀の光。静かで敬虔。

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

### #14（0:52–0:56, 4秒）夕方の帰り道（根の橋の谷）
- **方式**: F。Blender C の CAM_07_14（#7 の始まりの位置と同じ）。
- **構図**:
  - #7 と同じ配置（手前左下のぼけた葉、根の橋、根の下の小川、奥の中央のアーチ）。
  - 低い太陽が奥のアーチのあたりに。巨大な葉が逆光で金色に透ける。根の下の小川が金色に光る。
  - 犬は主の根の上を手前へ歩く。始まり x 50%、y 62〜67%（高さ 5%）→ 終わり y 64〜72%（高さ 8%）。ほぼシルエット、ヘルメットの縁に金色の光。
  - 種は犬の左（画面の左側）、ヘルメットの高さに浮く。
- **カメラ**: 24mm、#7 と同じ位置・高さ・角度。static。
- **被写体の動き**: 犬が手前へゆっくり歩き、種が同じ高さで付いてくる。犬は一度だけ種を見上げてもよい（崩れたら、この指示を消す）。
- **光と色**: 夕方の金、逆光、長い影が手前へ伸びる。
- **つなぎ**: #7 と同じ場所を逆向きに（奥へ → 手前へ）。種は #13 の終わりと同じく犬の左。後ろは #15（小川沿いに小屋へ）。
- **1枚目で決めるもの**: #7 と同じ構図、夕方の色、種の位置。
- **動画で動かすもの**: 犬の歩き、種の付いてくる動き。
- **参照**: キャラクターシート、Blender の CAM_07_14 の画、#7 の1枚目（場所の見た目）、#12 の最後のコマ（種）。最後のコマを `frames/` に入れる（#15 の参照）。
- **画像**:
  ```
  Image 1 = dog character sheet (identity only). Image 2 = first frame of the earlier valley shot (place, roots, stream, arch and foreground leaf; ignore its light). Image 3 = the floating seed (look only). Image 4 = Blender layout render (composition and camera only). Ignore anything else. The same valley of colossal root bridges, now at golden hour. The low sun glows behind the distant stone arch at the center, backlighting the colossal translucent leaves in gold; the thin stream below the roots shines gold. [DOG] It walks along the main root toward the camera, small in the lower center, almost a silhouette, with a golden rim of light on the helmet. [SEED] It floats beside the dog at helmet height, on the left side of the frame. The same out-of-focus leaf in the lower left foreground. Long shadows toward the camera. 24mm lens, slight high angle. [STYLE] [NEG]
  ```
  訳: 同じ巨大な根の橋の谷、夕方の金色の時間。低い太陽が奥の中央の石のアーチの向こうで光り、巨大な半透明の葉を金色に透かす。根の下の細い小川が金色に光る。犬は主の根の上を手前へ歩き、下の中央に小さく、ほぼシルエットで、ヘルメットの縁に金色の光。光る種が犬の左、ヘルメットの高さに浮かぶ。左下の手前に同じぼけた葉。長い影が手前へ。24mm、わずかに見下ろす。
- **動画**:
  ```
  [WALK] The dog walks toward the camera along the root; the glowing seed floats along beside it at the same height. Static camera. Golden backlight, long shadows toward the camera. Warm and gentle. [KEEP] [NEG]
  ```
  訳: 犬はゆっくり一定の速さで歩く。犬が根の上を手前へ歩き、光る種が同じ高さで横に付いて漂う。カメラ固定。金色の逆光、手前へ長い影。暖かくやさしい。
  - 見上げる動きを足す場合は、2文目の後に `Once, the dog briefly looks up at the seed.` を加える。

---

### #15（0:56–1:00, 4秒）小川に沿って小屋へ帰る
- **方式**: F。崩れたら R（Blender A の CAM_15。犬の箱が奥から手前へ歩く参照動画）。
- **構図**:
  - 左 x 8〜40%: 小屋（y 54〜72%）。#1 と同じ側から、左に南の側面、右に正面。窓（x 24〜31%, y 60〜65%）が暖色に灯り、戸のすきま（x 35〜38%）から暖色がもれる。小屋の前の苔に、窓の光がやわらかく落ちる。
  - 右: 小川が右下の手前（x 55〜100%, y 84〜100%）から、奥（x 52〜62%, y 58%）へ続く。水面に、空に残る金色と、窓の暖色が映る。飛び石が小屋の正面の前に小さく見える。
  - 犬: 小屋の側の岸を、奥から手前へ歩く。始まり x 56%、y 57〜62%（高さ 5%）→ 終わり x 52%、y 60〜67%（高さ 7%）。体はほぼシルエット。種が犬の左（画面の左）、ヘルメットの高さに浮き、金色に光る。
  - 地面: 苔と低い草（犬の足先は草と暗さに隠れる）。地面近くに薄い霧。
  - 背景: 巨大植物の茎が画面の上端を越えてそびえる（暗い青のシルエット、上の葉の縁にだけ金色の名残）。奥の霧に遺跡の影がかすむ（無理に入れない）。空の低いところに金色、上は夕暮れの青。右上（x 80%, y 12%）に青い星。
- **カメラ**: 35mm、小屋から約12m離れた小屋の側の岸、高さ 1.0m、水平。static。
- **被写体の動き**: 犬が手前へ、ゆっくり一定の速さで歩き、種が同じ高さで付いてくる。それ以外は、霧と水面だけ。
- **光と色**: 日没の直後。空の低いところに金色の名残、地上は青く沈み始める。暖色は窓・戸のすきま・種の3つ。
- **つなぎ**: #14 の「手前へ帰る」が続く。種は犬の左で同じ。後ろは #16（同じ小屋の全景、夕暮れ）。
- **1枚目で決めるもの**: 小屋の位置と窓の灯り、小川の向き、犬と種の始まりの位置と大きさ、空の色の配分、星。
- **動画で動かすもの**: 犬の歩き、種の付いてくる動き、霧、水面。
- **参照**: キャラクターシート、小屋の参照、#4 の1枚目（小屋・戸・小川の見た目）、#12 の最後のコマ（種）、#14 の最後のコマ（作っていれば。種の位置）、Blender の CAM_15 の画。
- **画像**:
  ```
  Image 1 = dog character sheet (identity only). Image 2 = cabin reference (shape, materials, window and door only). Image 3 = the floating seed (look only). Image 4 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Wide shot just after sunset. On the left, [HOUSE]; its single window glows warm, and warm light spills from the gap of the half-open door onto the moss. On the right, [STREAM] runs from the lower right foreground away into the distance, reflecting the last gold of the sky and the warm window. [DOG] It walks toward the camera along the bank on the cabin's side, small in the middle distance, almost a silhouette in the dim light; short grass hides its boots. [SEED] It floats beside the dog at helmet height, on the left side of the frame. [GIANTS] Their stems are dark blue silhouettes, with a faint golden edge high on the leaves. A band of gold low in the sky fading to blue dusk above. [PLANET] 35mm lens, camera low on the bank, level. [STYLE] Only one window. The door stays half open. [NEG]
  ```
  訳: 日没の直後の引き。左に小屋、1つだけの窓が暖かく灯り、半分開いた戸のすきまから暖かい光が苔にもれる。右に、小川が右下の手前から奥へ続き、空に残る金色と、窓の暖色を映す。犬は小屋の側の岸を手前へ歩き、中ほどの距離に小さく、薄暗い光でほぼシルエット。低い草がブーツを隠す。光る種が犬の左、ヘルメットの高さに浮かぶ。巨大植物の茎は暗い青のシルエットで、高い葉の縁にだけかすかな金色。空の低いところに金色の帯、上は夕暮れの青。右上に青い星。35mm、岸の低い位置、水平。窓は1つだけ。戸は半分開いたまま。
- **動画**:
  ```
  [WALK] The dog walks toward the camera along the stream bank, heading home; the glowing seed floats along beside it at the same height. Static camera, locked off. Thin mist drifts low over the water; the window keeps glowing warm. Just after sunset, gold fading to blue. Warm and quiet. [KEEP] [NEG]
  ```
  訳: 犬はゆっくり一定の速さで歩く。犬が小川の岸を手前へ、家へ向かって歩き、光る種が同じ高さで横に付いて漂う。カメラ固定。水の上を薄い霧が低く流れ、窓は暖かく灯ったまま。日没の直後、金色から青へ。暖かく静か。

---

### #16（1:00–1:04, 4秒）夕暮れの全景
- **方式**: F。Blender A の CAM_02_16（#2 と同じカメラ）。
- **構図**: #2 と同じ。ちがいは、時間が夕暮れ（地平にごく薄いばら色）、巨大植物がもっと暗い青のシルエットになること、窓の暖色の点が #2 より少しはっきりすること。犬は映らない（もう小屋の中）。
- **カメラ**: #2 と同じ。static。
- **被写体の動き**: 霧がゆっくり右へ流れる。水面がかすかに光る。それ以外は動かない。
- **光と色**: 夕暮れの青、地平にごく薄いばら色。暖色は窓の点と戸のすきまだけ。
- **つなぎ**: #15 で小屋に帰り着いた後。#2 と同じ画で「帰ってきた」と読める。後ろは #17。
- **1枚目で決めるもの**: #2 と同じ小屋・小川・巨大植物・遺跡・星。夕暮れの色。
- **動画で動かすもの**: 霧と水面だけ。
- **参照**: #2 の1枚目（編集のもと）。
- **画像（#2 の1枚目の編集）**:
  ```
  This is an edit of Image 1 (the dawn wide shot of the cabin beneath the giant plants). Keep the camera, the cabin, the stream, the giant plants, the distant ruins, the mist, the planet's position and all sizes exactly the same. Change only: the time becomes blue dusk after sunset, with a faint rose tint at the low horizon; the giant plants become deeper blue silhouettes; the window glows warm, slightly brighter than before. Only one window. The door stays half open. [NEG]
  ```
  訳: これは画像1（巨大植物の下の小屋の、夜明けの全景）の編集。カメラ・小屋・小川・巨大植物・遠くの遺跡・霧・星の位置・すべての大きさはそのまま。変えるのは、時間を日没後の夕暮れの青にし、低い地平にごく薄いばら色を入れること。巨大植物をもっと深い青のシルエットにすること。窓は暖かく、前より少し明るく光る。窓は1つだけ。戸は半分開いたまま。
- **動画**:
  ```
  Static camera, locked off. The scene is still; only the thin mist drifts slowly to the right along the ground, and the stream glints faintly. The window glows steadily. Blue dusk. Quiet and vast. [KEEP] [NEG]
  ```
  訳: カメラ固定。画面は静止し、地面の薄い霧だけがゆっくり右へ流れ、小川がかすかに光る。窓は同じ明るさで光り続ける。夕暮れの青。静かで広大。

---

### #17（1:04–1:08, 4秒）空いた場所が埋まる
- **方式**: F。Blender B の CAM_03_17（#3 と同じカメラ）。
- **構図**: #3 の最後のコマと同じ（ヘルメットが右から入り、空いたくぼみの方を向いている）。ちがいは、窓の外が深い夕暮れの青（巨大植物の茎はさらに暗いシルエット）、空いたくぼみ（x 80%）の真上（y 44%）に種が浮いていること。
- **カメラ**: #3 と同じ。static。
- **被写体の動き**: 種がゆっくりくぼみへ降りて止まる（1動作だけ）。光が落ち着き、4つの光が並ぶ。ヘルメットはわずかに下へ（種を追う）。
- **光と色**: 室内の裸電球の暖色、窓の外は深い夕暮れの青。4つの光がドームに映る。
- **つなぎ**: #3 と同じ画で、問いの答え。後ろは #18（4つの光が窓の下に並ぶ画）。
- **1枚目で決めるもの**: #3 と同じ棚・おみやげ・窓の枠・ヘルメット・暖色。種の位置（くぼみの真上）。
- **動画で動かすもの**: 種（降りて止まる）、ヘルメット（わずか）。
- **参照**: #3 の最後のコマ（編集のもと）、#12 の最後のコマ（種）。最後のコマを `frames/` に入れる（#18 の参照）。
- **画像（#3 の最後のコマの編集）**:
  ```
  This is an edit of Image 1 (the last frame of the dawn shelf shot). Image 2 = the floating seed (look only). Keep the camera, the shelf board, the three souvenirs, the empty hollow on the right, the aluminum window frame, the out-of-focus helmet at the right edge and the warm interior light exactly the same. Change only: the sky in the window becomes deep blue dusk, with the plant stems as darker silhouettes and the small pale-blue planet still at the window's upper right; add [SEED] hovering just above the empty hollow on the right. Only one window. [NEG]
  ```
  訳: これは画像1（夜明けの棚のショットの最後のコマ）の編集。画像2は浮く種（見た目だけ）。カメラ・棚板・おみやげ3つ・右の空いたくぼみ・アルミの窓枠・右端のぼけたヘルメット・室内の暖色はそのまま。変えるのは、窓の空を深い夕暮れの青にし（植物の茎はより暗いシルエット、青い星は窓の右上のまま）、右の空いたくぼみのすぐ上に、浮いている光る種を足すこと。窓は1つだけ。
- **動画**:
  ```
  The glowing seed slowly descends into the empty hollow on the right and settles there; its glow steadies, and now four soft lights sit in a row, reflected on the helmet glass. The helmet moves down very slightly, following it. Static camera. Warm interior, blue dusk outside. Very subtle motion. The shelf and the three souvenirs stay exactly as in the first frame. [NEG]
  ```
  訳: 光る種が右の空いたくぼみへゆっくり降りて、そこに収まる。光が落ち着き、4つのやわらかい光が並んで、ヘルメットのガラスに映る。ヘルメットは種を追ってわずかに下へ。カメラ固定。室内は暖色、外は夕暮れの青。ごく穏やかな動き。棚とおみやげ3つは最初のフレームのまま。

---

### #18（1:08–1:12, 4秒）窓の向こうの青い星
- **方式**: F。Blender B の CAM_18。
- **構図**:
  - 前景: 腰かけ台に座る犬の後ろ姿（ヘルメットの後ろと肩）が右下（x 55〜100%, y 50〜100%）に大きく、やわらかいピント。
  - 中景: 引き違い窓が中央やや左（x 18〜72%, y 20〜55%）。銀色のアルミ枠、2枚のガラス。窓の下の棚に4つの光（y 58〜62%）。
  - 背景（窓の外）: 夕暮れの青い空、巨大植物の茎の暗いシルエット、窓の中の右上に青い星。手前の地面に、小川がかすかに光る（窓の下の方）。
  - 画面の上の端（y 0〜6%）に、裸電球の暖色の光がにじんでもよい（電球そのものは入れなくてよい）。
- **カメラ**: 35mm、犬の頭の高さ（床から約0.8m）、すぐ後ろ。slow push in、4秒で約0.3m窓へ。
- **被写体の動き**: カメラの前進が主。犬は頭をゆっくり上げて青い星を見る（わずか）。
- **光と色**: 室内の暖色、窓の外の夕暮れの青。少し切ない。
- **つなぎ**: #17 の4つの光が、引いた画で窓の下に並ぶ。星は右上（全ショット共通）。後ろは #19（外の踏み台へ）。尺を詰めるときに抜ける候補。
- **1枚目で決めるもの**: 肩越しの配置、窓と外の景色と星、4つの光の並び（#17 の最後のコマに合わせる）。
- **動画で動かすもの**: カメラの前進、犬の頭。
- **参照**: キャラクターシート、小物シート（窓）、#17 の最後のコマ、Blender の CAM_18 の画。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = last frame of the shelf shot (the shelf with four lights). Image 3 = Blender layout render (composition and camera only; ignore its flat colors). Ignore anything else. Over-the-shoulder medium shot inside [INTERIOR]. [DOG] It sits on a low bench in the right foreground, seen from behind, the back of its clear dome helmet and its shoulders softly out of focus, facing the single aluminum sliding window at the center left. On the shelf board under the window, four soft lights sit in a row: the glowing leaf fragment, the clear stone, the pearly shell and the golden seed on the far right. Through the window: the blue dusk sky, dark silhouettes of colossal plant stems, a faint glint of the stream below, and the small pale-blue planet at the window's upper right. Warm amber light from a bare bulb above. 35mm lens, camera just behind the dog at its head height. [STYLE] Only one window. [NEG]
  ```
  訳: 小屋の中、肩越しの中景。犬は右手前の低い腰かけ台に後ろ姿で座り、透明なヘルメットの後ろと肩がやわらかくぼける。中央やや左の1つだけのアルミの引き違い窓の方を向く。窓の下の棚板に、4つのやわらかい光（光る葉のかけら、透明な石、真珠色の殻、右端の金色の種）が並ぶ。窓の外は夕暮れの青い空、巨大植物の茎の暗いシルエット、下に小川のかすかな光、窓の右上に青い星。上の裸電球の暖かい光。35mm、犬のすぐ後ろ、頭の高さ。窓は1つだけ。
- **動画**:
  ```
  Slow push in toward the window, while the dog slowly lifts its head to look at the pale-blue planet. Warm interior, blue dusk outside. Quiet, a little wistful. [KEEP] [NEG]
  ```
  訳: 窓へゆっくり前進。犬はゆっくり頭を上げて青い星を見る。室内は暖色、外は夕暮れの青。静かで、少し切ない。

---

### #19（1:12–1:16, 4秒）ループの画
- **方式**: F。Blender A の CAM_01_19（#1 と同じカメラ）。
- **構図**: #1 と同じ（小屋・窓・戸・踏み台、犬の位置・大きさ・向き、小川、巨大植物、星）。ちがいは、時間が夕暮れ、犬の頭が始まりで空を見上げていること（#1 の終わりと同じ姿勢）。
- **カメラ**: #1 と同じ。35mm、高さ 0.5m、少し見上げる。slow push in（#1 と同じ速さ。ループで速さの段差を出さない）。
- **被写体の動き**: 座ったまま、見上げていた顔を、ゆっくり右奥の森（小川の上流）へ水平に向ける（「明日もまた行く」）。体と足は動かさない。
- **光と色**: 夕暮れの青と窓・戸の暖色。#1 と同じ配分。
- **つなぎ**: 最後のコマ（森を水平に見る顔）→ #1 の最初のコマ（同じ姿勢）。最後のコマを `frames/` に入れ、#1 の1枚目と色と頭の向きを比べる。
- **1枚目で決めるもの**: #1 と同じ構図、夕暮れの色、見上げた頭の姿勢。
- **動画で動かすもの**: 犬の頭（下げて右奥へ）、カメラの前進、地面の霧。
- **参照**: #1 の最後のコマ（編集のもと）。
- **画像（#1 の最後のコマの編集）**:
  ```
  This is an edit of Image 1 (the dawn frame of the dog on the cabin's step, looking up at the sky). Keep the camera, the dog's position, size, pose, body and suit, the cabin, the window, the half-open door, the step, the stream, the giant plants and the planet exactly the same. Change only: the time becomes blue dusk after sunset, with the same deep blue tone and the same warm glow from the window and the door gap. Only one window. The door stays half open. [NEG]
  ```
  訳: これは画像1（小屋の踏み台で空を見上げる犬の、夜明けの画）の編集。カメラ・犬の位置と大きさと姿勢と体と服・小屋・窓・半分開いた戸・踏み台・小川・巨大植物・星はそのまま。変えるのは、時間を日没後の夕暮れの青にすることだけ（同じ深い青、窓と戸のすきまの同じ暖色）。窓は1つだけ。戸は半分開いたまま。
- **動画**:
  ```
  The dog slowly lowers its head from the sky and turns it level toward the far forest on the right; its body and paws stay still. Slow push in, very slight. Thin mist drifts slowly over the ground and the stream. Blue dusk, warm window glow on the left. Calm, quiet, loopable. [KEEP] [NEG]
  ```
  訳: 犬がゆっくり頭を空から下げて、右の遠い森へ水平に向ける。体と足は動かない。ごくわずかなゆっくりした前進。地面と小川の上を薄い霧がゆっくり流れる。夕暮れの青、左に窓の暖色。静かで、ループできる終わり。

---

## 6. 生成の順番

1. **確認**（生成の前）: 使うモデルの入力制約（最初のフレームと参照動画を同時に使えるか、最短の長さと刻み、縦横比）を `models_explore` の `get` で確認する。visual-generator が見積りを出し、ユーザーの承認を得る。
2. **参照画像**: 犬のキャラクターシート → 小屋の参照（3面）→ 小物シート。犬と小屋は、ここで気に入るまで直す（以後の全ショットの土台）。小屋は「窓1つ・戸は半分開き・看板や室外機なし」を必ず確かめる。できたらすぐドライブの `assets/` へ。
3. **Blender の構図**: シーン A（作り直し）→ B → C → D の順。各カメラの画（1枚目の構図用）を書き出し、#5・#13 の参照動画を書き出す（#4・#10・#15 は予備）。`.blend` はドライブの `blend/`、書き出しは `renders/` へ。古いシーンA の書き出しは、新しいものと混ざらないよう、ファイル名か記録で「旧」と分かるようにする（消すかどうかはユーザーの判断）。
4. **各ショットの1枚目**（依存の順）:
   - #1 → #19（#1 の動画の最後のコマの編集）／ #2 → #16（#2 の編集）
   - #3、#4、#6、#7、#8、#9、#10、#11
   - #5・#13 の参照画像用の静止画（#5 は #4 の動画の後、#13 は種の見た目が決まった後で直してよい）
   - #12（#11 の動画の後）、#14・#15（#12 の動画の後。種の参照）、#17（#3 の動画の後）、#18（#17 の動画の後）
5. **動画**: 36秒の短縮版に使うショットを先に作る。予算が途中で止まっても、短縮版は組める。
   - 第1陣（短縮版）: #1、#2、#3、#4、#7、#11、#13、#15、#17、#19
     - 依存: #1 の動画 → #19 の1枚目。#3 の動画 → #17 の1枚目。#12 の最後のコマが #13・#15・#17 の種の参照なので、**#12 を第1陣の #11 の直後に入れる**（短縮版では使わないが、種の基準のため）。
   - 第2陣: #5、#6、#8、#9、#10、#12（第1陣で済んでいなければ）、#14、#16、#18
   - 各動画の最後のコマで、次に参照するもの（#1・#3・#4・#11・#12・#14・#17・#19）は、取り出したらすぐ `frames/` へ。
6. **ループの確認**: #19 の最後のコマと #1 の最初のコマを並べ、色と頭の向きを比べる。違えば編集で色を合わせる。
7. 生成した画像・動画の URL、job ID、ファイル名、ドライブのリンクは、visual-generator が `04-assets.md` と作品リポジトリの `shots/` に残す。

---

## 7. 崩れやすいショットと予備案

| 順位 | # | 崩れ方の予想 | 予備案 |
|---|---|---|---|
| 1 | #13 | 種がちらつく・消える・速くなる・向きがばらばら。犬が画面から出る | (1) 参照動画の種を10粒前後に減らし、残りは光の柱の中の光の粒（ぼけ）で量感を出す。(2) カメラを固定にして、種がのぼる動きだけにする（シネマグラフ）。(3) 種を2回に分けず、山の秒数（5秒）を守る |
| 2 | #5 | 歩きの脚が崩れる・すべるように進む。犬が画面の中で前後に動く。背景の流れる向きが逆、速さがばらつく。水が速く流れる・しぶきが出る | (1) 参照動画の速さを下げる（4秒で1.5m）。(2) 犬をもっと小さく（10%）、手前の水のぼけを大きくして足先を隠す。(3) トラッキングをやめ、カメラ固定で犬が右へ画面を横切る画にする（#4 と同じ作り）。(4) 最後の手段: 小川のほとりに立つ犬の固定の画（霧と水だけ動く） |
| 3 | #4 | 歩きの脚が崩れる。戸から出てくる動作を勝手に足す・戸が閉まる。止まらずに飛び石を渡ってしまう・水に入る | (1) R 方式（犬の箱が右へ歩いて止まる参照動画）。(2) 「止まって顔を向ける」の文を消し、歩くだけにする。(3) 「立っている犬」と「飛び石の手前に立つ犬」の2つの固定の画をハードカットでつなぐ（どちらも動きは霧だけ） |
| 4 | #15 | 歩きの脚が崩れる。種が離れる・消える。窓の灯りが消える・増える、小屋の形が変わる。暗すぎて何も読めない | (1) R 方式（CAM_15 の参照動画）。(2) 種の文を消して犬だけにし、種は #14 と #17 で見せる。(3) 犬が奥で立ち止まって小屋を見ている画にし、歩きをなくす。(4) 暗すぎるときは、空の金色を強めて逆光のシルエットにする |
| 5 | #17 | 種が跳ねる・消える・くぼみの外に止まる。おみやげ3つの形が変わる | (1) 種の動きを「降りて止まる」だけに保ち、ヘルメットの動きの文を消す。(2) 1枚目で種をくぼみのすぐ上（距離を短く）に置き直す。(3) 最後の手段: 種がくぼみに収まった静止画を作り、光だけ明滅させる |
| 6 | #11・#12 | ヘルメット越しの顔がゆがむ、映り込みが増える、目が増える | (1) 映り込みを「1つだけ」と書き直し、光を弱める。(2) 顔の角度を横顔寄りにする。(3) #12 は犬の頭の動きの文を消し、種の動きだけにする |
| 7 | #7・#10・#14 | 脚の動きが崩れる、すべるように進む、向きが変わる | (1) R 方式（犬の箱の道筋の参照動画）。(2) #10 はカメラを固定にして、犬が奥へ小さくなっていく画にする。(3) #14 は犬をもっと小さく、もっとシルエットにする |
| 8 | 小屋の外の画（#1・#2・#4・#15・#16・#19） | 窓が増える、戸が閉まる・全開になる、看板・番号・室外機・配管が付く、コンテナや工事現場の事務所のような姿になる、大きさが変わる（巨大植物との比が崩れる） | 全プロンプトに「Only one window. The door stays half open.」と `[HOUSE]` の付けないもの。QA で #2 と並べて小屋のシルエットを確認する。編集のもと（#2 → #16、#1 → #19）を使い、描き直しの量を減らす。プレハブらしさが強すぎて事務所っぽくなるときは、壁の苔と古び方を少し強める |
| 9 | #3 | ヘルメットの形が変わる・顔が出てくる・おみやげが動く。窓が2つに見える（ガラス2枚の合わせ目を、窓2つと取り違える） | ヘルメットの動きを「ほんの少し入る」にし、映り込みだけで見せる。崩れたら、ヘルメットなしで棚だけの固定の画にし、おみやげの光だけ明滅させる。窓は `one aluminum sliding window with two glass panes` と書いて、1つの窓だと伝える |
| 10 | #2・#16 | 巨大植物が「普通の木」の大きさに見える（小屋との比が出ない） | 1枚目で、茎の太さが小屋の幅の5倍以上あり、茎が画面の上端で切れていることを確かめる。霧の層を小屋の奥に1枚足して、距離を出す |

- 作り直しの余裕は、台本の見積り（#4・#5・#13・#15・#17 の5本は2回目が要る前提）に、#11 を足して6本で見ておくとよい。

---

## 8. 36秒の短縮版

台本の並びを使い、各ショットの使う秒数を決めた（追加の生成なし）。帰り道は、窓の灯った小屋が見える #15 を使う。

| 順 | # | 使う秒数 | 中身 |
|---|---|---|---|
| 1 | #1 | 3.0 | フック（小屋の踏み台） |
| 2 | #2 | 3.0 | 遠くからの全景 |
| 3 | #3 | 3.5 | 空いた場所（問い） |
| 4 | #4 | 3.5 | 小屋を出て、飛び石の前まで |
| 5 | #7 | 3.5 | 根の橋の谷を奥へ |
| 6 | #11 | 3.5 | 光る種を見つける |
| 7 | #13 | 5.0 | 山（のぼる種） |
| 8 | #15 | 3.5 | 小川に沿って小屋へ帰る |
| 9 | #17 | 4.0 | 空いた場所が埋まる（答え） |
| 10 | #19 | 3.5 | ループの画 |
| | | **36.0** | |

- 色の流れ: 夜明けの青（#1〜#4）→ 昼の青緑（#7）→ 遺跡の琥珀（#11・#13）→ 日没直後の金と青（#15）→ 室内の暖色と夕暮れの青（#17・#19）。長尺と同じ順が保たれる。
- つなぎの注意: #4（飛び石の前）→ #7（谷）は小川沿いの道を飛ばすが、#7 の根の下にも小川が流れているので、同じ流れをたどったと読める。#13 → #15 は帰り道の谷（#14）を飛ばすが、#15 で種が犬のそばにいるので、持ち帰ったと分かる。
- ループの仕組み（#19 → #1）は、長尺と同じ。
