# 03-storyboard: おみやげの棚（19ショット・約64秒・Reels 9:16）

- 作成日: 2026-11-29
- **改訂: 2026-11-29 カメラワークを再設計: 正面のショットを8つに、動きの途中で切る、C/D の後ろ追いをやめる、合計約64秒**（ユーザー承認済み。すぐ下の「6ショットで追加」の案を置き換える）
  - 正面・3/4 正面（★）: #1・#4・#6・#8・#9・#12・#13・#14・#19。#19 は #1 と同じ画（ループ）なので、構図としては8つ。
  - **動きの途中で切る（cut on motion）**: カメラも犬も、最後のコマまで一定の速さで動き続け、減速や間を置かずに切る（0-4）。秒数を詰め、2〜5秒（平均 約3.4秒）にした。合計 76秒 → 約64秒。
  - C（森と谷）・D（遺跡）の「真後ろから追う、犬は画面の中央」をやめ、正面から後ろへ下がる（リーディング）、横からの移動（トラック）、内側からの切り返しにした。
  - カメラ名: CAM_01_19、CAM_02、CAM_16、CAM_03、CAM_17、CAM_18、CAM_04、CAM_05、CAM_15、CAM_06、CAM_07、CAM_14、CAM_09、CAM_10、CAM_13（CAM_07_14 は CAM_07 と CAM_14 に分けた）。Blender はこの表に合わせて作り直す（4-1）。
  - 方式の変更: 正面から歩く #4・#6・#14 は R（参照動画が必須）。
  - 共通の文に `[CONST]`（一定の速さ）と、最後まで歩き続ける `[WALK]` を足した（1-8）。
- 改訂: 2026-11-29 カメラワークを6ショットで追加（#2 クレーンアップ、#4 パン、#9 プッシュイン、#11 POV、#13 アーク、#17 ラックフォーカス）（ユーザー承認済み。上の再設計で置き換えた。#2 のクレーン、#11 の POV、#13 のアーク、#17 のピント送り、#18 の流れは引き継いだ）
- 改訂: 2026-11-29 家を地上のプレハブ小屋に変更（ユーザー承認済み。前の版は git に残っている）
  - 家: 茎の上のドームの家 → **苔の生えた平らな開けた場所に建つ、普通のプレハブ小屋**（幅2.4m・奥行き4.5m・高さ2.6m、後ろへゆるく傾いた平らな屋根、正面の左にアルミ枠の引き違い窓が1つだけ、右にいつも半分開いた引き戸、入口に小さな踏み台）。
  - 周り: 小屋の正面の前を横切る幅約2.5mの浅い小川（飛び石・丸い石）、苔、低い草、地面近くの霧。
  - 背景: 小屋を囲んで高さ数百mの半透明の巨大植物が空までそびえる。小川の上流のはるか奥に、霧にかすむ石の遺跡。空の右上に青い星。
  - 取り除いたもの: 昇降機・円盤・レール・茎の上の家・デッキ・腰壁・ドーム・丸窓。
  - Blender のシーン分けを A=小屋の外と小川、B=室内、C=森と谷、D=遺跡 にした。作品リポジトリの既存のシーンA（`shots/layout_scene_a.md`、`blender/scene_a_exterior.py`、ドライブの `renders/layout/scene_a/`）は**古い設定（茎の上の家）なので、作り直しが要る**。
- 前段: `01-research.md`、`02-script.md`（どちらも全文を読んだ）。`docs/RETRO-01video-elevetor.md` と `prompt-recipes` スキルの方針に従う。
- 画面: 9:16（1080×1920）、音はオフで生成（音は編集で付ける）。
- この文書では画像・動画を生成しない。コストの見積りと生成の承認は visual-generator の担当。
- 位置の書き方: 画面の左上を (x 0%, y 0%)、右下を (x 100%, y 100%) とする。「大きさ」は、特に書かなければ画面の高さに対する割合。
- レンズは、フルサイズ換算の焦点距離の目安。
- `prompt-recipes` のカメラ用語表にない言葉（crane up / crane down、arc shot、rack focus、POV、leading shot、truck）は、表の言葉（push in、pull back、orbit、tracking shot など）と、動きを説明する文を一緒に書いた。

---

## 0. 作り方の前提（台本から変えた点・決めた点）

### 0-1. 2つの方式
`prompt-recipes` と振り返り（RETRO）の方針どおり、動き・空間の変化は文章でなく参照動画で渡すのが基本。ただし、使うモデル（MAGI-2 など）では「最初のフレーム」と「参照動画」を同時に使えない場合がある（**モデルごとの制約は生成前に `models_explore` の `get` で要確認**）。そこで、ショットごとに方式を決めた。

| 方式 | 中身 | 使うショット |
|---|---|---|
| **F（1枚目方式）** | 1枚目の画像（Blender の構図から作る）＋短い動きの文章 | カメラの動きが1つで、犬が歩かないか、横から小さく歩くショット。#1・#2・#3・#7・#8・#9・#10・#11・#12・#15・#16・#17・#18・#19。#2・#7・#10・#15 は崩れたら R |
| **R（参照動画方式）** | Blender の色分けの参照動画＋参照画像（キャラクターシート、そのショットの静止画）＋色と実物の対応表 | 正面から歩く、カメラと犬が一緒に動く、カメラが被写体の周りを回る、多数の物が動く、のどれか。#4・#5・#6・#13・#14（どれも参照動画が必須） |

- R のショットでも、そのショットの静止画は作る。最初のフレームとしてではなく、「場所・光・色の参照画像」として渡す。
- #2 は、1枚目が #16 と同じ画でなければならないので F にした（最初のフレームを使い、上昇は言葉で伝える）。

### 0-2. 台本から調整した点
1. **#17 の時間帯**: 台本どおり「深い夕暮れの青」。#16・#18・#19 と同じで、真っ暗な夜にしない。
2. **#2/#16 の小屋の大きさ**: #2 の始まり（= #16）で、小屋を画面の幅の約14%にした。これより小さいとスマホで窓の灯りが読めない。巨大植物は画面の上端で切って、全体を入れない。
3. **#4 の始まり**: 「戸をくぐる」「踏み台を降りる」は崩れやすいので映さない。犬は、踏み台のすぐ前の苔の上から、カメラの方へ歩いてくる。真後ろに戸のすきまの暖色があるので「出てきたところ」と読める。
4. **#5 の岸**: 犬は小屋の側の岸を歩き、カメラは向こう岸から撮る（手前に草・石・水を入れるため）。犬は水を渡らない。
5. **#1 と #19 の頭の向き**: #1 は「右の森（小川の上流）を水平に見ている → 空へ上げる」。#19 は「空を見上げている → 右の森へ水平に向ける」。#19 の終わりと #1 の始まりが同じ姿勢になる。
6. **#1 と #19 の前進は1本の動き**: 同じカメラ（CAM_01_19）の同じ線の上を、同じ速さで寄る。#19 は #1 より少し遠くから始まり、#1 の始まりの位置で終わる。ループで切っても、前進が途切れずに続く。
7. **室内の腰かけ台**: 窓の下に低い腰かけ台を置き、犬はそこに座る（#3・#17・#18 で犬の頭が棚と窓の高さに来る）。
8. **#7 と #14 は別のカメラ**: 同じ根の橋の谷を、#7 は横から（行き）、#14 は正面から（帰り）撮る。夕日は奥のアーチの向こうにあるので、#14 は自然に逆光になる。
9. **#2 と #16 の対比**: #2（行き）はカメラが昇り、昇っている途中で切る。#16（帰り）は #2 の始まりと同じ画で止まったまま。
10. **前のショットの最後のコマ**: RETRO の方針（つなぎは同じ参照の共有で保ち、ハードカットにする）に従い、連鎖生成は使わない。コマは「次のショットの1枚目を作るときの参照」または「編集のもと」として使う（4-2）。

### 0-3. 歩きの見せ方（歩くショット: #4・#5・#6・#7・#10・#14・#15）
AI動画では、犬の脚の動き（何本の脚がどう出るか）が最も崩れやすい。正面から歩くショットが3つ（#4・#6・#14）に増えたので、決まりを強める。

| 決まり | 中身 | 当てはめ |
|---|---|---|
| 小さく映す | 歩く犬は、画面の高さの**15%以下**。脚の1本1本が読めない大きさにする | #4 13%、#5 13%、#6 13%、#7 約4%、#10 約10%、#14 13%、#15 約5% |
| 正面から歩かせるのは3つだけ | #4・#6・#14。条件: (1) R 方式（Blender の参照動画が必須）。(2) カメラは犬と同じ速さで後ろへ下がり、犬の大きさを変えない。(3) 足先を苔・低い草・シダで隠すか、逆光でシルエットにする | #4 は苔と低い草、#6 は低いシダと苔（カメラが低いので特に）、#14 は金色の逆光 |
| 横から | 横から撮るときは遠めで、手前に草・石・根・柱を入れて足先を隠す | #5・#7・#10 |
| 歩き続ける | 止まらない・向きを変えない。最後のコマまで同じ速さで歩き、歩いている途中で切る（0-4） | 全歩きショット |
| 速さを一定に | 「ゆっくり、一定の速さで」と書く。速さは約0.5m/秒（3秒で約1.5m） | 全歩きショット |
| 寄りでは歩かせない | 顔の寄り（#8・#12）、POV の #11、座った #1・#9・#13・#19 では、座る・頭を動かすだけ | — |

- 動画のプロンプトでは、歩きを `walks slowly at a steady, even pace` と書く。`trot`、`run`、`hop`、`bounce` は書かない。
- 崩れたときの順番: (1) 参照動画の速さを下げる → (2) 犬をさらに小さく、さらに暗く → (3) 正面をやめ、3/4 か横からの画にする（7章）→ (4) 歩きを省き、「立って見ている画」にする。
- 安全の見え方: 小川は浅く穏やかに。犬が水際ぎりぎりを歩く・水に入る・足を滑らせそうに見える画は作らない。

### 0-4. 動きの途中で切る（cut on motion）
前の版では、カメラの動きが終わりで減速し、止まってからカットしていた。これをやめる。

- **カメラも犬も、最後のコマまで一定の速さで動き続ける。** 動き出しの加速・終わりの減速・止まって間を置く、を作らない。
- **プロンプト**: 動くショットのカメラの文に、`[CONST]`（Constant speed, no ease-in or ease-out; the camera move continues through the last frame.）を必ず入れる。歩くショットは `[WALK]`（最後まで歩き続ける）を入れる。
- **Blender**: カメラと犬の箱のキーフレームの補間を「リニア」にする（初期設定のベジェのままだと、始まりと終わりで減速する）。アニメーションは、使う秒数の前後に約0.5秒ずつ長く作る（使う区間の頭から、すでに動いているように）。
- **生成と編集**: 生成は使う秒数より長くする（最短の長さはモデルごとに要確認。MAGI-2 は4秒から）。生成した動画の始まりの約0.3〜0.5秒（動き出し）と、終わりの減速した部分は使わず、動きの途中から使う秒数を取り出す。
  - F 方式の1枚目は、取り出した区間の最初のコマとは少しずれる。#16 のもとは #2 の1枚目（画像）なので、切り方の影響を受けない。
- **固定のショット（#3・#8・#12・#16）も**、中の動き（ヘルメット・光の粒・種・霧）は最後まで続け、動いている途中で切る。
- 固定のショットに揺れの言葉は書かない。POV（#11）にも揺れや弾みの言葉は書かない。

---

## 1. 固定する要素のシート

**最初に作る参照画像**（各ショットの1枚目の前に作り、すべてのショットで同じものを渡す）
- **参照1: 犬のキャラクターシート** 1枚。正面・3/4 正面・横（右向き）・3/4後ろ・後ろ姿・座った姿の6つを、同じ光（白っぽい均一な光）で並べる。ヘルメットは付けたまま。**正面と 3/4 正面の顔が、以後の★のショットの基準になるので、ここで気に入るまで直す。**
- **参照2: 小屋の参照** 1式（正面・斜め前（正面と左の側面）・真横の3面）。夜明けの青の光で、窓の灯りあり、戸は半分開いた状態。周りの苔と踏み台も入れる。
- **参照3: 小物シート** 1枚。種、おみやげ3つ、棚板（くぼみ4つ）、引き違い窓（室内側）。
- 作ったらすぐにドライブの `assets/` に保存し、ファイル名とリンクを作品リポジトリの記録（`shots/` と `04-assets.md`）に残す。

### 1-1. 柴犬（主人公）
| 項目 | 決まり |
|---|---|
| 犬種・体格 | 小柄な成犬の柴犬。引き締まった体、短い脚ではない普通の比率。座ったときの頭の高さ ≒ 40cm（全体の大きさの基準「1」）。立った高さ ≒ 45cm |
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
| 向き（外からの画） | カメラは小屋の正面の側（+X 側）か南側（-Y 側）に置く。これで、**窓は必ず戸の左**に見える。小川の上流（森の奥）は画面の右か奥 |
| 室内 | 狭く飾り気がない。明るい合板の壁と床。天井から裸電球が1つ下がり、暖色に灯る。窓の下に棚板（奥行き0.2m、上面は床から0.6m＝窓の下の縁の高さ）。棚板に浅い丸いくぼみが4つ。左から「淡く光る青緑の葉のかけら」「透明な石」「真珠色の小さな巻き貝のような殻」「空き（右端）」。棚の手前に低い腰かけ台（高さ0.35m）。犬はここに座る（頭は床から約0.75m、棚より少し上） |

### 1-3. 小川と開けた場所
| 項目 | 決まり |
|---|---|
| 開けた場所 | 苔の生えた平らな地面（半径 約40m）。低い草（高さ5〜15cm）がまばらに。地面近く（高さ0〜1m）に薄い霧。奥ほど霧が濃い |
| 小川 | 幅 約2.5m、深さ20〜40cmの浅い流れ。澄んだ水、底になめらかな丸い石。流れはゆっくり、水しぶきなし。小屋の正面の前、約3.5m（正面の壁から小川の中心まで）を横切る。上流は森の奥へ、遺跡の方へ続く。下流は小屋の先で、ゆるく曲がる |
| 飛び石 | 戸の正面の先に、平たい丸い飛び石が4〜5個、小川を渡るように並ぶ（直径0.4〜0.6m、間隔0.5m）。犬は渡らない（渡る動作を映さない） |
| 岸 | 苔と低い草、丸い石。岸は低く、なだらか（落ちそうに見えない）。#5 のカメラ側の岸には、背の高い草の株（高さ 30〜60cm）と丸い石を置く（手前を流れる前景） |
| 生き物 | いない（犬だけ） |

### 1-4. 背景（巨大植物・遠くの遺跡）
| 項目 | 決まり |
|---|---|
| 巨大植物 | 半透明の青緑の茎と葉。開けた場所を囲んで、120〜400m離れたところから、高さ**数百m**（250〜500m）までそびえる。茎の太さ10〜30m。巨大な葉（長さ50〜100m）は高いところで空を半分おおう。葉脈は淡く見える程度。花・実・目のような模様はない。上へ行くほど霞んで薄くなる |
| 大きさの見せ方 | 小屋（高さ2.6m）がものさし。外からの画では、巨大植物は必ず画面の上端で切れる（全体を入れない） |
| 遠くの遺跡 | 小川の上流のはるか奥（約800m）に、霧にかすむ石のアーチと塔の影。高さ30〜60m。灰色〜黄土色の無地の石。#2・#16 でだけ、薄く見せる |
| 森の底・遺跡（近く） | 1-7 を参照 |

### 1-5. 青い星
- 小さな淡い青の円盤に、ごく薄い光のにじみ。大きさは画面の幅の約4%（窓越しの画では窓の幅の約8%）。
- 入れるときは**常に空の右上**（外からの画では x 75〜85%、y 8〜16%。巨大植物の間の空のすきまに置く。窓越しの画では窓の中の右上）。
- 入れるショット: #1・#2・#16・#19（外の空）、#3・#17・#18（窓越し）。#4・#5・#15 は空が少ないか向きが合わないので、入れなくてよい（入れるなら右上）。#17 は始まりは丸い青いぼけ、ピント送りの後にくっきりする。
- 輪・模様・月などは足さない。星はこの1つだけ目立たせる。

### 1-6. 種（今日のおみやげ）
- 人の手のひらほどの大きさ（直径は犬の頭の高さの約5分の1）。なめらかな丸い形。
- 中から淡い金色にやわらかく光り、ゆっくり明滅する（速く点滅しない）。表面に模様・文字に見える線はない。
- 浮くときは「ゆっくり漂う」。浮いてからは、**犬自身の左側**、ヘルメットの高さに付いてくる。画面では、犬が正面を向くショット（#12・#14・#15）では画面の右、犬の左側面が見えるショット（#13）では画面の手前（左寄り）に見える。

### 1-7. 異星の世界（森の底と遺跡）
- 森の底: 巨大植物の根もと。やわらかい苔、低いシダ、霧、漂う光の粒（綿毛のよう）。小川が根の間を細く流れる。
- 遺跡: 苔むした灰色〜黄土色の石。風化したなめらかな形。**彫刻・記号・文字に見える模様はなし**（単純な溝だけ）。中は琥珀色の光。入口のアーチの下の石の間から、小川の源の細い流れが出る。通路の横に、細い柱の回廊（#10 の前景）。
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
- `[CONST]`（カメラが動くショットの動画用。必ず入れる）= Constant speed, no ease-in or ease-out; the camera move continues through the last frame.
- `[KEEP]`（動画用。カメラが固定のショット）= The dog, suit, helmet and surroundings stay exactly as in the first frame.
- `[KEEP_DOG]`（動画用。カメラが動いて、新しい景色が画面に入るショット）= The dog, suit and helmet stay exactly as in the first frame.
  - カメラが動くショットに「周りも最初のフレームのまま」と書くと、カメラが固まりやすい（`prompt-recipes` の失敗パターン）。周りを固定する言葉は入れない。
- `[WALK]`（歩くショットの動画用）= The dog walks slowly at a steady, even pace and keeps walking through the last frame; no running, no hopping, no stopping, no turning.
- `[REFS]`（画像用）= Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = cabin reference (shape, materials, window and door only). Image 3 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else in the references.
  - 小屋が映らないショットでは Image 2 を外し、番号を詰める。小物が映るショットは小物シートを足す。
- 記録映像に見せかけないため、手持ちの揺れ・タイムコード・録画マーク・監視カメラ風・ニュース風の言葉は書かない。
- 小屋が映るショットには、最後に `Only one window. The door stays half open.` を足す。

---

## 2. 全体の色と光の流れ

| 区間 | ショット | 時間帯 | 基調色（目安） | アクセント | 光の向き | コントラスト |
|---|---|---|---|---|---|---|
| 夜明けの青 | #1〜#4 | 日の出前の薄明 | 空 #1F3550 → 地平 #A9BCD0（淡い青ラベンダー） | 窓の暖色 #FFB766（電球色）、戸のすきまの暖色、小川に映る空の淡い光 | 空の光が右から（冷たい）、窓と戸の光が小屋の側から（暖かい） | 低め。暗部は青に沈む。巨大植物は青いシルエット |
| 朝の移り変わり | #5 | 日の出のころ | 淡い青 → 淡い青緑 #6FA8A0 | 水面の白い光、霧の白 #E6ECEA | 右上（森の奥）から、やわらかい朝の光 | 低め〜中 |
| 昼の青緑 | #6〜#8 | 森の底の昼 | 青緑 #2F6F6A、葉 #7FC4B0 | 白い光の筋 #F2F5EC、光の粒 | 左上から斜めに差す（#6 は犬の後ろから。逆光） | 中。霧で奥を薄く |
| 遺跡の琥珀 | #9〜#13 | 遺跡の中 | 琥珀 #C98A3A、暗部 #3A2A1C | 苔 #5E6B3A、種の金 #F4D27A、#13 の光の柱は淡い金白 | #9 は中から犬の顔へ（琥珀）、外の青緑が後ろから縁取る。#10 は奥から。#11・#12 は種の光が下から。#13 は真上の穴から | 高め。暗部を深く |
| 夕方の金 | #14 | 日没前 | 金 #E8B04A、影 #7A4E2A | 逆光で透ける葉、金色に光る小川 | 犬の後ろ（アーチの向こう）の低い太陽 | 高い。犬はほぼシルエット |
| 日没直後 | #15 | 日没の直後 | 空の低いところに金 #E8B04A の名残、上と地上は青 #283C63 | 窓の暖色、戸のすきま、種の金 | 空の光が奥から、窓の光が左から | 中。地上は暗く、脚は見えにくい |
| 夕暮れの青 | #16〜#19 | 日没後の薄明 | 空 #283C63 → 地平にごく薄いばら色 | 窓の暖色、4つの光 | 空の光が右から、戸の光が犬の後ろから（#1 と同じ） | 低め。#1 と同じ |

- **ループの色**: #19 と #1 は、同じ色の配分にそろえる（青い空と暖色の戸・窓）。違いは地平のごく薄い色味だけで、編集の色合わせで #19 の最後と #1 の最初をそろえる。
- 室内（#3・#17・#18）は暖色（裸電球）の中に、窓の外の青が入る。#3 は窓の外が夜明けの青、#17・#18 は夕暮れの青。
- 昼の間（#5 の終わり〜#14）、小屋の窓は映らない。窓が光るのは、夜明けと夕暮れの画だけ。

---

## 3. ショットの一覧

★ = 犬の正面・3/4 正面（顔が見える）。

| # | 秒数 | 時間 | 場所 | サイズ・アングル | レンズ | カメラの動き | 犬の向き | 犬の大きさ | 方式 | Blender |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 3 | 0:00–0:03 | 小屋の踏み台 | medium shot, low angle | 35mm | slow push in（顔へ） | ★ 3/4 正面 | 25→30% | F | A: CAM_01_19 |
| 2 | 3 | 0:03–0:06 | 遠くからの全景 | extreme wide shot, low angle | 28mm | crane up（1.2 → 約12m、昇る途中で切る） | 見えない | — | F（崩れたら R） | A: CAM_02 |
| 3 | 4 | 0:06–0:10 | 室内の棚 | close-up, slight high angle | 50mm | static | ヘルメットの端 | — | F | B: CAM_03 |
| 4 | 3 | 0:10–0:13 | 戸の前〜苔 | wide shot, low angle | 28mm | leading shot（犬の前を後ろへ下がる） | ★ 正面 | 13% | R | A: CAM_04 |
| 5 | 3 | 0:13–0:16 | 小川沿い | wide shot, low angle（向こう岸から） | 50mm | tracking shot（横、右へ。手前の草と石が流れる） | 横・右向き | 13% | R | A: CAM_05 |
| 6 | 3 | 0:16–0:19 | 森の底 | full shot, very low angle | 24mm | leading shot（ごく低く、後ろへ下がる） | ★ 正面 | 13% | R | C: CAM_06 |
| 7 | 4 | 0:19–0:23 | 根の橋の谷 | extreme wide shot, side view | 24mm | truck right（横移動。手前の根が流れる） | 横・右向き、左の3分の1 | 約4% | F（崩れたら R） | C: CAM_07 |
| 8 | 2 | 0:23–0:25 | 木漏れ日 | close-up（顔） | 85mm | static | ★ 3/4 正面 | 顔 40% | F | なし |
| 9 | 3 | 0:25–0:28 | 遺跡の入口（内側から） | medium full shot, eye-level（切り返し） | 50mm | slow push in | ★ 正面 | 19→23% | F | D: CAM_09 |
| 10 | 3 | 0:28–0:31 | 遺跡の通路（横から） | wide shot, side view | 35mm | truck right（手前を柱が次々に横切る） | 横・右向き、右の3分の1 | 約10% | F（崩れたら R） | D: CAM_10 |
| 11 | 3 | 0:31–0:34 | 遺跡の奥の床 | close-up, POV（見下ろす） | 35mm | POV + slow push in（種へ） | 映らない | — | F | なし |
| 12 | 4 | 0:34–0:38 | 同じ床 | medium close-up, eye-level, frontal | 50mm | static | ★ 正面 | 45% | F | なし |
| 13 | 5 | 0:38–0:43 | 大広間 | wide shot, low angle | 24mm | arc shot（3/4 正面 → 横、約45度。見上げを約5度増す） | ★ 3/4 正面 → 左の横 | 12% | R（必須） | D: CAM_13 |
| 14 | 3 | 0:43–0:46 | 根の橋の谷（夕方） | wide shot, low angle | 28mm | leading shot（後ろへ下がる） | ★ 正面 | 13% | R | C: CAM_14 |
| 15 | 3 | 0:46–0:49 | 小川沿いに小屋へ（日没直後） | wide shot, slight high → eye-level | 35mm | pull back + slight crane down（窓が入って終わる） | 手前へ（遠い） | 約5% | F（崩れたら R） | A: CAM_15 |
| 16 | 3 | 0:49–0:52 | 遠くからの全景（夕暮れ） | extreme wide shot, low angle | 28mm | static（#2 の始まりと同じ画） | 見えない | — | F | A: CAM_16 |
| 17 | 4 | 0:52–0:56 | 室内の棚（夕暮れ） | close-up, slight high angle | 50mm | rack focus（棚の種 → 窓の外の青い星） | ヘルメットの端 | — | F | B: CAM_17 |
| 18 | 4 | 0:56–1:00 | 室内・肩越し | medium shot, eye-level | 35mm | slow push in（窓へ） | 後ろ姿 | 手前 45% | F | B: CAM_18 |
| 19 | 4 | 1:00–1:04 | 小屋の踏み台（夕暮れ） | medium shot, low angle | 35mm | slow push in（顔へ。#1 の始まりで終わる） | ★ 3/4 正面 | 22→25% | F | A: CAM_01_19 |
| | **64** | | | | | | | | | |

**画面の向きの決まり（つなぎの軸）**
- 外の小屋の画は、カメラを小屋の正面の側（+X）か南側（-Y）に置く。窓は必ず戸の左。
- **横から撮るショット（#5・#7・#10）は、行きの犬が画面の右へ進む**。カメラも右へ動く。
- **正面のショット（#4・#6・#14）は、犬がカメラの方へ来る**。行きと帰りの区別は、光（朝・昼 / 夕方）と種（帰りは犬の左に浮く）で付ける。
- 帰りの #15 は、犬が奥から手前へ（小屋の方へ）来る。
- 種は、浮いてからは犬自身の左側に付いてくる（1-6）。
- #13 のアークは、上から見て反時計回り（犬の 3/4 正面から、犬の左の横へ）。残る種が犬の左にあるので、回るほど種がよく見える。

### 3-1. カメラの動きの流れ（リズムの確認）

種類: 前進（push in）、後退（leading・pull back）、横（tracking・truck）、上下（crane）、回る（arc）、ピント、固定。

| # | 秒 | カメラの動き | 動／止 | 種類 | 犬の向き |
|---|---|---|---|---|---|
| 1 | 3 | slow push in | 動 | 前進 | ★ |
| 2 | 3 | crane up | 動 | 上下 | — |
| 3 | 4 | static | **止** | 固定 | — |
| 4 | 3 | leading shot | 動 | 後退 | ★ |
| 5 | 3 | tracking（右へ） | 動 | 横 | 横 |
| 6 | 3 | leading shot（低い） | 動 | 後退 | ★ |
| 7 | 4 | truck right | 動 | 横 | 横 |
| 8 | 2 | static | **止** | 固定 | ★ |
| 9 | 3 | slow push in | 動 | 前進 | ★ |
| 10 | 3 | truck right | 動 | 横 | 横 |
| 11 | 3 | POV + push in | 動 | 前進 | POV |
| 12 | 4 | static | **止** | 固定 | ★ |
| 13 | 5 | arc shot | 動（いちばん大きい） | 回る | ★→横 |
| 14 | 3 | leading shot | 動 | 後退 | ★ |
| 15 | 3 | pull back + crane down | 動 | 後退＋上下 | 遠い |
| 16 | 3 | static | **止** | 固定 | — |
| 17 | 4 | rack focus | 動（ピントだけ） | ピント | — |
| 18 | 4 | slow push in | 動 | 前進 | 後ろ |
| 19 | 4 | slow push in | 動 | 前進 | ★ |
| → 1 | | slow push in（#19 から続く） | 動 | 前進 | ★ |

**所見**
- 動く14・止まる4（#3・#8・#12・#16）・ピント1（#17）。止まるショットはほぼ等間隔（3〜4ショットごと）に入り、どれも短い（2〜4秒）ので、休みが間延びしない。
- #4〜#7 は「後退 → 横 → 後退 → 横」、#9〜#11 は「前進 → 横 → 前進」と、種類が1つおきに入れ替わる。同じ種類が隣り合わないので、動きは多いが単調にならない。正面（★）と横も交互になる。
- 同じ種類が隣り合うのは2か所: (1) #14 → #15 の「後退」。#15 は下がりながら降りて、犬は遠く、小屋の窓が入るので、見え方は違う。気になれば #15 の降りる量を増やす。(2) #18 → #19 →（ループ）#1 の「前進」。#19 → #1 は1本の前進を意図して続けているので、実質は「#18 の前進」と「#19〜#1 の前進」の2つ。
- 動きが続く最長の区間は #17〜#2（ループをまたいで5ショット、約18秒）。ただし #17 はカメラが動かず、#18・#19・#1 はゆっくりした前進なので、強い動きは #2 のクレーンだけ。ここで #3 の static が入る。
- 山の直前の #12 が static なので、#13 のアーク（いちばん大きな動き）が際立つ。
- ★ は前半〜中盤に多く、#15〜#18（約14秒）は正面がない。帰ってきて落ち着く区間として意図どおり。#19 の ★ でループの #1 へ戻る。
- 1ショットの長さは2〜5秒、平均 約3.4秒。動きの途中で切るので、前の版より切り替えが速く見える。

---

## 4. 参照の計画

### 4-1. Blender で組むショット
`blender-composition-builder` スキルで、色分けの構図を作ることを提案する（Blender の作業はユーザーの判断で始める。この表に合わせて作り直す）。4つのシーンに、15台のカメラを置く。**キーフレームの補間はすべてリニア**にし、アニメーションは使う秒数の前後に約0.5秒ずつ長く作る（0-4）。

| シーン | 中身 | カメラ | 優先度 |
|---|---|---|---|
| A: 小屋の外と小川 | 小屋（箱、片流れ屋根、窓1つ、半分開いた戸、踏み台）、苔の開けた場所、小川（上流へ約80m）、飛び石、岸の丸い石、低い草の帯、#5 用の手前の背の高い草の株、地面近くの霧の層、周りの巨大植物（茎と高い葉）、遠くの遺跡の影、青い星（カメラごとに右上へ置く） | CAM_01_19、CAM_02、CAM_16、CAM_04、CAM_05、CAM_15 | 必須 |
| B: 室内 | 引き違い窓、棚板、くぼみ4つ、おみやげ3つ、腰かけ台、裸電球、窓の外の景色の板（空と星と巨大植物の影）、ヘルメットの代わりの透明な球 | CAM_03、CAM_17、CAM_18 | 必須（#18 は推奨） |
| C: 森と谷 | 巨大な葉と茎の根もと、苔の床、低いシダ、根の間の小川、根の橋（主の根と、手前と奥の根）、遠くのアーチ、夕日の位置（アーチの向こう） | CAM_06、CAM_07、CAM_14 | 必須（#6・#14 は参照動画が必須） |
| D: 遺跡 | 入口のアーチと段と細い流れ、通路の柱の列（太さ1m・高さ6・間隔3）、通路の横の細い柱の回廊（太さ0.4m・間隔1.2m）、大広間、天井の穴、光の柱、種の粒子 | CAM_09、CAM_10、CAM_13 | 必須（#13 は参照動画が必須） |

**シーンAの配置（Blender の単位 1 = 1m、+Z が上）**
- 小屋: 正面が +X を向く。中心は原点。床の高さ 0.3。正面の壁は x = +2.25、幅は y = -1.2〜+1.2。
  - 窓: 正面の壁の南寄り（y = -0.9〜+0.2）、下の縁 z 0.9、上の縁 z 1.8。
  - 戸: 正面の壁の北寄り（y = +0.3〜+1.15）、開いたすきまは北側の 0.45。
  - 踏み台: 戸の前（x 2.25〜2.6、y +0.45〜+1.05、高さ 0.15）。
- 小川: 中心線は x = +5.75、南北（y 方向）に流れる。幅 2.5（x 4.5〜7.0）。上流は +Y（北）へ、約40m先から森へ入る。下流は小屋の南で、ゆるく南東（CAM_02・CAM_16 の方）へ曲がる。飛び石は y = +0.75 の線上、x 4.5〜7.0 に5個。
- 開けた場所: 半径 約40m。その外の 120〜400m に巨大植物（茎 10〜15本、高さ 250〜500）。遠くの遺跡は +Y 方向、約800m。
- カメラは全部、小屋の正面の側（+X）か南側（-Y）に置く。

**カメラの表**（犬の箱の速さは、歩くショットはすべて約0.5m/秒）

| カメラ | シーン | 位置の目安 | 向き | レンズ | 動き（リニア、一定の速さ） |
|---|---|---|---|---|---|
| CAM_01_19 | A | 踏み台に座る犬の北東（x 約+4.0、y 約+2.3）、高さ 0.3。犬の顔までの距離は下の動きのとおり | 南西（犬の顔へ）。上へ約10度。犬は 3/4 正面で、画面の右（上流）を向く。犬の後ろに戸のすきま、その左に窓 | 35mm | 犬の顔へ向かう1本の線の上を、0.08m/秒で前進。#19: 距離 2.32 → 2.0m（4秒）。#1: 2.0 → 1.76m（3秒）。#19 の終わり = #1 の始まり |
| CAM_02 | A | 小屋から南東へ約45m（下流で手前へ曲がってきた小川の岸）、始まりの高さ 1.2 | 北西、上へ約18度（上昇の間も変えない） | 28mm | 真上へ 約3.6m/秒。3秒で 1.2 → 約12m。終わりに小屋は画面の下の端にかかる（半分ほど出かけている）。生成が4秒なら同じ速さで約15mまで昇る |
| CAM_16 | A | CAM_02 の1コマ目と同じ | CAM_02 の1コマ目と同じ | 28mm | 固定 |
| CAM_04 | A | 戸の正面、飛び石の線の上（y +0.75）。始まり x 約+5.3（小川の上）、高さ 0.5 | 西（-X、戸へ）、上へ約8度 | 28mm | 後ろ（+X）へ 0.45m/秒、3秒で x 5.3 → 6.65。犬の箱は x 2.7 → 4.05 をカメラの方へ同じ速さで歩く（距離 約2.6mのまま、画面の高さの約13%） |
| CAM_05 | A | 小川の向こう岸（x 約+9.5）、高さ 0.6。手前 0.5〜1.5m に背の高い草の株と丸い石 | 西（-X）。犬は小屋の側の岸（x 約+4.0）を北へ | 50mm | 犬の箱とカメラが一緒に +Y へ 0.5m/秒（3秒で1.5m）。始まりは y +8 あたり（小屋は画面の外）。手前の草と石は大きくぼけて速く左へ流れる |
| CAM_15 | A | 始まり (x 約+3.8, y 約-3.5)、高さ 2.2 | 北から西へ約8度（上流の方）、下へ約5度（動く間も変えない） | 35mm | 後ろ（-Y）へ下がりながら下がる1本の斜めの線: 3秒で (y -3.5, 高さ 2.2) → (y -6.5, 高さ 1.0)。始まりは戸のすきまの暖色が左の端にかかり、終わりに窓が x 約30% に入る（向きは要調整）。犬の箱は y 約+6 → +4.5 を手前へ |
| CAM_03 | B | 棚の右手前、高さ 0.85 | 棚を約10度見下ろす | 50mm | 固定。ピントは棚（f/2 前後） |
| CAM_17 | B | CAM_03 と同じ | CAM_03 と同じ | 50mm | 位置は固定。ピントの距離だけ: 0〜約2.5秒は棚の種（約0.4m）、約2.5〜4秒で窓の外（景色の板）へ一定の速さで送る |
| CAM_18 | B | 腰かけ台の犬のすぐ後ろ（約0.5m）、高さ 0.8 | 窓へ | 35mm | 窓へ 0.075m/秒（4秒で約0.3m） |
| CAM_06 | C | 森の底、犬の正面 約2.3m、高さ 0.15 | 犬へ（犬の後ろに光の筋と巨大な葉）、上へ約15度 | 24mm | 後ろへ 0.45m/秒（3秒で約1.35m）。犬の箱はカメラの方へ同じ速さで歩く（画面の高さの約13%のまま）。カメラと犬の間に低いシダと苔 |
| CAM_07 | C | 谷の横、主の根の橋から約8m、橋と同じ高さ。カメラと橋の間 1.5〜3m に手前の根 | 根の橋に直角（橋は画面を左右に横切る） | 24mm | 橋と平行に右へ 0.5m/秒（4秒で2m）。犬の箱も同じ速さで右へ（画面の左の3分の1のまま）。手前の根は大きくぼけて左へ流れる |
| CAM_14 | C | 主の根の上、犬の正面 約2.6m、高さ 0.6 | 犬へ（犬の後ろにアーチと夕日）、上へ約5度 | 28mm | 後ろへ 0.45m/秒（3秒で約1.35m）。犬の箱と種はカメラの方へ同じ速さで |
| CAM_09 | D | 入口のアーチの内側、犬から約3.0m、高さ 0.4 | 外へ（犬は一番上の段に座り、カメラの方＝遺跡の中を向く。後ろに外の森） | 50mm | 犬の顔へ 0.17m/秒（3秒で約0.5m、3.0 → 2.5m） |
| CAM_10 | D | 通路の横の回廊の外側。細い柱の列から約1.5m、犬から約4.5m、高さ 0.4 | 通路に直角（細い柱ごしに、通路を歩く犬を見る） | 35mm | 右へ 0.5m/秒（3秒で1.5m）。犬の箱も同じ速さで右へ（画面の右の3分の1のまま）。手前の細い柱が1〜2本、画面を横切る |
| CAM_13 | D | 大広間。犬を中心に半径 約2.5m、高さ 0.3。犬は北を向いて座り、光の柱は犬の後ろ（南）約4m | 犬へ。上へ15度 → 約20度 | 24mm | 上から見て反時計回りに約45度、5秒で一定の速さ。始まりは犬の左前（北西、3/4 正面）、終わりは犬の左の真横（西）。種の粒子は、カメラと関係なく、まっすぐ上へ同じ速さでのぼる |

- **CAM_10 の柱の数の注**: 犬の速さ（3秒で1.5m）に合わせると、通路の太い柱（間隔3m）は半本しか横切らない。「次々に横切る」画にするため、カメラの手前に細い柱の回廊（間隔1.2m）を置いた。それでも横切るのは1〜2本。もっと多くしたいときは、間隔を詰める（0.8m なら約2本）。
- **CAM_15 の向きの注**: 「始まりは戸の暖色だけが左の端、終わりに窓が入る」ように、向きと位置を Blender で合わせる（数字は目安）。
- **#2 の上昇量**: 約12mで、小屋は画面の下の端にかかる（ちょうど出ていくところで切る）。小屋までの距離はほとんど変わらないので、小屋そのものはあまり小さくならない（小さく見えるのは、空と巨大植物の割合が増えるため）。

**シーンB の配置**
- 窓（室内側）: 幅1.1 × 高さ0.9、下の縁は床から0.6。棚板の上面は床から0.6、奥行き0.2。くぼみの直径 0.10、中心は窓の中心から -0.36・-0.12・+0.12・+0.36（左から）。種の直径 0.08。
- 腰かけ台: 高さ0.35、窓の壁から0.3離す。犬の座った頭の高さは床から約0.75。
- 窓の外の景色の板は、窓から20m以上離す（#17 のピント送りで、棚と外のぼけ方の差が出るように）。

**大きさ（共通）**
- 犬の箱: 幅0.25 × 長さ0.45 × 高さ0.40（座った頭の高さ）。立った姿は長さ0.55 × 高さ0.45。
- 葉1枚（森の底）長さ 10〜15、根の橋の太さ 3〜6、遺跡のアーチの高さ 8 以上、通路の柱の高さ 6・間隔 3、回廊の細い柱の太さ 0.4・間隔 1.2、大広間の高さ 40 以上、天井の穴の直径 8。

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
| 緑 | 苔と低い草、シダ、手前の背の高い草 |
| 青緑（奥ほど明るい） | 巨大植物、根 |
| 灰 | 遺跡の石、柱、岸の丸い石 |
| 黄（発光する粒） | 光る種（のぼるもの） |
| 赤紫（発光する粒） | 犬のそばに残る種 |
| 白（半透明の柱） | 光の柱 |
| 橙（円） | 夕日（#14） |
| 青（円） | 青い星 |
| ごく明るい灰 | 霧、空 |

**参照動画を書き出すショット**: #4・#5・#6・#13・#14（必須）。#2・#7・#10・#15 は予備（F が崩れたときに使う）。#1・#9・#18・#19 の前進と #17 のピント送りは F の文章で足りる見込み（構図の画だけ書き出す）。

### 4-2. 前のショットのコマを使うショット
連鎖生成（最後のコマをそのまま次の動画の最初のフレームにする）はしない。下の使い方に限る。使うコマは、取り出したらすぐにドライブの `frames/` に入れる。入れていなければ、次のショットを始める前に入れる。

| 使う先 | もとのコマ | 使い方 |
|---|---|---|
| #19 の1枚目 | #1 の**最後のコマ**（空を見上げた 3/4 正面の顔） | 参照画像（顔・姿勢・服の見た目）。構図は CAM_01_19 の #19 の始まりの画（#1 より少し引いた画）で作り、時間を夕暮れにする。頭は見上げたまま |
| #1 の確認 | #19 の**最後のコマ** | ループのつなぎ目の確認。#1 の最初のコマと、画の大きさ（同じ距離）・色・頭の向きを並べて比べる。違えば編集で色と大きさ（わずかな拡大・縮小）を合わせる |
| #16 の1枚目 | #2 の**1枚目**（クレーンの始まりの画） | 編集のもと。時間を夕暮れにする。#2 の動画のコマは使わない |
| #5 の参照 | #4 の動画のコマ（犬の姿・朝の光・苔） | 参照画像 |
| #15 の参照 | #4 の動画の**最初の方のコマ**（小屋の正面・戸・窓） | 参照画像。小屋の見た目をそろえる（光は無視） |
| #17 の1枚目 | #3 の**最後のコマ**（ヘルメットが入り、空いたくぼみを見ている） | 編集のもと。窓の外を夕暮れにして、空いたくぼみの上に種を足す |
| #18 の1枚目 | #17 の**ピント送りの前のコマ**（種がくぼみに収まった直後、棚にピント、4つの光が並ぶ） | 参照画像。#17 の最後のコマは棚がぼけているので使わない |
| #12 の1枚目 | #11 の**最後のコマ** | 参照画像。苔・種・光をそろえる（顔はキャラクターシートで合わせる） |
| #13・#14・#15・#17 | #12 の**最後のコマ**（顔の前に浮いた種） | 参照画像。種の見た目・光の強さをそろえる |
| #14 の参照 | #7 の**1枚目**（根の橋・小川・アーチの見た目） | 参照画像。場所の見た目だけ（向きと光は無視） |
| #15 | #14 の**最後のコマ** | 参照画像。種の位置（犬の左、ヘルメットの高さ） |

---

## 5. ショットごとの絵コンテ

各ショットの「画像」は1枚目の画像のプロンプト（R 方式は参照画像用の静止画）、「動画」は image-to-video（R 方式は参照動画つき）のプロンプト。英語で使い、日本語の訳を添える。すべてのショットで、動きは最後のコマまで続け、動きの途中で切る（0-4）。

---

### #1（0:00–0:03, 3秒）★ フック: 踏み台の犬、夜明け前
- **方式**: F。Blender A の CAM_01_19（#1 の始まりの画）。
- **構図**:
  - 犬: 踏み台に座り、x 55% を中心に y 52〜77%（高さ 25%）。低い位置から見上げる 3/4 正面。顔はドーム越しにはっきり見え、画面の右（上流の森）を水平に見ている。
  - 犬の後ろ: 小屋の正面の壁。戸のすきま（x 58〜70%, y 20〜70%）が暖色に光り、犬の輪郭を後ろから縁取る。窓は戸の左（x 15〜38%, y 30〜48%）に暖色で光る。
  - 上: 平らな屋根の縁が y 14〜17%。その上の空に、巨大植物の茎が画面の上端を越えてそびえる（青いシルエット）。茎の間の x 80%, y 10% に青い星。
  - 前景: y 88〜100% に苔と低い草（少しぼける）。
- **カメラ**: 35mm、高さ 0.3m（犬の頭より低い）、上へ約10度（low angle）。**slow push in**: 犬の顔へ、一定の速さで寄り続ける（3秒で 2.0 → 1.76m、犬は 25% → 約30%）。#19 から続く同じ前進。
- **被写体の動き**: 座ったまま、頭をゆっくり右上の空へ上げていく。切るときも、まだ上げている途中。体と足は動かさない。
- **光と色**: 日の出前の薄明。空の冷たい光が右から顔に、戸のすきまの暖かい光が後ろからヘルメットの縁と真鍮のリングに。
- **つなぎ**: 前は #19（ループ。同じ前進の続き、同じ姿勢）。後ろは #2（全景へ引く。窓は戸の左で同じ）。
- **1枚目で決めるもの**: 犬の顔の角度と大きさ、頭の高さ（水平）、戸・窓・屋根の位置、星の位置、色の配分。
- **動画で動かすもの**: カメラの前進、犬の頭（上げる）、地面の霧。
- **参照**: キャラクターシート（3/4 正面）、小屋の参照、Blender の CAM_01_19 の画。最後のコマを `frames/` に入れる（#19 の参照）。
- **画像**:
  ```
  [REFS] [DOG] It sits on the small concrete step just outside the half-open door of [HOUSE], seen from a low camera in a three-quarter front view, its face clearly visible through the clear dome, gazing level toward the far forest on the right of the frame. Medium shot, 35mm lens, camera below the dog's head, tilted up. Behind the dog, the front wall of the cabin: the warm glowing gap of the half-open door right behind it, and the single glowing window to the left of the door. Above the low flat roof, [GIANTS] rise past the top of the frame as blue silhouettes. [PLANET] Blue hour before dawn: cool sky light from the right on the dog's face, warm light from the door gap rimming the helmet from behind. [STYLE] Only one window. The door stays half open. [NEG]
  ```
  訳: 小屋の半分開いた戸のすぐ外の、小さなコンクリートの踏み台に犬が座る。低いカメラからの 3/4 正面で、顔はドーム越しにはっきり見え、画面の右の遠い森を水平に見ている。中景、35mm、犬の頭より低いカメラから見上げる。犬の後ろに小屋の正面の壁。真後ろに暖かく光る半分開いた戸のすきま、戸の左に1つだけの光る窓。低く平らな屋根の上に、巨大植物が青いシルエットで画面の上端を越えてそびえる。右上に青い星。夜明け前の薄明、右から冷たい空の光が顔に、後ろから戸のすきまの暖色がヘルメットの縁に。窓は1つだけ。戸は半分開いたまま。
- **動画**:
  ```
  The dog slowly raises its head to look up at the sky toward the upper right, still rising at the end; its body and paws stay still. Slow push in toward the dog's face. [CONST] Thin mist drifts slowly over the moss. Blue hour before dawn, warm glow from the door behind the dog. Calm. [KEEP_DOG] Only one window. The door stays half open. [NEG]
  ```
  訳: 犬がゆっくり頭を上げて右上の空を見る。終わりもまだ上げている途中。体と足は動かない。犬の顔へゆっくり寄る。一定の速さで、加速も減速もなく、最後のコマまでカメラは動き続ける。苔の上を薄い霧がゆっくり流れる。夜明け前、犬の後ろの戸から暖かい光。静か。犬・服・ヘルメットは最初のフレームのまま。窓は1つだけ。戸は半分開いたまま。

---

### #2（0:03–0:06, 3秒）遠くからの全景（クレーンアップ）
- **方式**: F。Blender A の CAM_02（1コマ目が1枚目の構図 = #16）。崩れたら R（CAM_02 の参照動画）、それでもだめなら static（7章）。
- **構図（始まり。#16 と同じ画）**:
  - y 0〜70%: 巨大植物。太い茎が x 0〜14%・x 58〜72%・x 86〜100% に、霧の中から画面の上端を越えてそびえる。巨大な葉が y 0〜25% で空を半分おおう。茎の間の空のすきまの x 80%, y 12% に青い星。
  - y 60〜72%: 奥の霧。x 38〜55%、y 62〜70% に遠くの遺跡の影が薄くかすむ。
  - 小屋: x 33〜47%、y 79〜86%（画面の幅の約14%）。左に南の側面、右に正面。窓の暖色の点（x 39%, y 82%）と、戸のすきまのかすかな暖色。
  - 小川: 右下の手前（x 60〜100%, y 92〜100%）から、小屋の前を通って奥へ。
  - 前景: y 95〜100% に苔と丸い石。
- **構図（切るとき）**: 小屋は画面の下の端にかかり、半分ほど下へ出かけている。手前の苔と石、小川の手前の曲がりは下へ抜けた。画面の大部分を巨大植物の茎と葉が占める。星と遠くの遺跡は、遠いのでほとんど動かない。
- **カメラ**: 28mm、小屋から約45m、始まりの高さ 1.2m、上へ約18度。**crane up**: 真上へ一定の速さで昇り続ける（3秒で約12mまで）。向きは変えない（ティルトしない）。昇っている途中で切る。
- **被写体の動き**: カメラの上昇が主。霧がゆっくり右へ流れる。水面がかすかにきらめく。
- **光と色**: #1 と同じ薄明。暖色は窓の点と戸のすきまだけ。
- **つなぎ**: #1 の寄りから、引きへハードカット。昇っていく勢いのまま、#3 の静かな室内へ切る。#16 は、この始まりと同じ画で止まったまま（行きは昇り、帰りは止まる）。
- **1枚目で決めるもの**: 小屋の大きさと位置、巨大植物の茎の位置と切れ方、遺跡のかすみ方、小川の曲がり方、星。
- **動画で動かすもの**: カメラの上昇、霧、水面。
- **参照**: 小屋の参照、Blender の CAM_02 の1コマ目の画。この1枚目は #16 の1枚目のもとになる。
- **画像**:
  ```
  Image 1 = cabin reference (shape, materials, window and door only). Image 2 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Extreme wide shot, low angle looking up. Tiny in the lower part of the frame, [HOUSE] stands beside [STREAM], about one seventh of the frame width; its single window is a small point of warm light. Above it, filling most of the frame, [GIANTS] Their stems rise out of the mist past the top of the frame, and their vast leaves spread across the upper sky. [RUINS_FAR] [PLANET], in a gap of sky between the stems. The stream winds from the lower right foreground past the front of the cabin into the misty distance. Blue hour before dawn. 28mm lens, camera low near the stream bank, tilted up. [STYLE] Only one window. The door stays half open. [NEG]
  ```
  訳: 見上げる超引き。画面の下の方に小さく、小川のほとりの小屋（画面の幅の約7分の1）。1つだけの窓が小さな暖色の点。その上、画面の大部分を、数百mの巨大植物が占める。茎は霧の中から画面の上端を越えてそびえ、巨大な葉が上の空に広がる。遠くに霧にかすむ遺跡の影。茎の間の空のすきまに青い星。小川は右下の手前から小屋の前を通って霧の奥へ。夜明け前。28mm、小川の岸の低い位置から見上げる。窓は1つだけ。戸は半分開いたまま。
- **動画**:
  ```
  Crane up: the camera rises straight up, keeping the same upward angle, no tilting. [CONST] As it rises, the tiny cabin sinks toward the bottom edge of the frame, while more of the colossal stems and their vast leaves fill the frame above. Thin mist drifts slowly to the right; the stream glints faintly. Blue hour before dawn. Smooth and vast. The cabin keeps its shape. Only one window. The door stays half open. [NEG]
  ```
  訳: クレーンアップ。カメラは見上げる角度を変えずに（ティルトせずに）真上へ昇る。一定の速さで、加速も減速もなく、最後のコマまで動き続ける。昇るにつれて、小さな小屋は画面の下の端へ沈み、上には巨大な茎と大きな葉がより多く入る。薄い霧がゆっくり右へ流れ、小川がかすかに光る。夜明け前。滑らかで広大。小屋の形は変わらない。窓は1つだけ。戸は半分開いたまま。

---

### #3（0:06–0:10, 4秒）室内の棚と、空いた場所（静かな間）
- **方式**: F。Blender B の CAM_03。
- **構図**:
  - 下半分: 棚板が x 5〜95%、y 56〜66% に横たわる（右手前から少し斜めに見る）。くぼみ4つの中心は x 20%・40%・60%・80%。おみやげはそれぞれ画面の幅の約8%。右端（x 80%）が空き。
  - 上半分: 引き違い窓の下の部分（y 8〜54%）。銀色のアルミ枠と、2枚のガラスの合わせ目（x 50%）。窓の外は夜明けの青、巨大植物の茎の青いシルエットが2本、窓の中の右上（x 72%, y 18%）に青い星。ピントは棚なので、窓の外はやわらかくぼける（#17 のピント送りの始まりと同じ見え方）。
  - 手前の右端: ヘルメットのドームの縁が、x 92〜100% にぼけて入っている。
- **カメラ**: 50mm、高さ 0.85m から10度ほど見下ろす。浅い被写界深度（ピントは棚）。static。
- **被写体の動き**: ヘルメットのドームが右端からゆっくり入ってくる（犬が空いたくぼみの方へ顔を向ける）。切るときも、まだゆっくり入ってくる途中。ドームにおみやげの光が映る。
- **光と色**: 室内は裸電球の暖色。おみやげがやわらかく光る（葉は青緑、石は白いきらめき、殻は真珠色）。窓の外は青。
- **つなぎ**: #2 の上昇の勢いを、ここで止める（最初の休み）。後ろは #4（外、正面から出てくる犬）。**この最後のコマは #17 の1枚目のもと**になるので、ヘルメットが右から入った画を確保する。
- **1枚目で決めるもの**: くぼみ4つの位置、おみやげ3つの見た目と並び、空いたくぼみ、窓の枠と外の景色と星、ヘルメットの端の位置。
- **動画で動かすもの**: ヘルメット（右から入る）、ドームへの映り込み。
- **参照**: 小物シート、Blender の CAM_03 の画。キャラクターシートはヘルメットの見た目だけに使う。
- **画像**:
  ```
  Image 1 = props sheet (shelf, hollows, souvenirs and window only). Image 2 = dog character sheet (helmet only). Image 3 = Blender layout render (composition and camera only; ignore its flat colors). Ignore anything else. Close-up inside [INTERIOR], warm amber light. [SHELF] The souvenirs glow softly. Above, the lower half of one aluminum sliding window with two glass panes shows the blue dawn sky and the faint blue silhouettes of colossal plant stems, softly out of focus, with the small pale-blue planet at the window's upper right. At the right edge of the frame, out of focus, the curved edge of a clear glass dome helmet just enters. 50mm lens, slightly above the shelf, looking down a little, shallow depth of field focused on the shelf. [STYLE] Only one window. [NEG]
  ```
  訳: 小屋の中の寄り、暖色の光。窓の下の棚板にくぼみ4つ、左から光る葉のかけら・透明な石・真珠色の巻き貝・右端は空き。おみやげはやわらかく光る。上に、ガラス2枚の引き違い窓1つの下半分。夜明けの青い空と巨大植物の茎のかすかなシルエットが、やわらかくぼけて見え、窓の右上に青い星。右端に、ぼけた透明なヘルメットの縁が入る。50mm、棚の少し上から少し見下ろし、ピントは棚の浅い被写界深度。窓は1つだけ。
- **動画**:
  ```
  The clear helmet dome slowly moves in from the right edge toward the empty hollow, as the dog turns its head to look at it, still moving at the end; the glow of the souvenirs reflects softly on the glass. Static camera. Warm interior light, blue dawn outside the window. Very subtle motion. The shelf, the three souvenirs and the empty hollow stay exactly as in the first frame. [NEG]
  ```
  訳: 透明なヘルメットが右端から空いたくぼみの方へゆっくり入ってくる（犬が顔を向ける）。終わりもまだ動いている途中。おみやげの光がガラスにやわらかく映る。カメラ固定。室内は暖色、窓の外は夜明けの青。ごく穏やかな動き。棚・おみやげ3つ・空いたくぼみは最初のフレームのまま。

---

### #4（0:10–0:13, 3秒）★ 戸の前から、こちらへ出てくる
- **方式**: R（参照動画が必須）。Blender A の CAM_04（カメラが後ろへ下がり、犬の箱がカメラの方へ同じ速さで歩く参照動画）。
- **構図**（カメラと犬が同じ速さなので、犬の位置と大きさは変わらない）:
  - 犬: x 50%、y 60〜73%（高さ 13%）。正面からカメラの方へ歩く。足先は苔と低い草に隠れる。
  - 犬の後ろ: 小屋の正面。戸のすきま（x 45〜60%, y 10〜62%）が暖色に光り、犬の輪郭を後ろから縁取る。踏み台が戸の前（y 62〜65%）。窓は戸の左（始まりは x 0〜20% に半分、下がるにつれて全部見えてくる）。
  - 上: 始まりは屋根の縁が y 約10%、その上に細い夜明けの空。下がるにつれて屋根が下がり、空と巨大植物のシルエットが上から増える。
  - 前景: y 90〜100% に、ぼけた飛び石と小川の縁（カメラは小川の上を下がる）。
- **カメラ**: 28mm、高さ 0.5m、上へ約8度。**leading shot（dolly out / pull back）**: 犬の前を、犬と同じ速さで後ろへ下がり続ける（3秒で約1.35m）。犬の大きさは変わらない。
- **被写体の動き**: 犬は踏み台のすぐ前の苔の上から、カメラの方へゆっくり一定の速さで歩き続ける（最後まで止まらない）。戸をくぐる・踏み台を降りる動作は映さない（始まりで、もう苔の上にいる）。
- **光と色**: 夜明けの青。戸のすきまの暖色が犬の後ろから。顔は空の冷たい光でやわらかく見える。
- **つなぎ**: #3 の静かな室内から、外へ。犬の後ろに戸があるので「今、出てきた」と読める。カメラが下がる勢いのまま、#5（横から、右へ）へ切る。
- **参照画像（静止画）で決めるもの**: 犬の大きさ（15%以下）、戸と窓の位置、屋根の高さ、前景。
- **動画で動かすもの**: カメラの後退と犬の歩き（参照動画）、霧。
- **参照**: キャラクターシート（正面）、小屋の参照、このショットの静止画、参照動画。最初の方のコマを `frames/` に入れる（#15 の小屋の参照）。
- **画像（参照画像用の静止画）**:
  ```
  [REFS] Wide shot at dawn, looking straight at the front of [HOUSE] from a low camera just in front of it, tilted up slightly. The half-open door is at the center, warm light glowing from its gap; the single glowing window is to the left of the door. [DOG] It walks on the moss toward the camera, just in front of the small concrete step, in a front view, small in the frame (about one seventh of the frame height), its face visible through the dome; moss and short grass hide its boots. In the lower foreground, out of focus, a flat stepping stone and the edge of a quiet stream. Above the roof, a strip of dawn sky and the bases of [GIANTS]. 28mm lens. [STYLE] Only one window. The door stays half open. [NEG]
  ```
  訳: 夜明け、低いカメラで小屋の正面をまっすぐ見る引き。少し見上げる。半分開いた戸が中央で、すきまから暖かい光。戸の左に1つだけの光る窓。犬は踏み台のすぐ前の苔の上を、正面からカメラの方へ歩く。画面の中で小さく（高さの約7分の1）、ドーム越しに顔が見える。苔と低い草がブーツを隠す。下の手前に、ぼけた平らな飛び石と静かな小川の縁。屋根の上に細い夜明けの空と巨大植物の根もと。28mm。窓は1つだけ。戸は半分開いたまま。
- **動画（参照動画つき）**:
  ```
  Image 1 = dog character sheet. Image 2 = still of this shot (cabin, light and colors). Follow the reference video for all camera and object motion. In the reference video: red = the dog's body and legs, yellow = the dog's head, black = the dog's nose, white = the cabin walls, dark gray = the door gap, orange = the window, cream = the step and stepping stones, green = moss and grass, light blue = the stream. Leading shot: the camera pulls back away from the cabin at the same speed as the dog, so the dog stays the same size in the frame. [CONST] [DOG] [WALK] It walks across the moss toward the camera, away from the half-open door. Behind it, the cabin grows smaller and more of the dawn sky and the giant plants appear above the roof. The door does not open or close. Blue hour before dawn. Only one window. The door stays half open. [NEG]
  ```
  訳: 動きはすべて参照動画に従う（赤=犬の胴体と脚、黄=犬の頭、黒=犬の鼻、白=小屋の壁、濃い灰=戸のすきま、橙=窓、生成り=踏み台と飛び石、緑=苔と草、水色=小川）。リーディングショット。カメラは犬と同じ速さで小屋から後ろへ下がり、犬の大きさは変わらない。一定の速さで、加速も減速もなく、最後のコマまで動き続ける。犬はゆっくり一定の速さで、半分開いた戸から離れ、苔の上をカメラの方へ歩き続ける（止まらない・向きを変えない）。後ろの小屋は小さくなり、屋根の上に夜明けの空と巨大植物が増える。戸は開け閉めしない。夜明け前。窓は1つだけ。戸は半分開いたまま。

---

### #5（0:13–0:16, 3秒）小川に沿って森の奥へ（横から）
- **方式**: R。Blender A の CAM_05（犬の箱とカメラが同じ速さで右へ動く参照動画）。
- **構図**:
  - 前景 y 70〜100%（とても近い）: 背の高い草の株と丸い石が、大きくぼけて、速く左へ流れる。ときどき画面の下3分の1を横切る。
  - 中景: 小川の水面（y 72〜82%）、向こう岸の苔と低い草。犬は向こう岸を右へ歩く。x 45%、y 60〜73%（高さ 13%）、真横で右向き。足先は草と、手前のぼけに隠れる。
  - 背景: 巨大植物の根もとと茎が霧の中に重なり、ゆっくり左へ流れる（遠いものほど遅い）。上の約35%は朝の空と、高い葉の影。
- **カメラ**: 50mm、小川の向こう岸（犬から約5.5m）、高さ 0.6m、少し見上げる。**tracking shot**: 犬と同じ速さで右へ動き続ける（3秒で約1.5m）。犬の画面の位置は変わらない。手前・中・奥の流れる速さの違い（視差）で、動きを見せる。
- **被写体の動き**: 犬はゆっくり一定の速さで右へ歩き続ける。
- **光と色**: 夜明けの青から、日の出のころの淡い青緑へ。右上からやわらかい朝の光が差し、水面と霧が白く光る。
- **つなぎ**: #4 の正面から、横へ切り替える。後ろは #6（森の底、また正面）。
- **参照画像（静止画）で決めるもの**: 犬の姿と向き、小川と岸、手前の草の大きさとぼけ方、背景の根もとの大きさ、終わりの色。
- **動画で動かすもの**: カメラの横移動と犬の歩き（参照動画）、前景の流れ、光の移り変わり、霧。
- **参照**: キャラクターシート、#4 の動画のコマ（犬の姿・朝の光）、このショットの静止画、参照動画。
- **画像（参照画像用の静止画）**:
  ```
  Image 1 = dog character sheet. Image 2 = a frame of the previous shot (dog, moss and morning light only). Image 3 = Blender layout render (composition only; ignore its flat colors). Ignore anything else. Wide side view across a quiet shallow stream at sunrise. [DOG] It walks along the far bank in profile, facing right, small, in the center of the frame; short grass hides its boots. In the very near foreground, tall blades of grass and smooth round stones, large and heavily out of focus, cover the lower part of the frame. Behind the dog, the bases of colossal semi-translucent blue-green plants stand in the mist. Soft morning light from the upper right turns the mist and the water white. Pale blue to blue-green. 50mm lens, camera low on the near bank. [STYLE] [NEG]
  ```
  訳: 日の出のころ、静かな浅い小川を横から見る引き。犬は向こう岸を右向きの真横で歩き、小さく、画面の中央に。低い草がブーツを隠す。すぐ手前に、背の高い草と丸い石が大きく強くぼけて、画面の下の方をおおう。犬の後ろに、巨大な半透明の青緑の植物の根もとが霧の中に立つ。右上からのやわらかい朝の光が霧と水を白く光らせる。淡い青から青緑。50mm、手前の岸の低い位置。
- **動画（参照動画つき）**:
  ```
  Image 1 = dog character sheet. Image 2 = still of this shot (environment, light and colors). Follow the reference video for all camera and object motion. In the reference video: red = the dog's body and legs, yellow = the dog's head, light blue = the stream, green = moss and grass, blue-green = the giant plants, gray = stones. [DOG] [WALK] It walks to the right along the far bank. Tracking shot: the camera moves sideways with the dog at the same speed, so the dog stays in the same place in the frame. [CONST] The out-of-focus grass and stones in the near foreground stream quickly past to the left, the water more slowly, and the giant plants behind drift slowly. The light gradually turns from dawn blue to the pale blue-green of morning. [NEG]
  ```
  訳: 動きはすべて参照動画に従う（赤=犬の胴体と脚、黄=犬の頭、水色=小川、緑=苔と草、青緑=巨大植物、灰=石）。犬はゆっくり一定の速さで、向こう岸を右へ歩き続ける。トラッキングショット。カメラは犬と同じ速さで横に動き、犬は画面の同じ場所にいる。一定の速さで、加速も減速もなく、最後のコマまで動き続ける。すぐ手前のぼけた草と石は速く左へ流れ、水はそれよりゆっくり、後ろの巨大植物はゆっくり流れる。光は夜明けの青から朝の淡い青緑へ、だんだん変わる。

---

### #6（0:16–0:19, 3秒）★ 森の底を、こちらへ歩いてくる
- **方式**: R（参照動画が必須）。Blender C の CAM_06。
- **構図**:
  - 前景 y 85〜100%: 苔と低いシダ（ぼける）。犬の足先を隠す。小さな光の粒がいくつか。
  - 犬: x 50%、y 62〜75%（高さ 13%）。正面からカメラの方へ歩く。ごく低い位置から見上げるので、ドーム越しの顔と胸が見える。
  - 犬の後ろ・上: 巨大な半透明の葉と茎が画面の上端を越えて伸び、頭上をアーチ状に覆う（葉1枚は犬の約30倍）。犬の後ろ（左上）から白い光の筋が霧を通って斜めに落ちる（逆光）。小川が犬の右側の根の間を細く流れる。
- **カメラ**: 24mm、地面から約0.15m、上へ約15度（very low angle）。**leading shot**: 犬の前を、犬と同じ速さで後ろへ下がり続ける（3秒で約1.35m）。犬の大きさは変わらない。頭上の葉は、下がるにつれてゆっくり画面の上から入ってくる。
- **被写体の動き**: 犬はゆっくり一定の速さでカメラの方へ歩き続ける。頭は少し上を見る（葉の天井を見上げながら歩く。崩れたら水平に）。
- **光と色**: 昼の青緑。後ろからの白い光の筋（逆光）で、犬の輪郭とヘルメットが白く光り、脚は暗めになる。
- **つなぎ**: #5 の横から、また正面へ。森に入った。後ろは #7（谷を横から）。
- **参照画像（静止画）で決めるもの**: 犬の大きさ（15%以下）、シダの高さ、葉の天井、光の筋の向き。
- **動画で動かすもの**: カメラの後退と犬の歩き（参照動画）、光の粒。
- **参照**: キャラクターシート（正面）、このショットの静止画、参照動画。
- **画像（参照画像用の静止画）**:
  ```
  Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Very low angle on the forest floor of [WORLD]. [DOG] It walks toward the camera in a front view, small in the frame (about one seventh of the frame height), its face visible through the dome, looking slightly up; soft moss and low ferns in the foreground hide its boots. Behind and above it, colossal semi-translucent leaves arch overhead and stems rise past the top of the frame. White shafts of light fall from behind the dog through the mist, rimming its helmet; a thin clear stream winds among the roots on one side; tiny glowing motes drift. Camera 15 cm above the ground, 24mm lens, tilted up. Blue-green daylight. [STYLE] [NEG]
  ```
  訳: 異星の森の底を、ごく低いアングルで。犬は正面からカメラの方へ歩き、画面の中で小さく（高さの約7分の1）、ドーム越しに顔が見え、少し上を見ている。手前のやわらかい苔と低いシダがブーツを隠す。後ろと頭上に巨大な半透明の葉がアーチ状に広がり、茎が画面の上端を越えて伸びる。犬の後ろから白い光の筋が霧を通って落ち、ヘルメットの縁を光らせる。片側の根の間を細い小川が流れ、小さな光の粒が漂う。地面から15cm、24mm、見上げる。青緑の昼の光。
- **動画（参照動画つき）**:
  ```
  Image 1 = dog character sheet. Image 2 = still of this shot (environment, light and colors). Follow the reference video for all camera and object motion. In the reference video: red = the dog's body and legs, yellow = the dog's head, black = the dog's nose, green = moss and ferns, blue-green = the giant leaves and stems, light blue = the stream. Leading shot: the very low camera moves backward at the same speed as the dog, so the dog stays the same size in the frame. [CONST] [DOG] [WALK] It walks toward the camera across the moss, looking slightly up at the leaves overhead. The colossal leaves slowly come into view from the top of the frame. Tiny glowing motes drift; white light shafts from behind the dog. [NEG]
  ```
  訳: 動きはすべて参照動画に従う（赤=犬の胴体と脚、黄=犬の頭、黒=犬の鼻、緑=苔とシダ、青緑=巨大な葉と茎、水色=小川）。リーディングショット。ごく低いカメラが犬と同じ速さで後ろへ下がり、犬の大きさは変わらない。一定の速さで、加速も減速もなく、最後のコマまで動き続ける。犬はゆっくり一定の速さで、頭上の葉を少し見上げながら、苔の上をカメラの方へ歩き続ける。巨大な葉が画面の上からゆっくり入ってくる。光の粒が漂い、犬の後ろから白い光の筋。

---

### #7（0:19–0:23, 4秒）根の橋の谷を、横から
- **方式**: F。崩れたら R（Blender C の CAM_07。犬の箱とカメラが同じ速さで右へ）。
- **構図**:
  - 中景: 巨大な主の根が、橋のように画面を左右に横切る（y 55〜65%）。犬は根の上、x 33%（左の3分の1）、y 59〜63%（高さ 約4%）、真横で右向き。右に進む余白がある。
  - 奥: 右の奥（x 70〜85%, y 30〜50%）に、霧にかすむ石のアーチ（行き先）。根の下を小川が細く流れ、ところどころ光る（y 75〜90%）。
  - 前景: カメラのすぐ手前を、ほかの根の暗い縁が大きくぼけて縦や斜めに横切る（x の一部、y 0〜100%）。
  - 上: 巨大な葉と茎、白いもや。
- **カメラ**: 24mm、根の橋の横 約8m、橋と同じ高さ、水平。**truck right（横移動）**: 橋と平行に、犬と同じ速さで右へ動き続ける（4秒で約2m）。犬は左の3分の1のまま。手前の根は速く左へ流れ、奥のアーチはゆっくり。
- **被写体の動き**: 犬は根の上を右へ、ゆっくり一定の速さで歩き続ける。
- **光と色**: 昼の青緑、白いもや。光は左上から。
- **つなぎ**: #6 の正面から、横の超引きへ。右へ進む向きは #5 と同じ。後ろは #8（顔の寄り）。
- **1枚目で決めるもの**: 根の橋の形と向き、犬の位置と大きさ、アーチの位置、手前の根の位置とぼけ方。
- **動画で動かすもの**: カメラの横移動、犬の歩き、手前の根の流れ、霧。
- **参照**: キャラクターシート（横）、Blender の CAM_07 の画。1枚目を `frames/` に入れる（#14 の場所の参照）。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Extreme wide side view of a valley where colossal roots cross like bridges, in [WORLD]. The main root bridge runs from left to right across the middle of the frame; a thin clear stream winds below. [DOG] It is tiny, standing on the root at the left third of the frame, in profile, facing right, toward a mist-veiled ancient stone arch far away on the right. In the very near foreground, the dark edges of other roots cross the frame, heavily out of focus. Hazy daylight from the upper left, blue-green and white. 24mm lens, level with the bridge. [STYLE] [NEG]
  ```
  訳: 巨大な根が橋のように重なる谷を横から見る超引き。主の根の橋が画面の中ほどを左右に横切り、下を細い澄んだ小川が流れる。犬は左の3分の1の根の上に小さく、真横で右を向き、右の遠くの霧にかすむ古い石のアーチの方を向く。すぐ手前を、ほかの根の暗い縁が強くぼけて横切る。左上からのもやのかかった昼の光、青緑と白。24mm、橋と同じ高さ。
- **動画**:
  ```
  [WALK] The tiny dog walks to the right along the root bridge. The camera trucks sideways to the right at the same speed, keeping the dog at the left third of the frame. [CONST] The out-of-focus roots in the near foreground slide quickly to the left; the distant arch drifts slowly. Mist drifts between the roots; the stream below glints. Blue-green daylight. [KEEP_DOG] [NEG]
  ```
  訳: 犬はゆっくり一定の速さで歩き続ける。小さな犬が根の橋の上を右へ歩く。カメラは同じ速さで右へ横移動し、犬は画面の左の3分の1のまま。一定の速さで、加速も減速もなく、最後のコマまで動き続ける。手前のぼけた根は速く左へ流れ、遠くのアーチはゆっくり流れる。根の間を霧が流れ、下の小川が光る。青緑の昼の光。犬・服・ヘルメットは最初のフレームのまま。

---

### #8（0:23–0:25, 2秒）★ ヘルメット越しの顔、光の粒の映り込み
- **方式**: F。Blender なし。
- **構図**:
  - 犬の顔がヘルメット越しに、画面の中央やや左（x 30〜75%, y 30〜70%）。3/4 正面で右上を見る。目と黒い鼻がはっきり。
  - ガラスの表面に、綿毛のような光の粒が2〜3個映る（顔に重なりすぎない位置。上の方）。画面の右上に、実物の光の粒が1〜2個ぼけて浮く。
  - 背景: 巨大な葉の青緑のぼけ、木漏れ日。
- **カメラ**: 85mm、犬の目の高さ、水平。static。浅い被写界深度（ピントは目）。
- **被写体の動き**: 光の粒がゆっくり上へ漂い、ガラスの映り込みも上へすべる。犬の目が上へ追う（頭はほとんど動かさない）。切るときも、粒はまだ動いている。
- **光と色**: 昼。左上からのまだらな白い光。青緑。
- **つなぎ**: #7 の超引きから、いちばんの寄りへ（大きさの差で切り替えを速く見せる）。「重力が弱い」の前ふりで、#12 の浮く種につながる。尺を詰めるときに抜ける候補。
- **1枚目で決めるもの**: 顔の角度と目、映り込みの数と位置、背景のぼけ。
- **動画で動かすもの**: 光の粒と映り込み（上へ）、犬の目。
- **参照**: キャラクターシート（3/4 正面の顔）。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, face, suit and helmet only). Ignore anything else. Close-up of the dog's face through the clear glass dome helmet in a sunlit clearing of [WORLD]. [DOG] Its face is in a three-quarter front view, looking up to the right, eyes and black nose sharp. Two or three fluffy glowing motes like dandelion seeds are reflected on the curved glass near the top of the dome; one or two real motes float out of focus at the upper right. Dappled white sunlight from the upper left; soft blue-green bokeh of giant leaves behind. 85mm lens, eye level, shallow depth of field focused on the eyes. [STYLE] [NEG]
  ```
  訳: 異星の木漏れ日の空き地で、透明なヘルメット越しの犬の顔の寄り。顔は 3/4 正面で右上を見ており、目と黒い鼻がくっきり。綿毛のような光の粒が2〜3個、ドームの上の方の曲面に映る。右上に実物の粒が1〜2個ぼけて浮く。左上からまだらな白い日の光、背景は巨大な葉の青緑のぼけ。85mm、目の高さ、ピントは目の浅い被写界深度。
- **動画**:
  ```
  The glowing motes drift slowly upward and their reflections slide up across the helmet glass; the dog's eyes follow them upward, still moving at the end. Static camera. Dappled daylight. Very gentle, weightless. [KEEP] [NEG]
  ```
  訳: 光の粒がゆっくり上へ漂い、ガラスの映り込みも上へすべる。犬の目が上へ追い、終わりもまだ動いている。カメラ固定。まだらな昼の光。ごく穏やか、重さのない感じ。

---

### #9（0:25–0:28, 3秒）★ 遺跡の入口（内側からの切り返し）
- **方式**: F。Blender D の CAM_09。
- **構図**:
  - 枠: 巨大な石のアーチの内側の縁が、画面の左右（x 0〜12%・x 88〜100%）と上（y 0〜10%）を暗い琥珀色の石で囲む。
  - 犬: アーチの外側の一番上の段に座り、x 50%、y 48〜67%（高さ 19%）。カメラ（遺跡の中）の方を向いた正面。ドーム越しに顔が見え、中の琥珀の光で顔が暖かく照らされる。
  - 犬の後ろ（外）: 青緑の昼の森と霧、巨大な葉のぼけ。外の光が犬の輪郭とヘルメットを青白く縁取る。
  - 前景: 右下（x 65〜100%, y 85〜100%）の石の間から細い水の流れ（小川の源）が出て、外へ流れていく。
- **カメラ**: 50mm、犬の頭の高さ（約0.4m）、水平。**slow push in**: 犬の顔へ、一定の速さで寄り続ける（3秒で約0.5m、犬は 19% → 約23%）。
- **被写体の動き**: 犬は座ったまま、目と頭をゆっくり上げて、遺跡の中（カメラの上の方）を見上げる。琥珀の光の中でちりがゆっくり漂う。
- **光と色**: 中（手前）は琥珀、外（奥）は青緑。前の版と逆に、顔に琥珀の光が当たり、外の青緑が縁取る。
- **つなぎ**: #8 の顔の寄りから、遺跡に着いた画へ。#7 で遠くに見えていたアーチを、内側から見返す。後ろは #10（通路を横から）。
- **1枚目で決めるもの**: アーチの縁の枠、犬の顔の向きと大きさ、琥珀と青緑の配分、細い流れ。
- **動画で動かすもの**: カメラの前進、犬の目と頭、ちり、水の光。
- **参照**: キャラクターシート（正面）、Blender の CAM_09 の画。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, face, suit and helmet only). Image 2 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Reverse angle from just inside a colossal ancient stone arch, looking out. The dark amber stone edges of the arch frame the left, right and top of the frame; plain worn stone, no carvings, no symbols. [DOG] It sits on the top mossy step at the threshold, facing the camera in a front view, its face clearly visible through the dome, lit warm amber from inside the ruins. Behind it, outside, the blue-green daylight of the forest and mist, rim-lighting its helmet with a cool edge. In the lower right foreground, a thin trickle of clear water flows out between the stones. 50mm lens, camera at the dog's head height, level. [STYLE] [NEG]
  ```
  訳: 巨大な古い石のアーチのすぐ内側から、外を見る切り返し。アーチの暗い琥珀色の石の縁が、画面の左右と上を囲む。風化した無地の石、彫刻や記号はなし。犬は入口の一番上の苔むした段に座り、正面でカメラの方を向く。顔はドーム越しにはっきり見え、遺跡の中からの暖かい琥珀の光に照らされる。後ろの外は青緑の森の昼の光と霧で、ヘルメットの縁を冷たい光で縁取る。右下の手前に、石の間から細い澄んだ水が流れ出る。50mm、犬の頭の高さ、水平。
- **動画**:
  ```
  Slow push in toward the dog's face. [CONST] The dog slowly raises its eyes and head to look up at the inside of the ruins above the camera, with quiet wonder. Dust motes drift in the amber light; the thin trickle of water glints. Hushed. [KEEP_DOG] [NEG]
  ```
  訳: 犬の顔へゆっくり寄る。一定の速さで、加速も減速もなく、最後のコマまで動き続ける。犬はゆっくり目と頭を上げて、カメラの上の、遺跡の中を静かな驚きで見上げる。琥珀の光の中をちりが漂い、細い水の流れが光る。静か。犬・服・ヘルメットは最初のフレームのまま。

---

### #10（0:28–0:31, 3秒）遺跡の通路（横から、柱ごしに）
- **方式**: F。崩れたら R（Blender D の CAM_10）。
- **構図**:
  - 中景: 通路を横から見る。通路の床（y 65〜75%）、奥に太い柱の列と琥珀のもや。犬は x 67%（右の3分の1）、y 64〜74%（高さ 約10%）、真横で右向きに歩く。
  - 前景: 回廊の細い柱が、カメラのすぐ手前を縦に横切る（太さは画面の幅の約30〜40%、暗く強くぼける）。始まりは画面の左の端に1本。
  - 上: 柱の上の暗がり、琥珀の光の筋が奥から。
- **カメラ**: 35mm、犬の頭の高さ（約0.4m）、通路に直角、水平。**truck right（横移動）**: 犬と同じ速さで右へ動き続ける（3秒で約1.5m）。犬は右の3分の1のまま。手前の細い柱が次々に（1〜2本）画面を左へ横切る。
- **被写体の動き**: 犬は通路を右へ、ゆっくり一定の速さで歩き続ける。柱が手前を横切るとき、犬が一瞬隠れてもよい。
- **光と色**: 琥珀。奥から逆光、柱の影が床に縞を作る。前景の柱はほぼ黒いシルエット。
- **つなぎ**: #9 の正面から、横へ。右へ進む向きは #5・#7 と同じ。手前の柱が画面を横切る瞬間（画面の大部分が暗い）で切ると、#11 へのつなぎが自然になる。後ろは #11（奥で見つける）。
- **1枚目で決めるもの**: 通路と床の高さ、犬の位置と大きさ、手前の柱の太さとぼけ方、光の向き。
- **動画で動かすもの**: カメラの横移動、犬の歩き、手前の柱の流れ。
- **参照**: キャラクターシート（横）、Blender の CAM_10 の画。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Side view into a long corridor inside ancient ruins, seen through a row of slender plain stone columns. Beyond them, colossal plain pillars recede into warm amber haze. No carvings, no symbols. [DOG] It is small, at the right third of the frame, in profile, facing right, walking along the corridor floor. One slender column stands in the very near foreground at the left edge, dark and heavily out of focus. Striped shadows of the pillars on the polished floor. 35mm lens, camera at the dog's head height, level. [STYLE] [NEG]
  ```
  訳: 古い遺跡の長い通路を、細い無地の石の柱の列ごしに横から見る。その向こうに巨大な無地の柱が、暖かい琥珀のもやの中へ並ぶ。彫刻や記号はなし。犬は画面の右の3分の1に小さく、真横で右を向き、通路の床を歩く。左の端のすぐ手前に細い柱が1本、暗く強くぼけて立つ。磨かれた床に柱の縞の影。35mm、犬の頭の高さ、水平。
- **動画**:
  ```
  [WALK] The dog walks to the right along the corridor. The camera trucks sideways to the right at the same speed, keeping the dog at the right third of the frame. [CONST] Slender dark columns in the very near foreground pass across the frame one after another, sliding to the left, briefly hiding the dog. Amber haze, light from the far end. [KEEP_DOG] [NEG]
  ```
  訳: 犬はゆっくり一定の速さで歩き続ける。犬が通路を右へ歩く。カメラは同じ速さで右へ横移動し、犬は画面の右の3分の1のまま。一定の速さで、加速も減速もなく、最後のコマまで動き続ける。すぐ手前の暗い細い柱が次々に画面を左へ横切り、犬を一瞬隠す。琥珀のもや、奥からの光。犬・服・ヘルメットは最初のフレームのまま。

---

### #11（0:31–0:34, 3秒）光る種を見つける（POV）
- **方式**: F。Blender なし。
- **構図（始まり）**:
  - 犬の目から見た画（POV）。犬の顔・鼻・前足は映らない。
  - 種が x 46%、y 62% の苔の上（直径は画面の幅の約10%）。周りの苔が種の光でやわらかく照らされる。
  - 画面の端: ヘルメットのガラスの縁が、上の左右の角と左右の端（x 0〜4%・x 96〜100%）に、かすかな透明の弧として入る（ごく薄い。枠や暗い縁取りにしない）。ガラスに種の光が小さく1つ映ってよい。
  - 背景（上の方）: 暗い琥珀のぼけ。
- **構図（切るとき）**: 種は x 46%、y 58%、直径は画面の幅の約15%。寄り続けている途中。
- **カメラ**: 35mm、犬の目の高さ（苔から約0.3m）、約30度見下ろす。浅い被写界深度（ピントは種）。**POV + slow push in**: 種へ、一定の速さで寄り続ける（3秒で約0.15m）。揺れや上下の弾みは入れない。
- **被写体の動き**: カメラの前進が主。種がゆっくり明滅する。
- **光と色**: 種の金色の光が下から苔を照らす。周りは琥珀の暗がり。
- **つなぎ**: #10 の手前の柱の暗い瞬間から、犬の目の画へ。後ろは #12（正面の画で、種が浮く）。
- **1枚目で決めるもの**: 種の見た目と位置、苔、ヘルメットの縁の薄さ、見下ろす角度、映り込みの数（1つまで）。
- **動画で動かすもの**: カメラの前進（POV）、種の明滅。
- **参照**: 小物シート（種）、キャラクターシート（ヘルメットのガラスの見た目だけ）。最後のコマを `frames/` に入れ、#12 の参照にする。
- **画像**:
  ```
  Image 1 = props sheet (seed only). Image 2 = dog character sheet (helmet glass only). Ignore anything else. Point-of-view close-up from the eyes of a small dog, deep inside ancient ruins, looking down at the mossy floor. [SEED] It rests on soft moss about half a meter ahead, just left of center in the lower half of the frame, its glow softly lighting the moss around it. At the very edges and upper corners of the frame, the faint curved edge of a clear glass dome helmet is barely visible, thin and transparent, with one small soft reflection of the seed's glow. No face, no nose, no paws in the frame. Dark amber bokeh above. 35mm lens, camera 30 cm above the moss, looking down, shallow depth of field. [STYLE] [NEG]
  ```
  訳: 古い遺跡の奥で、小さな犬の目から苔の床を見下ろす POV の寄り。光る種が、約50cm先のやわらかい苔の上、画面の下半分の中央より少し左にあり、その光が周りの苔を照らす。画面の端と上の角に、透明なヘルメットのガラスの縁が、薄く透明な弧として、かすかに見える。種の光がガラスに小さく1つ映る。顔・鼻・前足は画面に入らない。上は暗い琥珀のぼけ。35mm、苔から30cm、見下ろす、浅い被写界深度。
- **動画**:
  ```
  Point-of-view shot through the dog's helmet. Slow push in toward the glowing seed, as if the dog gently leans closer; the seed grows larger in the frame. [CONST] No bobbing. The seed pulses softly. The faint edge of the helmet glass stays at the edges of the frame. Warm golden glow in amber darkness. Intimate, hushed. [NEG]
  ```
  訳: ヘルメット越しの POV。犬がそっと顔を近づけるように、光る種へゆっくり寄る。種が画面の中で大きくなる。一定の速さで、加速も減速もなく、最後のコマまで動き続ける。上下の弾みはなし。種がやわらかく明滅する。ヘルメットのガラスのかすかな縁は、画面の端に残る。琥珀の暗がりに暖かい金色の光。親密で静か。

---

### #12（0:34–0:38, 4秒）★ 種が浮き上がり、顔の前で止まる
- **方式**: F。Blender なし。
- **構図**:
  - 犬: 正面のミディアムクローズアップ。x 50%、ヘルメットの上の端が y 15%、胸が画面の下の端で切れる（高さ 約45%）。ドーム越しに顔がはっきり見え、始まりは下（足もとの種）を見ている。
  - 種: 始まりは犬の前の苔の上（x 50%, y 92%、画面の下の端の近く）。浮いた後は、犬の鼻先の少し前、犬の左寄り（画面の右寄り、x 56%, y 45%）で漂う。
  - 背景: 琥珀の暗がり、奥に柱の影がぼける。
- **カメラ**: 50mm、犬の目の高さ（約0.3m）、水平、正面。static。
- **被写体の動き**: 種がゆっくり苔から浮き上がり、犬の顔の前の高さで止まって、ゆっくり漂い・明滅し続ける。犬の目が種を追って上がる（頭はわずかに上がるだけ）。切るときも、種は漂い続けている。
- **光と色**: 琥珀。種が上がるにつれ、金色の光が犬の顔を下から照らし、顔の前で強くなる。ドームの映り込みは1つ。
- **つなぎ**: #11 の POV で見ていた種を、正面の画で見せる。#11 の動く画から止まる画へ移り、次の #13 の大きな動きの前の「間」になる。最後のコマの種を、以後の種の見た目の基準にする。
- **1枚目で決めるもの**: 顔の角度（正面）、ドームの映り込み、苔と光（#11 の最後のコマに合わせる）、種の始まりの位置。
- **動画で動かすもの**: 種（浮き上がって止まり、漂う）、犬の目。
- **参照**: キャラクターシート（正面の顔）、#11 の最後のコマ（苔・種・光）。最後のコマを `frames/` に入れる（#13・#14・#15・#17 の種の参照）。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, face, suit and helmet only). Image 2 = last frame of the previous close-up (moss, seed, light and colors). Ignore anything else. Frontal medium close-up on the mossy floor deep inside ancient ruins. [DOG] It sits facing the camera, its face clearly visible through the dome, looking down at [SEED] resting on the moss just in front of its paws at the bottom of the frame. The seed's golden glow lights the face softly from below; one small reflection on the glass. Amber darkness behind, with soft shapes of pillars. 50mm lens, camera at the dog's eye level, level. [STYLE] [NEG]
  ```
  訳: 遺跡の奥の苔の床で、正面のミディアムクローズアップ。犬はカメラの方を向いて座り、顔はドーム越しにはっきり見え、画面の下の端の、足もとのすぐ前の苔の上にある光る種を見下ろしている。種の金色の光が下から顔をやわらかく照らし、ガラスに小さく1つ映る。後ろは琥珀の暗がりと、柱のぼんやりした形。50mm、犬の目の高さ、水平。
- **動画**:
  ```
  The seed slowly lifts off the moss and rises straight up until it stops just in front of the dog's face, slightly to the dog's left, and keeps hovering and softly pulsing there through the last frame. The dog's eyes follow it up. Its golden light grows on the dog's face. Static camera. Weightless, gentle. [KEEP] [NEG]
  ```
  訳: 種がゆっくり苔から浮き上がり、まっすぐ上へのぼって、犬の顔のすぐ前、少し犬の左寄りで止まり、最後のコマまでそこで漂い、やわらかく明滅し続ける。犬の目が追って上がる。金色の光が犬の顔に強くなる。カメラ固定。重さのない、やさしい動き。

---

### #13（0:38–0:43, 5秒）★ 中盤の山: のぼっていく種（アーク）
- **方式**: R（参照動画は必須）。Blender D の CAM_13（アークと種の粒子の参照動画）。
- **構図（始まり）**:
  - 円い大広間（高さは犬の約100倍）。犬は x 50%、y 72〜84%（高さ 12%）、床に座り、3/4 正面（犬の左前から）。顔を上げて、頭上へのぼる種を見る。
  - 犬の後ろ（画面の奥のやや右）に、天井の穴から真下へ落ちる淡い金色の光の柱。
  - 床のあちこちに光る種（参照動画では20〜30粒）が浮き上がり始めている。犬のヘルメットの左に1粒（残る種）が、画面の手前寄りに浮く。
  - 壁は琥珀の暗がり。
- **構図（切るとき）**: カメラは犬の左の真横へ回り込む途中〜真横。犬は画面の下の中央に残り、左の横顔（ドーム越しに見上げた顔の輪郭）。残る種はヘルメットの左、鼻先の少し上で、画面の手前に大きめに見える。光の柱は犬の右奥。のぼる種の列は、まっすぐ上へ、画面の上端を越えていく。見上げる角度が少し増え、柱の上の方と壁の上の暗がりが多く入る。
- **カメラ**: 24mm、床から約0.3m、犬から約2.5m。始まりは上へ15度。**arc shot（orbit counter-clockwise）**: 犬を中心に、上から見て反時計回りに約45度、5秒間一定の速さで回り続ける（犬の 3/4 正面 → 左の横）。同時に、見上げる角度を15度 → 約20度へわずかに増やす（それ以上ティルトしない）。高さは変えない。
- **被写体の動き**: 種が床から浮き上がり、光の柱のまわりで、みな同じ向きに、同じゆっくりした速さで、**まっすぐ上へ**のぼり続ける（カメラが回っても、のぼる向きは変わらない。渦を巻かない、カメラに付いてこない）。1粒だけ犬のそばに残る。犬は顔をゆっくり上へ向けていく。
- **光と色**: 琥珀の広間に、淡い金白の光の柱。種の金色。いちばん明るいショット。
- **つなぎ**: #12 の static の後に、いちばん大きな動きが来る。#12 で顔の前に浮いた種が、ここで犬の左に残る1粒になる。回りながら切り、#14（帰り道、正面）へ。
- **参照画像（静止画）で決めるもの**: 広間の高さ、光の柱の位置、犬の大きさと 3/4 正面の顔、種の数と分布。
- **動画で動かすもの**: アーク（参照動画）、見上げのわずかな増加、種ののぼり（参照動画）、犬の頭。
- **参照**: キャラクターシート（3/4 正面・横）、#12 の最後のコマ（種）、このショットの静止画、参照動画。
- **画像（参照画像用の静止画）**:
  ```
  Image 1 = dog character sheet (identity, face, suit and helmet only). Image 2 = props sheet (seed only). Image 3 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Wide low-angle shot of a vast circular hall inside ancient ruins, about a hundred times taller than the dog. [DOG] It sits on the floor in the lower center, in a three-quarter front view, its face visible through the dome, looking up. One glowing seed hovers beside the left side of its helmet, nearer the camera. Behind the dog, a round opening in the ceiling sends a single vertical column of pale gold light down to the floor; dozens of small glowing seeds begin to rise from the floor around it. Amber walls, plain stone, no carvings. 24mm lens, camera near the floor, tilted up. [STYLE] [NEG]
  ```
  訳: 遺跡の中の、犬の約100倍の高さの円い大広間を低いアングルで。犬は下の中央の床に座り、3/4 正面で、ドーム越しに顔が見え、見上げている。光る種が1粒、ヘルメットの左のカメラ寄りに浮かぶ。犬の後ろで、天井の丸い穴から淡い金色の光の柱が1本、床へ真下に落ち、その周りの床から何十粒もの小さな光る種が浮き上がり始める。琥珀の壁、無地の石、彫刻なし。24mm、床の近くから見上げる。
- **動画（参照動画つき）**:
  ```
  Image 1 = dog character sheet. Image 2 = still of this hall (environment, light and colors). Image 3 = the floating seed (look only). Follow the reference video for all camera and object motion. In the reference video: red = the dog, yellow = the dog's head, black = the dog's nose, yellow particles = the rising seeds, magenta = the one seed that stays, white column = the light, gray = the hall. Arc shot: the camera orbits counter-clockwise around the sitting dog, about forty-five degrees, from its three-quarter front to its left side, at the same height, keeping the dog at the bottom center, and gradually looks up just a little more. [CONST] Dozens of glowing seeds keep rising slowly from the floor, straight up along the column of light, all in the same direction at the same slow speed; they rise vertically and do not swirl or follow the camera. One seed stays hovering beside the left side of the dog's helmet. The dog slowly turns its face upward. Amber hall, pale gold light. Serene, awe. [NEG]
  ```
  訳: 動きはすべて参照動画に従う（赤=犬、黄=犬の頭、黒=犬の鼻、黄色の粒=のぼる種、赤紫=残る1粒、白い柱=光、灰=広間）。アークショット。カメラは座った犬の周りを、同じ高さのまま、反時計回りに約45度、3/4 正面から犬の左の横へ回り、犬を画面の下の中央に保ちながら、見上げる角度をほんの少しだけ増やす。一定の速さで、加速も減速もなく、最後のコマまで動き続ける。何十粒もの光る種が床からゆっくり浮き上がり続け、みな同じ向きに同じゆっくりした速さで、光の柱に沿ってまっすぐ上へのぼる。種は垂直にのぼり、渦を巻いたり、カメラに付いてきたりしない。1粒だけ犬のヘルメットの左に残って浮かぶ。犬はゆっくり顔を上へ向ける。琥珀の広間、淡い金色の光。穏やかな畏れ。

---

### #14（0:43–0:46, 3秒）★ 夕方の帰り道（根の橋を、こちらへ）
- **方式**: R（参照動画が必須）。Blender C の CAM_14。
- **構図**:
  - 犬: x 50%、y 60〜73%（高さ 13%）。主の根の上を、正面からカメラの方へ歩く。ほぼシルエットで、ヘルメットの縁と耳の形に金色の光。
  - 種: 犬の左（画面の右、x 58%）、ヘルメットの高さに浮き、金色に光る。
  - 犬の後ろ: 根の橋が奥へ続き、奥の中央に石のアーチ。その向こうに低い太陽（x 50%, y 35%）。巨大な葉が逆光で金色に透ける。根の下の小川が金色に光る。
  - 前景: 根の表面の苔（y 85〜100%、ぼける）。犬の足先は逆光の暗さと苔に隠れる。
- **カメラ**: 28mm、根の上 0.6m、上へ約5度。**leading shot（pull back）**: 犬の前を、犬と同じ速さで後ろへ下がり続ける（3秒で約1.35m）。犬の大きさは変わらない。
- **被写体の動き**: 犬はゆっくり一定の速さでカメラの方へ歩き続け、種が同じ高さで付いてくる。
- **光と色**: 夕方の金、強い逆光、長い影が手前へ伸びる。
- **つなぎ**: #13 のアークの途中から、正面の帰り道へ。#7 の谷を、今度は正面から（行きは横、帰りは正面）。後ろは #15（小屋へ）。
- **参照画像（静止画）で決めるもの**: 犬の大きさ（15%以下）とシルエットの暗さ、種の位置（犬の左）、太陽とアーチの位置。
- **動画で動かすもの**: カメラの後退と犬の歩き（参照動画）、種の付いてくる動き。
- **参照**: キャラクターシート（正面）、#7 の1枚目（場所の見た目）、#12 の最後のコマ（種）、このショットの静止画、参照動画。最後のコマを `frames/` に入れる（#15 の参照）。
- **画像（参照画像用の静止画）**:
  ```
  Image 1 = dog character sheet (identity only). Image 2 = first frame of the earlier valley shot (roots, stream and arch only; ignore its angle and light). Image 3 = the floating seed (look only). Image 4 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. The valley of colossal root bridges at golden hour, seen from a low camera on the main root. [DOG] It walks along the root toward the camera in a front view, small in the frame (about one seventh of the frame height), almost a silhouette, with a golden rim of light on the helmet and ears. [SEED] It floats beside the dog's left side at helmet height, on the right side of the frame. Behind the dog, the root bridge leads back to a distant stone arch with the low sun glowing behind it, backlighting colossal translucent leaves in gold; the thin stream below shines gold. Long shadows toward the camera. 28mm lens. [STYLE] [NEG]
  ```
  訳: 夕方の金色の時間の、巨大な根の橋の谷を、主の根の上の低いカメラから。犬は正面から根の上をカメラの方へ歩き、画面の中で小さく（高さの約7分の1）、ほぼシルエットで、ヘルメットと耳の縁に金色の光。光る種が犬の左側、ヘルメットの高さに浮かぶ（画面の右側）。犬の後ろで根の橋が遠くの石のアーチへ続き、その向こうで低い太陽が光り、巨大な半透明の葉を金色に透かす。下の細い小川が金色に光る。手前へ長い影。28mm。
- **動画（参照動画つき）**:
  ```
  Image 1 = dog character sheet. Image 2 = still of this shot (environment, light and colors). Image 3 = the floating seed (look only). Follow the reference video for all camera and object motion. In the reference video: red = the dog's body and legs, yellow = the dog's head, black = the dog's nose, magenta = the seed, blue-green = the roots and leaves, orange circle = the low sun, light blue = the stream. Leading shot: the camera pulls back along the root at the same speed as the dog, so the dog stays the same size in the frame. [CONST] [DOG] [WALK] It walks toward the camera along the root, almost a silhouette against the low sun; the glowing seed floats along beside its left side at the same height. Golden backlight, long shadows. Warm and gentle. [NEG]
  ```
  訳: 動きはすべて参照動画に従う（赤=犬の胴体と脚、黄=犬の頭、黒=犬の鼻、赤紫=種、青緑=根と葉、橙の円=低い太陽、水色=小川）。リーディングショット。カメラは犬と同じ速さで根の上を後ろへ下がり、犬の大きさは変わらない。一定の速さで、加速も減速もなく、最後のコマまで動き続ける。犬はゆっくり一定の速さで、低い太陽を背にほぼシルエットで、根の上をカメラの方へ歩き続ける。光る種が犬の左側に、同じ高さで付いて漂う。金色の逆光、長い影。暖かくやさしい。

---

### #15（0:46–0:49, 3秒）小川に沿って小屋へ帰る（下がりながら降りる）
- **方式**: F。崩れたら R（Blender A の CAM_15）。
- **構図（始まり）**:
  - 少し高い位置（2.2m）から、上流へ続く小川と岸を見下ろす。小川が右下の手前から奥へ。犬は小屋の側の岸の遠く（x 55%, y 50〜55%、高さ 約5%）を、手前へ歩いてくる。種が犬の左（画面の右）に金色に光る。
  - 左の端: 戸のすきまの暖色の光だけが、x 0〜6% にかかる（小屋の壁の端）。
  - 背景: 巨大植物の暗い青のシルエット、空の低いところに金色の名残。
- **構図（切るとき）**: カメラが下がって降りたので、小屋の正面が左から入り、光る窓が x 約30%（y 50〜58%）に、戸のすきまがその右に見える。犬は x 55% 付近、高さ 約5%のまま（カメラの方が速く下がるので、わずかに小さくなってもよい）。視線は水平に近くなる。
- **カメラ**: 35mm。**pull back + slight crane down**: 後ろ（下流の方）へ下がりながら、少し降りる1本の斜めの動き（3秒で後ろへ約3m、高さ 2.2 → 1.0m）。向きは変えない。窓が画面に入ったところでも止めず、動きの途中で切る。
- **被写体の動き**: 犬は手前へ、ゆっくり一定の速さで歩き続け、種が同じ高さで付いてくる。霧と水面。
- **光と色**: 日没の直後。空の低いところに金色の名残、地上は青く沈み始める。暖色は窓・戸のすきま・種の3つ。窓が入ると、画面に暖色が増える。
- **つなぎ**: #14 の帰り道から、家の前へ。終わりに窓が入り、#16 の「窓の灯る全景」へ。
- **1枚目で決めるもの**: 小川の向き、犬と種の位置と大きさ、左の端の戸の光、空の色の配分。
- **動画で動かすもの**: カメラの後退と降下、犬の歩き、種、霧、水面。小屋（窓）が左から入る。
- **参照**: キャラクターシート、小屋の参照（窓が入ってくるときの形のため。必須）、#4 の最初の方のコマ（小屋の正面）、#12 の最後のコマ（種）、#14 の最後のコマ（種の位置）、Blender の CAM_15 の画（始まりと終わり）。
- **画像**:
  ```
  Image 1 = dog character sheet (identity only). Image 2 = cabin reference (shape, materials, window and door only). Image 3 = the floating seed (look only). Image 4 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. Wide shot just after sunset, from a camera a little above head height looking slightly down along [STREAM], which runs from the lower right foreground away into the distance, reflecting the last gold of the sky. [DOG] It walks toward the camera along the bank on the near side, small in the middle distance, almost a silhouette in the dim light; short grass hides its boots. [SEED] It floats beside the dog's left side at helmet height, on the right side of the dog in the frame. At the very left edge of the frame, the edge of a cabin wall and the warm glow of a half-open door gap. [GIANTS] Their stems are dark blue silhouettes, with a faint golden edge high on the leaves. A band of gold low in the sky fading to blue dusk above. 35mm lens. [STYLE] [NEG]
  ```
  訳: 日没の直後の引き。頭より少し高いカメラから、少し見下ろして小川を見る。小川は右下の手前から奥へ続き、空に残る金色を映す。犬は手前側の岸をカメラの方へ歩き、中ほどの距離に小さく、薄暗い光でほぼシルエット。低い草がブーツを隠す。光る種が犬の左側、ヘルメットの高さに浮かぶ（画面では犬の右）。画面の左の端に、小屋の壁の端と、半分開いた戸のすきまの暖かい光。巨大植物の茎は暗い青のシルエットで、高い葉の縁にだけかすかな金色。空の低いところに金色の帯、上は夕暮れの青。35mm。
- **動画**:
  ```
  [WALK] The dog walks toward the camera along the stream bank, heading home; the glowing seed floats beside its left side at the same height. The camera pulls back and slightly cranes down in one smooth diagonal move, keeping the same direction, so the front of the small cabin slides into the frame from the left and its single warm window comes into view. [CONST] Thin mist drifts low over the water. Just after sunset, gold fading to blue. Only one window. The door stays half open. [KEEP_DOG] [NEG]
  ```
  訳: 犬はゆっくり一定の速さで歩き続ける。犬が小川の岸を手前へ、家へ向かって歩き、光る種が犬の左側に同じ高さで漂う。カメラは向きを変えずに、後ろへ下がりながら少し降りる、1本の滑らかな斜めの動きをし、小さな小屋の正面が左から画面に入って、1つだけの暖かい窓が見えてくる。一定の速さで、加速も減速もなく、最後のコマまで動き続ける。水の上を薄い霧が低く流れる。日没の直後、金色から青へ。窓は1つだけ。戸は半分開いたまま。犬・服・ヘルメットは最初のフレームのまま。

---

### #16（0:49–0:52, 3秒）夕暮れの全景（止まる）
- **方式**: F。Blender A の CAM_16（CAM_02 の1コマ目と同じ）。
- **構図**: #2 の**始まり**と同じ。ちがいは、時間が夕暮れ（地平にごく薄いばら色）、巨大植物がもっと暗い青のシルエットになること、窓の暖色の点が #2 より少しはっきりすること。犬は映らない（もう小屋の中）。
- **カメラ**: CAM_16。static（locked off）。#2 は昇るが、#16 は止まったまま。
- **被写体の動き**: 霧がゆっくり右へ流れ続ける。水面がかすかに光る。
- **光と色**: 夕暮れの青、地平にごく薄いばら色。暖色は窓の点と戸のすきまだけ。
- **つなぎ**: #15 で窓が入った勢いから、止まった全景へ（終盤の休み）。#2 の始まりと同じ画で「帰ってきた」と読める。後ろは #17。
- **1枚目で決めるもの**: #2 の始まりと同じ小屋・小川・巨大植物・遺跡・星。夕暮れの色。
- **動画で動かすもの**: 霧と水面だけ（シネマグラフ）。
- **参照**: #2 の1枚目（編集のもと）。
- **画像（#2 の1枚目の編集）**:
  ```
  This is an edit of Image 1 (the dawn wide shot of the cabin beneath the giant plants). Keep the camera, the cabin, the stream, the giant plants, the distant ruins, the mist, the planet's position and all sizes exactly the same. Change only: the time becomes blue dusk after sunset, with a faint rose tint at the low horizon; the giant plants become deeper blue silhouettes; the window glows warm, slightly brighter than before. Only one window. The door stays half open. [NEG]
  ```
  訳: これは画像1（巨大植物の下の小屋の、夜明けの全景）の編集。カメラ・小屋・小川・巨大植物・遠くの遺跡・霧・星の位置・すべての大きさはそのまま。変えるのは、時間を日没後の夕暮れの青にし、低い地平にごく薄いばら色を入れること。巨大植物をもっと深い青のシルエットにすること。窓は暖かく、前より少し明るく光る。窓は1つだけ。戸は半分開いたまま。
- **動画**:
  ```
  Static camera, locked off. The scene is still; only the thin mist keeps drifting slowly to the right along the ground, and the stream glints faintly. The window glows steadily. Blue dusk. Quiet and vast. [KEEP] [NEG]
  ```
  訳: カメラ固定。画面は静止し、地面の薄い霧だけがゆっくり右へ流れ続け、小川がかすかに光る。窓は同じ明るさで光り続ける。夕暮れの青。静かで広大。

---

### #17（0:52–0:56, 4秒）空いた場所が埋まる（ラックフォーカス）
- **方式**: F。Blender B の CAM_17（位置・向き・レンズは CAM_03 と同じ。ピントだけ動く）。
- **構図（始まり）**: #3 の最後のコマと同じ（ヘルメットが右から入り、空いたくぼみの方を向いている）。ちがいは、窓の外が深い夕暮れの青、空いたくぼみ（x 80%）の真上（y 44%）に種が浮いていること。ピントは棚の種。窓の外はやわらかくぼけ、青い星は窓の右上の丸い青いぼけ。
- **構図（切るとき）**: ピントが窓の外へ移り、巨大植物の茎のシルエットと、窓の右上の青い星がくっきりする。棚と4つの光は暖色の丸いぼけ（並びと色は読める）。
- **カメラ**: CAM_03 と同じ位置・高さ・角度。カメラは動かない。**rack focus**: 0〜約2.5秒はピントを棚の種に置き、種がくぼみに収まったら、約2.5〜4秒で窓の外の青い星へ一定の速さで送る。星にピントが合いきる直前〜直後で切る。
- **被写体の動き**: 種がゆっくりくぼみへ降りて止まる。光が落ち着き、4つの光が並ぶ。その後、ピントが外へ移る。ヘルメットは動かさない。
- **光と色**: 室内の裸電球の暖色、窓の外は深い夕暮れの青。ピントが外へ移ると、画面の主役が暖色（棚）から青（星）へ移る。
- **つなぎ**: #3 と同じ画で、問いの答え。終わりにピントが星へ移り、#18 の「窓の向こうの青い星」を先に指し示す。
- **1枚目で決めるもの**: #3 と同じ棚・おみやげ・窓の枠・ヘルメット・暖色。種の位置（くぼみの真上）。窓の外のぼけ方。
- **動画で動かすもの**: 種（降りて止まる）、ピント（棚 → 窓の外）。
- **参照**: #3 の最後のコマ（編集のもと）、#12 の最後のコマ（種）。**種がくぼみに収まった直後（ピント送りの前）のコマ**を `frames/` に入れる（#18 の参照）。
- **画像（#3 の最後のコマの編集）**:
  ```
  This is an edit of Image 1 (the last frame of the dawn shelf shot). Image 2 = the floating seed (look only). Keep the camera, the shelf board, the three souvenirs, the empty hollow on the right, the aluminum window frame, the out-of-focus helmet at the right edge and the warm interior light exactly the same. Change only: the sky in the window becomes deep blue dusk, with the plant stems as darker silhouettes and the small pale-blue planet still at the window's upper right; the view outside the window is softly out of focus, the planet a soft pale-blue disc; add [SEED] hovering just above the empty hollow on the right, in sharp focus. Only one window. [NEG]
  ```
  訳: これは画像1（夜明けの棚のショットの最後のコマ）の編集。画像2は浮く種（見た目だけ）。カメラ・棚板・おみやげ3つ・右の空いたくぼみ・アルミの窓枠・右端のぼけたヘルメット・室内の暖色はそのまま。変えるのは、窓の空を深い夕暮れの青にし（植物の茎はより暗いシルエット、青い星は窓の右上のまま）、窓の外の景色をやわらかくぼかし（星はやわらかい淡い青の円）、右の空いたくぼみのすぐ上に、ピントの合った浮いている光る種を足すこと。窓は1つだけ。
- **動画**:
  ```
  The glowing seed slowly descends into the empty hollow on the right and settles there; its glow steadies, and now four soft lights sit in a row. Once the seed has settled, a rack focus at a constant speed: the focus shifts from the shelf to the view outside the window, so the shelf and the four lights soften into warm bokeh while the dark plant stems and the small pale-blue planet outside become sharp. The camera does not move. Warm interior, blue dusk outside. The shelf and the three souvenirs keep their shapes. [NEG]
  ```
  訳: 光る種が右の空いたくぼみへゆっくり降りて、そこに収まる。光が落ち着き、4つのやわらかい光が並ぶ。種が収まったら、一定の速さでピント送り。ピントが棚から窓の外へ移り、棚と4つの光は暖色のぼけになり、外の暗い植物の茎と小さな淡い青の星がくっきりする。カメラは動かない。室内は暖色、外は夕暮れの青。棚とおみやげ3つの形は変わらない。

---

### #18（0:56–1:00, 4秒）窓の向こうの青い星（肩越し）
- **方式**: F。Blender B の CAM_18。
- **構図**:
  - 前景: 腰かけ台に座る犬の後ろ姿（ヘルメットの後ろと肩）が右下（x 55〜100%, y 50〜100%）に大きく、やわらかいピント。
  - 中景: 引き違い窓が中央やや左（x 18〜72%, y 20〜55%）。銀色のアルミ枠、2枚のガラス。窓の下の棚に4つの光（y 58〜62%）。
  - 背景（窓の外）: 夕暮れの青い空、巨大植物の茎の暗いシルエット、窓の中の右上に青い星。窓の下の方に小川のかすかな光。
  - 画面の上の端（y 0〜6%）に、裸電球の暖色の光がにじんでもよい。
- **カメラ**: 35mm、犬の頭の高さ（床から約0.8m）、すぐ後ろ。**slow push in**: 窓へ一定の速さで寄り続ける（4秒で約0.3m）。
- **被写体の動き**: カメラの前進が主。犬は頭をゆっくり上げて青い星を見る（わずか。終わりもまだ上げている）。
- **光と色**: 室内の暖色、窓の外の夕暮れの青。少し切ない。
- **つなぎ**: #17 の終わりでピントが合った青い星を、犬の肩越しに見る。後ろは #19（外の踏み台、正面）。尺を詰めるときに抜ける候補。
- **1枚目で決めるもの**: 肩越しの配置、窓と外の景色と星、4つの光の並び（#17 のピント送りの前のコマに合わせる）。
- **動画で動かすもの**: カメラの前進、犬の頭。
- **参照**: キャラクターシート、小物シート（窓）、#17 のピント送りの前のコマ、Blender の CAM_18 の画。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, suit and helmet only). Image 2 = a frame of the shelf shot (the shelf with four lights). Image 3 = Blender layout render (composition and camera only; ignore its flat colors). Ignore anything else. Over-the-shoulder medium shot inside [INTERIOR]. [DOG] It sits on a low bench in the right foreground, seen from behind, the back of its clear dome helmet and its shoulders softly out of focus, facing the single aluminum sliding window at the center left. On the shelf board under the window, four soft lights sit in a row: the glowing leaf fragment, the clear stone, the pearly shell and the golden seed on the far right. Through the window: the blue dusk sky, dark silhouettes of colossal plant stems, a faint glint of the stream below, and the small pale-blue planet at the window's upper right. Warm amber light from a bare bulb above. 35mm lens, camera just behind the dog at its head height. [STYLE] Only one window. [NEG]
  ```
  訳: 小屋の中、肩越しの中景。犬は右手前の低い腰かけ台に後ろ姿で座り、透明なヘルメットの後ろと肩がやわらかくぼける。中央やや左の1つだけのアルミの引き違い窓の方を向く。窓の下の棚板に、4つのやわらかい光（光る葉のかけら、透明な石、真珠色の殻、右端の金色の種）が並ぶ。窓の外は夕暮れの青い空、巨大植物の茎の暗いシルエット、下に小川のかすかな光、窓の右上に青い星。上の裸電球の暖かい光。35mm、犬のすぐ後ろ、頭の高さ。窓は1つだけ。
- **動画**:
  ```
  Slow push in toward the window over the dog's shoulder. [CONST] The dog slowly lifts its head to look at the pale-blue planet, still lifting at the end. Warm interior, blue dusk outside. Quiet, a little wistful. [KEEP_DOG] [NEG]
  ```
  訳: 犬の肩越しに、窓へゆっくり寄る。一定の速さで、加速も減速もなく、最後のコマまで動き続ける。犬はゆっくり頭を上げて青い星を見る。終わりもまだ上げている途中。室内は暖色、外は夕暮れの青。静かで、少し切ない。犬・服・ヘルメットは最初のフレームのまま。

---

### #19（1:00–1:04, 4秒）★ ループの画（#1 と同じ 3/4 正面）
- **方式**: F。Blender A の CAM_01_19（#19 の始まりの画。#1 より少し引いている）。
- **構図**: #1 と同じ配置（犬・戸・窓・屋根・巨大植物・星）。ちがいは、時間が夕暮れ、犬の大きさが始まりで 22%（#1 の始まりより少し小さい）、犬の頭が始まりで空を見上げていること（#1 の終わりと同じ姿勢）。
- **カメラ**: #1 と同じ線の上を、同じ速さで前進。**slow push in**: 4秒で 2.32 → 2.0m（犬は 22% → 25%）。終わりの位置 = #1 の始まりの位置。ループで切っても、前進が同じ速さで続く。
- **被写体の動き**: 座ったまま、見上げていた顔を、ゆっくり右の森（小川の上流）へ水平に下ろしていく（「明日もまた行く」）。ほぼ水平になったところで切る（#1 の始まりの姿勢）。体と足は動かさない。
- **光と色**: 夕暮れの青と、戸のすきまと窓の暖色。#1 と同じ配分。
- **つなぎ**: 最後のコマ（森を水平に見る顔、距離 2.0m）→ #1 の最初のコマ（同じ姿勢、同じ距離）。最後のコマを `frames/` に入れ、#1 の最初のコマと比べる。
- **1枚目で決めるもの**: #1 と同じ配置、夕暮れの色、見上げた頭の姿勢、少し引いた大きさ。
- **動画で動かすもの**: カメラの前進、犬の頭（下げて右へ）、地面の霧。
- **参照**: キャラクターシート（3/4 正面）、#1 の最後のコマ（顔・姿勢の参照）、小屋の参照、Blender の CAM_01_19 の #19 の始まりの画。
- **画像**:
  ```
  Image 1 = dog character sheet (identity, face, suit and helmet only). Image 2 = a frame of the dawn shot of the dog on the step (pose and look only; ignore its light). Image 3 = cabin reference (shape, materials, window and door only). Image 4 = Blender layout render (composition, camera and sizes only; ignore its flat colors). Ignore anything else. [DOG] It sits on the small concrete step just outside the half-open door of [HOUSE], seen from a low camera in a three-quarter front view, its face visible through the clear dome, looking up at the sky toward the upper right. Medium shot, 35mm lens, camera below the dog's head, tilted up. Behind the dog, the warm glowing gap of the half-open door, and the single glowing window to the left of the door. Above the low flat roof, [GIANTS] rise past the top of the frame as dark blue silhouettes. [PLANET] Blue dusk after sunset, a faint rose tint low in the sky, warm light from the door gap rimming the helmet from behind. [STYLE] Only one window. The door stays half open. [NEG]
  ```
  訳: 小屋の半分開いた戸のすぐ外の、小さなコンクリートの踏み台に犬が座る。低いカメラからの 3/4 正面で、ドーム越しに顔が見え、右上の空を見上げている。中景、35mm、犬の頭より低いカメラから見上げる。犬の後ろに暖かく光る半分開いた戸のすきま、戸の左に1つだけの光る窓。低く平らな屋根の上に、巨大植物が暗い青のシルエットで画面の上端を越えてそびえる。右上に青い星。日没後の夕暮れの青、空の低いところにごく薄いばら色、後ろから戸のすきまの暖色がヘルメットの縁に。窓は1つだけ。戸は半分開いたまま。
- **動画**:
  ```
  The dog slowly lowers its head from the sky and turns it level toward the far forest on the right of the frame; its body and paws stay still. Slow push in toward the dog's face. [CONST] Thin mist drifts slowly over the moss. Blue dusk, warm glow from the door behind the dog. Calm, loopable. [KEEP_DOG] Only one window. The door stays half open. [NEG]
  ```
  訳: 犬がゆっくり頭を空から下げて、画面の右の遠い森へ水平に向ける。体と足は動かない。犬の顔へゆっくり寄る。一定の速さで、加速も減速もなく、最後のコマまで動き続ける。苔の上を薄い霧がゆっくり流れる。夕暮れの青、犬の後ろの戸から暖かい光。静かで、ループできる。犬・服・ヘルメットは最初のフレームのまま。窓は1つだけ。戸は半分開いたまま。

---

## 6. 生成の順番

1. **確認**（生成の前）: 使うモデルの入力制約（最初のフレームと参照動画を同時に使えるか、最短の長さと刻み、縦横比）を `models_explore` の `get` で確認する。使う秒数が2〜3秒のショットが多いので、最短の長さで生成し、途中を切り出す前提で見積もる。visual-generator が見積りを出し、ユーザーの承認を得る。
2. **参照画像**: 犬のキャラクターシート（正面・3/4 正面の顔を特に）→ 小屋の参照（3面）→ 小物シート。できたらすぐドライブの `assets/` へ。
3. **Blender の構図**: 4-1 の表に合わせて作り直す（シーン A → B → C → D）。補間はリニア。各カメラの画を書き出し、#4・#5・#6・#13・#14 の参照動画を書き出す（#2・#7・#10・#15 は予備）。CAM_02 と CAM_16、CAM_03 と CAM_17 は、それぞれ1コマ目が同じ画になることを確かめる。CAM_01_19 は、#19 の終わりと #1 の始まりが同じ位置になることを確かめる。`.blend` はドライブの `blend/`、書き出しは `renders/` へ。古い書き出しは「旧」と分かるようにする。
4. **各ショットの1枚目・参照画像用の静止画**（依存の順）:
   - #1 → #19（#1 の動画の最後のコマを参照）／ #2 → #16（#2 の1枚目の編集）
   - #3、#7、#8、#9、#10、#11
   - #4・#5・#6・#13・#14 の静止画（#5 は #4 の動画の後でもよい。#13・#14 は種の見た目が決まった後で直してよい）
   - #12（#11 の動画の後）、#15（#12・#14 の動画の後）、#17（#3 の動画の後）、#18（#17 の動画の後）
5. **動画**: 36秒の短縮版（8章）に使うショットを先に作る。
   - 第1陣（短縮版）: #1、#2、#3、#4、#7、#9、#11、#13、#15、#17、#19
     - 依存: #1 の動画 → #19 の1枚目。#3 の動画 → #17 の1枚目。#12 の最後のコマが #13・#15・#17 の種の参照なので、**#12 を第1陣の #11 の直後に入れる**（短縮版では使わないが、種の基準のため）。#15 の種の位置は、#14 がなければ #12 の最後のコマと 1-6 の決まりで合わせる。
   - 第2陣: #5、#6、#8、#10、#12（第1陣で済んでいなければ）、#14、#16、#18
   - 各動画のコマで、次に参照するもの（#1・#3・#11・#12・#14・#19 の最後のコマ、#4 の最初の方のコマ、#7 の1枚目、#17 のピント送りの前のコマ）は、取り出したらすぐ `frames/` へ。
6. **編集**: 各動画の始まりの約0.3〜0.5秒と終わりの減速した部分を除き、動きの途中から使う秒数を取り出す（0-4）。
7. **ループの確認**: #19 の最後のコマと #1 の最初のコマを並べ、大きさ・色・頭の向きを比べる。違えば編集で合わせる。
8. 生成した画像・動画の URL、job ID、ファイル名、ドライブのリンクは、visual-generator が `04-assets.md` と作品リポジトリの `shots/` に残す。

---

## 7. 崩れやすいショットと予備案

| 順位 | # | 崩れ方の予想 | 予備案 |
|---|---|---|---|
| 1 | #4・#6・#14（**正面から歩く**） | 脚の数や動きが崩れる（正面は脚が4本とも見えやすい）。すべるように進む。犬がカメラに近づいて大きくなる（カメラが下がらない）。止まる・向きを変える。#4 は戸が開け閉めされる・戸から出てくる動作を足す。#6 はカメラが低いので脚がいちばん目立つ。#14 は種が犬の右へ移る | 前提: 犬は画面の15%以下、Blender の参照動画が必須（R）。(1) 参照動画の速さを下げる（3秒で1m）。(2) 犬をさらに小さく（10%）、足先を隠すもの（苔・シダ・逆光）を強める。#6 はカメラを 0.15 → 0.3m に上げ、シダを手前に増やす。(3) **正面をやめて 3/4 正面か横からにする**（カメラの位置を犬の進む向きから30〜60度ずらす。動きはそのまま後ろへ下がる）。(4) 最後の手段: 歩きを省き、立って前を見ている犬へカメラがゆっくり寄る画にする |
| 2 | #8・#12（**顔の寄り**） | ヘルメット越しの顔がゆがむ、目が増える・左右で違う、柴犬に見えない、映り込みが増えて顔が隠れる。#12 は種が顔に重なる・ガラスの中に入る・ぶつかる | 前提: キャラクターシートの正面・3/4 正面を必ず渡す。(1) 映り込みを「1つだけ」と書き直し、光を弱める。(2) **正面をやめて 3/4 か横顔にする**（#12 は種を犬の左の少し前に止める）。(3) #12 は犬の目の動きの文を消し、種の動きだけにする。(4) #8 は尺を詰めるときに抜く |
| 3 | #13（**アーク**） | 回る間に広間の形が描き変わる。犬の顔が角度とともに別の犬になる・画面から出る。種がカメラに付いてくる・渦を巻く・横へ流れる。残る種が犬の右へ移る・消える。回る量が大きすぎる・速すぎる | (1) 回る量を約20度に減らす（見上げの増加はなくす）。(2) 参照動画の種を10粒前後に減らし、残りは光の柱の中の光の粒で量感を出す。(3) 始まりを 3/4 正面でなく横から（顔の角度の変化を小さく）。(4) カメラを固定にして、種がのぼる動きだけにする |
| 4 | #2（**クレーン**） | 昇らずに前へ寄る。昇りながら勝手にティルトする。速すぎる（飛び上がる）。小屋の形が変わる・窓が増える。巨大植物が描き変わる | (1) R 方式（CAM_02 の参照動画）。(2) 上昇を短くする（「わずかに昇る」）。(3) static に戻す（`Static camera, locked off.` に置き換え、`[CONST]` を消す。#16 と同じ作りになり、行きと帰りの対比はなくなる）。1枚目は #16 のもとなので、どの案でも1枚目は作り直さない |
| 5 | #15（**下がりながら降りる**） | 窓が入ってこない・小屋の形が変わる・窓が2つになる。カメラが前へ進む・回る。種が離れる。暗すぎる | (1) R 方式（CAM_15 の参照動画と、小屋の参照）。(2) 1枚目に、窓を始めから左の端に半分入れておく（入ってくる量を小さく）。(3) 降りる動きをやめ、後ろへ下がるだけにする。(4) static に戻し、前の版の「窓の灯る小屋の前を犬が帰る」固定の画にする |
| 6 | #5・#7・#10（**横移動と手前の流れ**） | 手前の草・根・柱が形を変える・増える・止まる・逆に流れる。犬が画面の中で前後に動く。犬が手前の物に隠れたまま出てこない | (1) R 方式（参照動画）。(2) 手前の物を減らす（#10 は柱1本だけ）、ぼけを強める。(3) 手前の物を外し、カメラだけ横に動く画にする。(4) 最後の手段: カメラ固定で、犬が画面を横切る画 |
| 7 | #17（**ピント送り**） | 種が跳ねる・消える・くぼみの外に止まる。ピントが途中で戻る・送りが速い・ズームや前進が起きる。外の景色が描き変わる・星が増える。ぼけた棚の光の数が変わる | (1) 1枚目で種をくぼみのすぐ上に置き直す。(2) ピント送りをやめて static に戻す（星は #18 で見せる）。(3) 最後の手段: 種がくぼみに収まった静止画を作り、光だけ明滅させる |
| 8 | #11（**POV**） | ヘルメットの縁が太く・暗くなる。顔・鼻・前足が入る。上下に弾む。種の形が変わる | (1) ヘルメットの縁の文を消し、ふつうの POV にする。(2) カメラを固定にして、種の明滅だけにする |
| 9 | #1・#9・#19（**座った ★ への前進**） | 顔がゆがむ、寄るにつれて別の犬になる。#9 はアーチの形が変わる。#19 → #1 で大きさがずれる | (1) 前進の量を半分にする。(2) 3/4 を横顔寄りにする。(3) ループのずれは、編集で #19 の終わりを少し拡大・縮小して合わせる |
| 10 | 小屋の外の画（#1・#2・#4・#15・#16・#19） | 窓が増える、戸が閉まる・全開になる、看板・番号・室外機・配管が付く、事務所のような姿になる、巨大植物との比が崩れる | 全プロンプトに「Only one window. The door stays half open.」と `[HOUSE]` の付けないもの。編集のもと（#2 → #16）と小屋の参照を使う。事務所っぽくなるときは、壁の苔と古び方を少し強める |
| 11 | #3 | ヘルメットの形が変わる・顔が出てくる・おみやげが動く。窓が2つに見える | ヘルメットの動きを「ほんの少し入る」にする。崩れたら、ヘルメットなしで棚だけの固定の画にする |

- **動きの途中で切る、の崩れ**: モデルが終わりで勝手に減速する・止まることがある。まず `[CONST]` を入れ直し、生成を長くして、減速の前で切る（0-4）。それでも止まるときは、参照動画（リニア補間）を渡す R 方式に切り替える。
- **カメラを動かしたショットの共通の決まり**: 崩れたら、まずカメラの動きの量を半分にする。それでもだめなら static に戻す（カメラの文を `Static camera, locked off.` に置き換え、`[CONST]` を消す）。カメラと被写体の両方が崩れたときは、先にカメラを止めて、被写体の動きが直るかを見る。
- 作り直しの余裕は、正面の歩き（#4・#6・#14）、顔の寄り（#8・#12）、#13・#2・#15・#17 を2回目が要る前提で、9本で見ておくとよい。

---

## 8. 36秒の短縮版

長尺の並びを使い、各ショットの使う秒数を決めた（追加の生成なし）。動きの途中で切るので、どのショットも長尺より短く取り出してよい。

| 順 | # | 使う秒数 | 中身 | カメラ |
|---|---|---|---|---|
| 1 | #1 | 3.0 | ★ フック（踏み台、見上げる） | 前進 |
| 2 | #2 | 3.0 | 遠くからの全景 | クレーンアップ |
| 3 | #3 | 3.0 | 空いた場所（問い） | 固定 |
| 4 | #4 | 3.0 | ★ 戸の前から出てくる | 後退（リーディング） |
| 5 | #7 | 3.5 | 根の橋の谷を、横から | 横移動 |
| 6 | #9 | 3.0 | ★ 遺跡の入口（内側から） | 前進 |
| 7 | #11 | 3.0 | 光る種を見つける | POV の前進 |
| 8 | #13 | 5.0 | ★ 山（のぼる種） | アーク |
| 9 | #15 | 3.0 | 小屋へ帰る（窓が入る） | 後退＋降下 |
| 10 | #17 | 3.5 | 空いた場所が埋まる（答え） | ピント送り |
| 11 | #19 | 3.0 | ★ ループの画 | 前進 |
| | | **36.0** | | |

- 色の流れ: 夜明けの青（#1〜#4）→ 昼の青緑（#7）→ 遺跡の琥珀（#9・#11・#13）→ 日没直後の金と青（#15）→ 室内の暖色と夕暮れの青（#17・#19）。長尺と同じ順。
- ★ は5つ（#1・#4・#9・#13・#19）。
- つなぎの注意: #4 → #7 は小川沿いと森の底を飛ばすが、#7 の根の下にも小川が流れているので、同じ流れをたどったと読める。#13 → #15 は帰り道の谷（#14）を飛ばすが、#15 で種が犬のそばにいるので、持ち帰ったと分かる。#12 を抜くので、#13 の残る種は「#11 で見つけた種」と読める。
- 切り方の注意: #3 は4秒のうち、ヘルメットが入ってくる途中の3秒。#17 は種が降り始めた途中から3.5秒（種が収まる → ピント送り、の両方を入れる）。#19 → #1 のループは、#19 の終わりを削らない（前進の位置が #1 の始まりと合うように）。
- カメラのリズム: 固定は #3 だけで、#9 → #11 が「前進」で隣り合う（#10 を抜くため）。忙しく、または単調に見えたら、#9 を #10（横移動）に差し替える（★ は1つ減る）。
- ループの仕組み（#19 → #1）は、長尺と同じ。
