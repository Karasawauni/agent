# 01-research: 犬・動物が主役のSNS縦型ショート（実写・AI生成）市場調査

- 調査日: 2026-11-29
- 範囲: 犬・動物を主役にした縦型ショート全般（実写・AI生成の両方）。主な公開先は Instagram Reels。比較として TikTok / YouTube Shorts にも触れる。特定の企画（宇宙服の犬）には絞らない。企画の背景は「8. 企画への示唆」でだけ使う。
- 深さ: 徹底（WebSearch 50回、WebFetch 3回はすべて失敗、Higgsfield の閲覧ツール2回）。段階1（広く）→段階2（上位3型の深掘り）→段階3（検証）の順に行った。
- 台本は書かない。クレジットを消費するツールは使っていない。
- 前回版（同じファイルの旧版）と `output/20261120-instagram/01-research.md` を読み、使える部分は引き継いだ。引き継いだ主張は今回、再検索で突き合わせた。旧版の誤りは本文で訂正した（4章、7章）。

### 調べた問い
1. 2025〜2026年に、犬・動物の縦型ショートで伸びている型は何か（実写とAI生成で分けて）。
2. 誰が見ていて、なぜ保存・シェア（DM送信）するのか。
3. AI生成の動物動画に、視聴者はどう反応しているか（面白がる、騙されて怒る、AI疲れ）。
4. 主な競合（実写ペット、AI動物、AIシネマ系）は、尺・冒頭・反応がどう違うか。
5. Reels の AI開示と音源の規約は今どうなっているか。TikTok / Shorts とはどう違うか。

### 調査の制約（先に読む）
- WebFetch は `virlo.ai`、`www.tomsguide.com`、`help.instagram.com` の3つで名前解決に失敗した（このセッションで許可されたネットワークの外）。案内に従い、ほかのサイトの取得は試していない。このため、**公式ヘルプを含め、すべて検索結果の要約が根拠**になっている。ルールどおり、公式由来の情報も「報告あり（公式本文は未確認）」に留めた。
- Instagram / TikTok の動画本体・再生数・コメント欄は、ログインが必要で取得不可。数値はすべて記事やベンダーが報じたもの。
- 「確認済み」は、自分でツールの一次データを読んだ1件だけ（Higgsfield の Viral プリセット一覧）。
- 根拠の強さ: 確認済み = 公式本文か一次データを自分で読んだ / 報告あり = 二次情報か検索要約 / 推測 = 自分の推論（根拠を一言添える）。

---

## 1. 領域の全体像（段階1）
動物ショートを8つの系統に分け、AI生成との相性を評価した。相性の評価は推測（AI動画の一般的な得手不得手と、競合の傾向から判断）。◎良 ○可 △難

| 系統 | 主な制作 | 破綻しにくさ | 制作コスト | 量産性 | 流行の根拠 |
|---|---|---|---|---|---|
| a. 実写の日常・リアクション（帰宅時の反応など） | 実写 | — | ◎ | ○ | 報告あり（ねとらぼ 2026-09 の柴犬の事例など） |
| b. POV・アフレコ（犬の気持ちの代弁） | 実写＋AI音声 | ○ | ◎ | ◎ | 報告あり（ペット系ガイド。単独の根拠にしない） |
| c. 無言のエステティック・ループ・まとめ | 実写中心 | ○ | ○ | ○ | 報告あり（Virlo のTikTok分析。ベンダー） |
| d. 突飛な設定×映画品質（猫忍者、オリンピック飛び込み） | AI | ○（単体カットなら） | ○ | ◎ | 報告あり（Picsart、Tom's Guide、TechRadar） |
| e. 偽リアル（監視カメラ風・ドキュメンタリー風） | AI | ◎（暗くて粗い絵は欠点が隠れる） | ◎ | ◎ | 報告あり（Lead Stories、GovTech） |
| f. 擬人化ストーリー・連作ミニドラマ | AI | △（一貫性が難所） | △ | ○ | 報告あり（SCMP、CGTN。中国中心） |
| g. ブレインロット・合成生物（伊語風ナレーション） | AI | ◎ | ◎ | ◎ | 報告あり（ベンダー記事）。推奨しない |
| h. ピクサー風3Dのかわいい動物短編 | AI | ○ | ○ | ○ | 報告あり（alici.ai の事例分析） |

段階2で深掘りした上位3つ: **d（突飛な設定×映画品質）**、**c（無言のエステティック・ループ）**、**f/h（物語を持つ動物短編）**。e は再生数が最も大きいが、騙しで批判されるため「避けるべき点」として扱った。

---

## 2. 流行している型・フォーマット（5個）

### 型1. 突飛な設定を、本物の映画のように撮る（AI）
- 猫忍者、消防士猫、オリンピック飛び込みをする犬・猫など。「ありえない前提」と「映画のような写実」の落差が、スクロールを止める理由とされる。【報告あり】
  - Picsart: 猫忍者のリールが300万再生・16.8万いいね。写実が強いほど「え、これAI？」の反応が強い。ただしツール販売会社の記事で、数字はInstagram上で未確認。https://picsart.com/blog/ai-cat-ninja-video-trend/
  - Tom's Guide: 普通のペット動画に見えて、どこかおかしい二度見の効果。猫なら多少の破綻も「猫らしさ」として許される。本文は取得不可で、検索要約のみ。https://www.tomsguide.com/ai/ai-image-video/ai-cat-videos-are-suddenly-everywhere-heres-why-the-internet-cant-stop-watching
  - TechRadar: 2025年6月、Hailuo 02 で作られた「犬のオリンピック飛び込み」が、猫版に続いて拡散した（1年以上前の情報）。https://www.techradar.com/computing/artificial-intelligence/now-its-dogs-doing-olympic-diving-in-the-next-ai-video-craze-to-sweep-the-internet-from-the-veo-3-rival-hailuo-02
- 2つの独立した媒体（Picsart と Tom's Guide）が同じ理由を挙げている。ただし、どちらも本文は未読。
- 傾向として、内容は**アクション・コメディ寄り**が多い。静かな作品の事例は見つからなかった（→ 6章の空白）。

### 型2. 無言のエステティック・ループ・まとめ（実写中心）
- Virlo の分析（TikTok のペット動画、2026年10〜11月）では、上位10%で最も多い型が「無言のエステティック」で21.4%（全体では9.3%）。最も上位に偏る型は「まとめ」（全体3.5% → 上位10% では8.4%）。冒頭のフックは「衝撃的な一言」が最も当たりやすい（37.7%）。【報告あり（ベンダー独自の分類。ページ本文は取得不可）】https://virlo.ai/tiktok-ideas/pets
- 雪を見ている猫のような短いループ動画が、Shorts と Reels で大きく伸びているとの記述。【報告あり（ベンダー）】https://www.anijam.ai/blog/youtube-shorts-trends/
- 注意: これは TikTok のデータで、Reels の型別データは取得不可。2つの情報源はどちらもベンダー。

### 型3. 物語を持つ動物短編（AIの擬人化ドラマ、ピクサー風3D）
- 中国では、AIの猫ドラマ（いじめられた茶トラ猫が建設作業員として成功する話など）の1本が約1.5億再生。82話の茶トラ猫の職場ドラマなど、連作が多い。【報告あり（SCMP、Tech360、CGTN。プラットフォーム名は記事で不明）】https://www.scmp.com/news/people-culture/article/3313925/chinas-ai-generated-pet-dramas-take-internet-storm-one-amassing-100-million-views / https://news.cgtn.com/news/2026-03-20/AI-Influence-Pet-and-fruit-microdramas-take-the-internet-by-storm-1LEUvn7BBOE/index.html
- Instagram では、セリフなしで表情と身振りだけで見せる、かわいい動物のピクサー風短編（jack_arpit）が180万いいね・6,000コメントと報告されている。【報告あり（alici.ai の分析。商用サイトで、数字は未確認）】https://alici.ai/formulas/media/jack-arpit/cbe16b10-0fbf-5d50-8f7d-c0b990304e20-jack-arpit-cute-animal-peekaboo-ai-animation

### 型4. 偽リアル（監視カメラ風・自然ドキュメンタリー風）（AI）
- トランポリンで跳ねるウサギの「監視カメラ映像」が TikTok で2億回超の再生。暗視の粗い絵がAIの欠点を隠す。ヒョウと猫の玄関カメラ風（Veo 3、12秒）は Instagram で1週間に1.2億回再生（再生数は1社のみの報道）。【報告あり】https://leadstories.com/hoax-alert/2025/07/fact-check-bunnies-trampoline-video.html / https://www.govtech.com/question-of-the-day/what-genre-of-fake-ai-videos-is-currently-fooling-the-internet / https://tech.az/en/posts/veo-3-generated-videos-go-viral-on-social-media-5417 / https://leadstories.com/hoax-alert/2025/07/fact-check-video-of-cat-riding-leopard-does-not-document-real-life-scene.html
- 架空の生物が出てくるAIの「自然ドキュメンタリー」も、Instagram と TikTok に広がっている（Notebookcheck 2026-05）。1日1本投稿するチャンネルもある（Defector）。【報告あり】https://www.notebookcheck.net/Instagram-and-TikTok-AI-generated-nature-documentaries-are-becoming-an-issue.1294910.0.html
- **再生数は最大級だが、騙しとして批判の中心にある型**（→ 7章）。

### 型5. 実写の関係性・リアクション、POV・アフレコ
- 10歳の柴犬「福」が家族の帰宅に反応するTikTok動画（2026年9月）が521万回再生。【報告あり（ねとらぼ）】https://nlab.itmedia.co.jp/cont/articles/4013656/
- 2026年10月20日〜11月10日に TikTok で最も再生されたペット動画は、ハスキーのアカウントの2,170万回。【報告あり（Virlo。本文は取得不可）】https://virlo.ai/tiktok-ideas/pets
- POV（犬の目線）、犬の気持ちのアフレコ、文字入れは定番。アフレコは15秒以内がよいとの助言。【報告あり（ペット系ガイド。単独の根拠にしない）】https://dogsbestlife.com/dog-fun/dog-instagram-star/
- AIへの不信が強まり、**本物の犬の芸までAIと疑われる**ようになっている。実写の価値が相対的に上がっている。【報告あり（Lead Stories 2026-03 ほか）】https://leadstories.com/hoax-alert/2026/03/fact-check-dogs-choose-humans-videos-are-fake.html

### 尺の目安
- ペット動画は7〜30秒が多く、特に面白い・反応系で有利との助言。【報告あり（単一ガイド）】https://fluxnote.io/blog/instagram-reels-strategy-for-pets-creators-in-2026
- Reels 全体では、15秒未満は完走が強く、15〜30秒は視聴あたりの反応が最も高いとの分析。一方で、ブランドの980万本を見た分析では、45〜60秒の反応率が最も高い（0.35%）。情報源で結論が割れ、動物ジャンル別のデータはない。【報告あり（ベンダー。食い違いあり）】https://www.socialinsider.io/blog/instagram-reels-length/ / https://www.revid.ai/blog/how-long-should-reel-be

---

## 3. 視聴者像（誰が、なぜ見て、保存・シェアするか）

| 観点 | 内容 | 強さ | 出典 |
|---|---|---|---|
| 出会い方 | 多くの人は猫動画を探して見ていない。4人に3人が、ネットを使う中でたまたま出会う（2015年の研究。古い） | 報告あり | https://fortune.com/2015/06/19/internet-cat-videos/ |
| 見る動機 | 気分の調整。見た後に元気になり、不安・悲しさが減ったと答えた（自己申告の調査）。よく見るのは、協調的・不安を感じやすい・内気な人、飼い主 | 報告あり | https://www.sciencenews.org/blog/scicurious/guilty-pleasure-funny-cat-videos |
| 見る動機 | 動物動画をよく見る人ほど孤独感が低い傾向（相関） | 報告あり | https://pmc.ncbi.nlm.nih.gov/articles/PMC12427423 |
| シェアの理由 | 「デジタルの小石渡し」。相手の好みに合わせた動物の投稿を送ると、相手をよく知っていることが示せ、関係が近づく（Concordia大学ほか、Journal of Consumer Research） | 報告あり | https://www.sciencefocus.com/news/sharing-animal-pictures-relationships |
| シェアと推薦 | Reels の推薦で、DMで送られた割合（sends per reach）は最も重要な指標の一つ、とMosseriが発言。視聴時間、いいね率と並ぶ。「送信はいいねの3〜5倍の重み」という数字は出典不明で不採用 | 報告あり（2つの二次情報で一致） | https://www.searchenginejournal.com/instagram-algorithm-shift-why-sends-matter-more-than-ever/521389/ / https://www.socialpilot.co/blog/instagram-reels-algorithm |
| 年代 | Z世代・ミレニアル世代の飼い主は、ペットを「子ども」と見る傾向が強く、Instagram・YouTube でペット動画を見る。X世代以上は Facebook 中心（2020年の業界調査。古い） | 報告あり | https://segmanta.com/blog/cat-videos-the-not-so-guilty-pleasure/ |
| 年代 | ペットのSNS投稿のために物を買う人は Z世代47%、ミレニアル40%（LendingTree、2021年。古い）。2026年版の調査は見つからなかった | 報告あり | https://news.yahoo.com/survey-says-nearly-half-millennials-214259441.html |
| 子ども | 子どもや科学の知識が少ない人は、AIの動物映像を本物と受け取りやすいと研究者が警告 | 報告あり | https://petapixel.com/2025/12/02/study-finds-ai-wildlife-videos-creates-a-disconnect-between-people-and-animals |

まとめ（推測。上の根拠から）:
- 主な視聴者は、動物を探していない「通りすがり」。だから冒頭の1カットで止める必要がある。
- 見る理由は「気分の回復・癒し」。シェアする理由は「この人が好きそうだから送る」。送られやすいのは、相手の顔が浮かぶ動画（犬好きの友人、柴犬好きの家族、SF好き）。
- 保存の理由について、直接のデータは取得不可。壁紙や「あとで見返したい映像美」が保存されやすいと考えるが、推測にとどまる。

---

## 4. 競合の比較表
動画本体は取得不可。数値は記事が報じたもので、プラットフォーム上では未確認。尺・冒頭で「取得不可」としたものは、記事に記述がなかった。

| 事例 / URL | 型 | 尺 | 冒頭の見せ方 | 反応（報道値） | AI生成か |
|---|---|---|---|---|---|
| AI猫忍者（Picsart の解説） https://picsart.com/blog/ai-cat-ninja-video-trend/ | 型1 突飛×映画 | 15秒以下と推定（使用モデル Seedance 2.0 の上限が15秒と記載） | 最初のコマでAIと名乗らず、映画の一場面として始める | 300万再生・16.8万いいね（ベンダー） | AI |
| 犬のオリンピック飛び込み（Hailuo 02、2025-06） https://www.techradar.com/computing/artificial-intelligence/now-its-dogs-doing-olympic-diving-in-the-next-ai-video-craze-to-sweep-the-internet-from-the-veo-3-rival-hailuo-02 | 型1 突飛×映画（スポーツ中継パロディ） | 取得不可 | 取得不可（中継風の構図と推測） | 猫版は TikTok で7,000万再生超、犬版は7,900万再生と、どちらもベンダーの報告 | AI |
| ウサギのトランポリン（2025-07） https://leadstories.com/hoax-alert/2025/07/fact-check-bunnies-trampoline-video.html | 型4 偽リアル（監視カメラ） | 短い（秒数は取得不可） | 夜間の暗視カメラ風、固定カメラ | TikTok で2億回超・2,500万いいね。「初めてAIに騙された」の声 | AI（本物と偽って拡散） |
| ヒョウと猫の玄関カメラ（Veo 3、2025-07） https://tech.az/en/posts/veo-3-generated-videos-go-viral-on-social-media-5417 | 型4 偽リアル | 12秒 | 玄関の防犯カメラ風 | Instagram で1週間に1.2億回（1社のみ） | AI（Veo の透かしあり） |
| AI犬のいたずら（ソファに水をまく） https://www.aol.com/ai-videos-let-dog-chaotic-141126266.html | 型1 寄り（日常×ありえない行動） | 取得不可 | 取得不可 | Instagram で660万回超・14.1万いいね | AI |
| jack_arpit「いないいないばあ」 https://alici.ai/formulas/media/jack-arpit/cbe16b10-0fbf-5d50-8f7d-c0b990304e20-jack-arpit-cute-animal-peekaboo-ai-animation | 型3 ピクサー風短編（セリフなし） | 取得不可 | 赤ちゃん動物の顔と表情 | Instagram で180万いいね・6,000コメント（商用サイトの分析） | AI（Higgsfield などを使用と記載） |
| 中国のAI猫ドラマ（Ansheng） https://www.scmp.com/news/people-culture/article/3313925/chinas-ai-generated-pet-dramas-take-internet-storm-one-amassing-100-million-views | 型3 擬人化ドラマ（逆転劇） | 取得不可 | 取得不可 | 約1.5億回（プラットフォーム名は不明） | AI |
| 柴犬 福（TikTok @happinessboy0104） https://nlab.itmedia.co.jp/cont/articles/4013656/ | 型5 実写リアクション | 取得不可 | 家族の帰宅への反応 | 521万回（2026-09の投稿） | 実写 |
| 宇宙飛行士×家庭の場面（Higgsfield Seedance 2.0、X） https://digg.com/ai/41ao534a | 型1 寄り（宇宙×家庭の落差） | 取得不可 | 取得不可 | 「感情に響く」と「質が低い・退屈」に割れた（見えた反応35件のみ） | AI |
| Magic Hour「Zero-G Space Pup」テンプレ（前回版から） https://magichour.ai/templates/details/cmukxhb2i00dji201pu0jm1dl-zero-g-space-pup | 型1（無重力の宇宙犬） | 7秒 | 陽気な無重力 | 投稿ではなくツールのテンプレで、反応なし | AI |
| Xylos（異星の植物世界のAI実験映画、前回版から） https://contra.com/p/2FYRQ3YN-xylos-the-garden-of-mutant-echoes | AIシネマ（動物の主人公はいない） | 取得不可 | 取得不可 | 取得不可 | AI（Kling、Hailuo） |

表から読み取れること（推測）:
- AIの動物動画で大きく伸びているのは「コメディ・アクション」と「偽リアル」。**静かで壮大な、リアル調の動物作品は表に1件もない**。
- 宇宙×動物は、ツールのテンプレ（陽気）と、X上の反応が割れた1件だけ。題材は既にあるが、定番の勝ちパターンはまだない。
- 異星の世界観のAI映画はあるが、動物が主人公ではない。

前回版からの訂正: 偽の救助動画の数字（1,022本・5.72億回再生）は、World Animal Protection が参加した SMACC の報告書（**2024年10月公開で、1年以上前**）のもの。前回版は2026年の数字のように読めたので、日付を明記した（7章）。

---

## 5. コメント・反応の傾向（特にAI生成の動物動画）
コメント欄の本体は取得不可。以下は記事が紹介した反応と調査結果。

### 肯定的な反応
- 「初めてAIに騙された」と面白がる声。家族が騙されたのを笑う声。【報告あり】https://www.aol.com/video-bunnies-jumping-trampoline-went-191609062.html
- 猫なら多少の破綻も「猫らしさ」として許される、という指摘。【報告あり（Tom's Guide の検索要約）】
- 宇宙飛行士×家庭の場面は「創造的で感情に響く」と評価された（一方で否定的な声もあり。標本は小さい）。【報告あり】https://digg.com/ai/41ao534a
- Mosseri は「AIだという理由だけで、AIコンテンツの到達を絞ってはいない」と発言（週次のQ&A）。【報告あり（Social Media Today と NetInfluencer で一致）】https://socialmediatoday.com/news/instagram-chief-says-stronger-ai-slop-prevention-is-needed/833416

### 否定的な反応
- **騙された怒り**: アヒルのAI動画を見て、動物に同情し、人に怒り、コメント欄で偽物と知って「怒りを煽られた」と書いた記者。シェルターに犬を手放す高齢女性のAI動画には、6.27万いいね・約4,000コメントが付き、多くが施設に憤った。施設は「100%偽物」と声明（Willamette Week 2026-09-08）。【報告あり】https://wweek.com/culture/2026/09/08/that-video-of-an-older-woman-surrendering-her-dog-to-the-oregon-humane-society-is-ai-slop
- **真偽の確認**: 双頭のクマの動画には、Grok に「これは本物？」と尋ねるコメントが並んだ。【報告あり】
- **本物まで疑われる**: 才能ある実際の犬の芸までAIと疑われる。日本でも、AIへの嫌悪から人の作品まで「AIでは」と疑われる、との分析。【報告あり】https://leadstories.com/hoax-alert/2026/03/fact-check-dogs-choose-humans-videos-are-fake.html / https://www.sbbit.jp/article/cont1/185532
- **大切なものを壊される感覚**: Defector（2026-06-10）は「AI動物動画は、ネットに残った数少ない良いものを壊している」と論評。友人から送られる動物動画は好きだが、AIのものには文脈がない、と書く。【報告あり（本文の一部のみ）】https://www.defector.com/ai-animal-videos-are-ruining-one-of-the-internets-last-good-things
- **野生動物の理解をゆがめる**: コルドバ大学の研究（Conservation Biology）や、Euronews（2026-07-21）が報道。【報告あり】https://www.euronews.com/2026/07/21/fabricated-ai-animal-videos-are-distorting-how-we-see-wildlife-researchers-warn

### 調査データ（AI生成コンテンツ全般。動物に限らない）
- 韓国の Opensurvey（2026-09、YouTube・Instagram・TikTok の利用者900人）: 85.6%がAIコンテンツの表示を求め、54.1%が「絶対に必要」。AIコンテンツを「新しい」と感じる人は9.6%、「不自然・ぎこちない」は49.9%。【報告あり（Korea Herald と Korea Times で一致。韓国の調査）】https://www.koreatimes.co.kr/southkorea/society/20260926/8-in-10-korean-social-media-users-want-ai-content-labels-citing-distrust / https://biz.heraldcorp.com/article/10884867
- 米国の Clutch（2026-08、601人）: 約9割が、AI生成コンテンツは開示すべきと回答。【報告あり（マーケティング系）】https://clutch.co/resources/ai-social-media-report
- AIの開示を見ると「手間をかけていない」と感じて、本物らしさが下がる。ただし、作り手自身の具体的な説明を添えると、この効果は和らぐ（Journal of Consumer Research）。【報告あり】https://ssir.org/articles/entry/ai-disclosures-social-media-disengagement

### 傾向のまとめ（推測。上の報告から）
- 怒りの原因は「AIであること」より「本物だと信じさせて感情を動かしたこと」。明らかにフィクションの設定は、騙しの批判を受けにくい。
- 「AIだから手抜き」と見られるのが次のリスク。制作の工夫（世界観、構図、音）が見えると、開示の不利が減る。
- 動物ジャンルに絞ったコメントの肯定・否定の比率は取得不可。

---

## 6. 差別化の空白（すべて推測。根拠を一言ずつ添える）
1. **静かで壮大な、リアル調の動物作品**。根拠: 4章の表で、伸びているAI動物動画はコメディ・アクション・偽リアルばかり。静かな作品は、ピクサー風の可愛い系（jack_arpit）しか見つからなかった。
2. **明らかにフィクションと分かる写実**。根拠: 偽リアル型は再生数が大きいが、騙しとして批判されている（5章）。異星のように「ありえない」と一目で分かる舞台なら、写実の驚き（型1）を使いつつ、騙しの批判を避けられる。
3. **動物が主人公の異星SF**。根拠: 異星世界のAI映画（Xylos など）は人間か、主人公のいない作品。宇宙の犬は陽気なテンプレ（Zero-G Space Pup）だけ。
4. **シリーズとして続く世界観**。根拠: 中国のAI猫ドラマは連作で累計再生を伸ばしている（型3）。Instagram で、同じ動物キャラの静かな連作を続ける事例は見つからなかった。ただし Instagram 内の検索ができておらず、見落としの可能性がある。
5. **無言のエステティック型をAIで作る**。根拠: TikTok のペット上位で無言のエステティックが多い（型2）が、これは主に実写。AIで同じ型を作る事例は見つからなかった。

---

## 7. 避けるべき点（規約・権利・AI開示・炎上リスク）

### 7-1. Reels の AI開示
いずれも公式ヘルプの本文は読めていない（`help.instagram.com` が取得不可）。複数の二次情報で突き合わせたが、**確認済みにはしていない**。

| 内容 | 強さ | 出典 |
|---|---|---|
| 写実的な動画、または写実的な音声を、デジタルで生成・改変した投稿には、AIの表示が必要。表示しないと罰則がありうる | 報告あり（Instagram ヘルプと Meta ヘルプの検索要約、Meta の2024-02の発表、TechCrunch が一致） | https://help.instagram.com/761121959519495 / https://www.meta.com/en-gb/help/artificial-intelligence/1783222608822690/ / https://about.fb.com/news/2024/02/labeling-ai-generated-images-on-facebook-instagram-and-threads/ |
| 投稿時の操作は「AIで作成とラベル付け（Label as made with AI）」の切り替え。ガイドによっては「AIラベルを追加」と書かれ、現在のUIの文言は不明 | 報告あり（文言が食い違う） | 同上 / https://www.alphr.com/steps-to-label-your-content-as-ai-on-instagram |
| 表示の名前は「Made with AI」から「AI info」に変更された（2024-07）。AIで編集しただけの投稿では、表示が投稿のメニューに移った（2024-09） | 報告あり（TechCrunch と PetaPixel で一致。古い情報） | https://techcrunch.com/2024/07/01/meta-changes-its-label-from-made-with-ai-to-ai-info-to-indicate-use-of-ai-in-photos / https://petapixel.com/2024/09/13/instagram-is-changing-how-it-labels-ai-content-again/ |
| Meta は C2PA・IPTC の情報で自動検出もするが、動画・音声は自己申告に頼っている。監督委員会は2026年、罰則の基準を公表するよう求めた（＝基準は未公表の可能性） | 報告あり | https://www.oversightboard.com/wp-content/uploads/2026/05/913936534338092.pdf |
| プロフィール単位の「AI-generated profile」（2026-08-31に改称）は、AI生成の「人物」を前面に出すアカウントが対象。AIツールを使うだけの作り手は対象外。表示しないと推薦が制限される。**動物キャラのアカウントが対象かは、どの記事にも書かれていない** | 報告あり（TechCrunch、Instagram クリエイターブログの要約など） | https://techcrunch.com/2026/08/31/instagram-puts-new-limits-on-undisclosed-ai-profiles/ / https://creators.instagram.com/blog/ai-generated-profile-label |

- 本作のようなリアル調のAI動画は、表示が必要な「写実的な動画」に当たる可能性が高い。【推測。ヘルプの例が「写実的な動画」だから】
- Picsart は「伸びる作品は最初のコマでAIと名乗らない」と書いている。これは画面内の文字の話で、**投稿のAI表示を省いてよいという意味ではない**。表示は必ず付ける。【推測（規約との整理）】
- 比較: TikTok は写実的なAIコンテンツに表示を義務づけ、C2PA の情報があると自動で表示する。2025年11月から、おすすめに出るAIコンテンツの量を視聴者が減らせる設定を試している（2026-03時点でも試験中）。YouTube は写実的な合成コンテンツの開示を義務づけ、Shorts では動画の上に表示が出る。開示だけでは推薦や収益化に影響しない。【報告あり】https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content / https://techcrunch.com/2025/11/18/tiktok-now-lets-you-choose-how-much-ai-generated-content-you-want-to-see/ / https://support.google.com/youtube/answer/14328491 / https://blog.youtube/news-and-events/improving-ai-labels-viewers-creators/
  - TikTok に転用すると、この設定で減らされた視聴者には届きにくくなる可能性がある。【推測】

### 7-2. Reels の音源
いずれも公式本文は未確認。

| 内容 | 強さ | 出典 |
|---|---|---|
| Instagram のライセンス音源は非商用の利用が前提。一部の事業用アカウントや投稿の種類では、音楽ライブラリが使えない。地域によっても使えない | 報告あり（公式ヘルプの検索要約と、Adobe のガイドで一致） | https://help.instagram.com/ipad-app/402084904469945 / https://helpx.adobe.com/premiere/mobile/add-audio/personal-versus-commercial-music-use.html |
| 代わりに Meta の Sound Collection（ロイヤリティフリー、商用可）を使える。**使えるのは Meta のサービス内だけ**で、TikTok・YouTube には持ち出せない | 報告あり（公式ヘルプの検索要約とベンダー記事。曲数「1.4万」は未検証） | 同上 / https://www.lilachbullock.com/meta-sound-collection/ |
| 商用かどうかは、アカウントの種類より使い方で決まる、との解説（企業の宣伝や案件なら商用）。法律上の「商用アカウント」の定義はない | 報告あり（音源販売会社と法律事務所。前者は利害あり） | https://www.foximusic.com/blog/instagram-reels-music-copyright-legal-guide/ / https://www.osborneclarke.com/insights/use-music-social-media-platforms-what-businesses-and-creators-need-know-about-usage |
| 「10秒までなら安全」のようなルールはない | 報告あり（ベンダー） | 同上 |
| AI生成音楽の Instagram での扱い | 取得不可 | — |

### 7-3. 内容のリスク
1. **本物と誤解させる見せ方**（監視カメラ風、ドキュメンタリー風、ニュース風）。偽リアル型は最も伸びるが、最も批判される（5章）。
2. **偽の救助、捨てられる、苦しむ、死ぬ動物の描写**。SMACC は6週間で偽の救助動画を1,022本集め、合計5.72億回再生、その52%が Facebook・Instagram だった（**2024年10月の報告で古い**）。Meta は2023年から、演出された救助動画を禁止している。【報告あり（World Animal Protection と二次報道で一致）】https://worldanimalprotection.org/latest/news/fake-animal-rescues
3. **動物の苦しみを想起させる演出**。動物動画を見た人の45.8%が「動物の苦しみはよく見て分かる」と回答した（Animals 誌、2024年）。視聴者はそこに敏感。【報告あり】https://faunalytics.org/are-animal-videos-comedy-or-tragedy/
4. **量産・テンプレ化**。YouTube は2026年1月、AIスロップ系の16チャンネル（登録者合計3,500万）を削除した。同じAIテンプレを使い回すアカウント群をまとめて削除する仕組みもある。Instagram も、意味のある加工のない転載をおすすめから外す（2026-04、前回の調査）。【報告あり】https://tubefilter.com/2026/01/29/youtube-ai-slop-channel-crackdown-bans/ / https://fstoppers.com/artificial-intelligence/how-google-machine-terminated-130000-ai-slop-youtube-channels-six-months-903645
5. **他者の権利**。実在の組織のロゴ（NASA、JAXA など）、有名な犬ミームの実在の犬、他者のAI作品の構図や、透かし付き素材の再利用は避ける（前回版を引き継ぎ。推測を含む）。
6. **ブレインロット・グロ系との混同**。量産感のある編集や合成生物は、批判の文脈に入る（前回の調査）。

---

## 8. 企画への示唆（3行）
1. 伸びている「突飛な設定×映画品質」の型に乗りつつ、競合がほぼいない「静かで壮大なリアル調」を軸にする。異星という一目でフィクションと分かる舞台が、偽リアル型の騙し批判を避ける盾にもなる（推測）。
2. 冒頭は、探していない通りすがりを止める「小さな柴犬×巨大な異星」の1カットにする。「柴犬好き・SF好きの誰かに送りたくなる」（DMの送信が推薦の指標）ことを狙い、捨て犬・危機・死を連想させる切なさは避ける。
3. 投稿には必ずAIの表示を付け、キャプションで世界観や制作の工夫を自分の言葉で説明する（手抜きと見られる不利を和らげる）。音源は Sound Collection か権利が明確な音源にし、他の SNS へ転用するときは差し替える。

---

## 付録A. 調べたクエリと採否
WebSearch（50回）
1. pet video trends Instagram Reels 2026: 一部採用（7〜30秒）。音源で到達20〜30%増の数字は出典不明で不採用
2. AI generated animal videos viral 2026 TikTok Reels: 採用（全体像、偽リアル）
3. dog content TikTok trend 2026 most viewed format: 採用（Virlo の型の割合）。SEO 系ページは不採用
4. animal videos YouTube Shorts trend 2026 AI: 一部採用（ループ）。ベンダーの主張は参考扱い
5. Virlo pet TikTok silent aesthetic compilation top 10% formats hooks: 採用（型2）
6. AI cat videos going viral why absurd premise cinematic Mashable: 採用（型1の理由）
7. "AI animal" videos fake surveillance camera trend doorbell cam viral: 採用（型4）
8. AI-generated nature documentaries Instagram TikTok fictional animals problem 2026: 採用（型4、批判）
9. pet content audience demographics Gen Z millennials why share animal videos study: 採用（視聴者像）。古いデータは明記
10. why people share cute animal videos research DM sends stress relief: 採用（シェアの理由）
11. Instagram Reels ranking signals sends per reach Mosseri 2026 shares: 採用（DM送信）。3〜5倍の重みは不採用
12. Shiba Inu viral account Instagram 2026 Reels: 不採用（古い、暗号資産の宣伝が中心）
13. AI astronaut cat OR dog cinematic video viral millions views: 一部採用（宇宙×家庭の反応）
14. AI動物 動画 バズ 2026 リール: 一部採用（雑さは許されない、の指摘）。ツールの宣伝が中心
15. 柴犬 ショート動画 人気 アカウント 2026: 採用（柴犬 福）
16. dog POV voiceover talking dog videos trend Reels TikTok 2026: 一部採用（POV・アフレコ）。単独の根拠にしない
17. AI animal video comments reaction "this is AI" viewers angry deceived study 2026: 採用（5章）
18. survey people dislike AI generated content social media 2026 disclosure trust animals: 採用（調査データ）
19. Defector "AI animal videos are ruining..." : 採用（論評）
20. China AI pet drama cat videos Douyin 100 million views: 採用（型3）。プラットフォーム名の食い違いを明記
21. Veo 3 OR Sora 2 dog video viral Instagram millions views 2026: 採用（犬のいたずら、ヒョウと猫）
22. AI short film animal protagonist cinematic Instagram creator wordless emotional viral: 採用（jack_arpit）
23. tiny animal giant world AI video trend miniature kitten puppy viral: 一致する型なし（小人の世界・巨大ペットのみ）。空白の根拠として使用
24. 癒し 動物動画 ショート 無言 Vlog 人気 理由 保存: 不採用（保存のデータなし）
25. Meta Instagram "AI info" label 2026 update photorealistic video disclose requirement: 採用（7-1）
26. Instagram AI label how to add "Add AI label" Reels advanced settings help: 採用（UI文言の食い違い）
27. TikTok AI-generated content label policy 2026 realistic must label C2PA: 採用（比較）
28. YouTube Shorts altered or synthetic content disclosure 2026 ...: 採用（比較）
29. Meta "Made with AI" vs "AI info" label change July 2024 ...: 採用（名前の変遷）
30. Instagram AI-generated profile label animal character accounts ...: 採用（動物キャラは不明、を確認）
31. Instagram Reels music licensing rules 2026 creator account vs business account ...: 採用（7-2）
32. Meta Sound Collection commercial use Instagram Reels ...: 採用（Meta 内限定）
33. AI dogs Olympic diving Hailuo 02 viral views: 採用（競合表）。再生数はベンダー値
34. AI giant pet video trend Sora 2 cinematic massive dog city views: 一部採用（巨大ペットの型）。Sora が2026-04-26で終了という記述は単一情報源のため不採用（要確認）
35. jack_arpit AI animation cute animal Instagram likes case study: 採用（競合表）
36. fake animal rescue videos AI Social Media Animal Cruelty Coalition 2026 Meta: 採用（7-3）。前回版の数字の出所を見直すきっかけ
37. World Animal Protection fake animal rescues report number of videos views: 採用（数字と2024-10の日付を確認）
38. TikTok AI-generated content slider see less AI feed Manage topics 2026: 採用（比較）
39. Instagram option see less AI content feed 2026 Mosseri AI slop: 採用（Instagram に同様の設定は見つからず、Mosseri の発言）
40. Higgsfield astronaut domestic scenes AI video reactions Digg: 採用（反応が割れた。標本は小さい）
41. Mosseri "do not throttle the reach of AI content" Q&A: 採用（2つの情報源で一致）
42. Opensurvey 2026 social media trend report AI content label 86% Korea: 採用（85.6%を2紙で確認）
43. AI leopard cat home security camera Veo 3 Instagram 120 million views: 一部採用（偽物であることは確認。再生数は1社のみ）
44. AI cat ninja reel 3 million views trend Seedance cinematic cats Instagram: 一部採用（300万はベンダーのみ。「最初のコマでAIと名乗らない」の記述）
45. Meta labeling AI content C2PA IPTC detect penalties ...: 採用（罰則、監督委員会）
46. YouTube 2026 AI slop channels terminated inauthentic content ...: 採用（7-3）
47. AI 犬 動画 炎上 OR 批判 リアル 偽物 2026: 採用（本物まで疑われる）。日本の炎上事例は見つからず
48. AI sci-fi alien world short film Instagram Reels viral 2026 ...: 一部採用（異星のAI映画は人間中心）。Reels の再生数はなし
49. LendingTree pet social media account survey 2026 Gen Z millennials: 採用（2021年のデータと明記）。2026年版は見つからず
50. Instagram Reels ideal length 2026 data completion rate under 30 seconds study: 採用（尺の目安。食い違いを明記）

WebFetch（3回、すべて名前解決に失敗）: virlo.ai、www.tomsguide.com、help.instagram.com。

Higgsfield `get_presets`（source=viral、読み取りのみ、クレジット消費なし）: 「dog」で1件（Skatedog: ダックスフントをスケートボード代わりに乗るコメディ系エフェクト）、「animal」で0件。流行エフェクトの観点では、犬・動物の専用エフェクトはほぼないことを確認した。`tiktok_music_trending` は TikTok アカウントの connector_id が必要なうえ、Reels の音源調査にはならないため使っていない。

## 付録B. 根拠の件数
- 確認済み: 1件（Higgsfield の Viral プリセット一覧を自分で確認）
- 報告あり: 57件（2章 13、3章 8、4章の表 11、5章 12、7章 13。前回版から引き継いで再確認したものを含む。1章の表の「流行の根拠」欄は2章と重なるため数えていない）
- 推測: 17件（1章の相性評価 1、3章のまとめ 3、4章の読み取り 3、5章のまとめ 2、6章の空白 5、7章 3）
- 公式本文を直接読めたものは0件。公式ヘルプ由来の規約は、すべて「報告あり（公式本文は未確認）」。

## 付録C. ユーザーに依頼する情報
1. **ネットワーク許可の追加**: `help.instagram.com`、`www.meta.com`、`creators.instagram.com`、`transparency.meta.com`、`www.tomsguide.com`、`virlo.ai` を、このセッションのネットワーク設定で許可してほしい。AI開示と音源の公式本文を読み、「確認済み」に引き上げるため。
2. **投稿画面のスクリーンショット**: Instagram でリールを投稿する直前の画面（詳細設定を含む）にある、AI表示の切り替えの文言と位置。UIの文言が情報源で食い違っているため。
3. **プロフィール設定のスクリーンショット**: 「AI-generated profile」の項目と、その説明文。動物キャラのアカウントが対象になるかを判断するため。
4. **競合の実データ（3件以上、日付入り）**: Instagram で「AI dog」「AI animal cinematic」「#shibainu」「#aiart dog」を検索し、静かな・映画風のAI動物リールがあれば、URL、再生数、いいね数、コメントの上位10件のスクリーンショット。Instagram 内の検索ができず、6章の空白が見落としの可能性を含むため。
5. **音源**: 使う予定のアカウントの種類（個人・クリエイター・ビジネス）と、そのアカウントの音楽ライブラリで「Sound Collection」の環境音・シネマティック系の曲が出るかのスクリーンショット。商用の制限を判断するため。
6. **他の SNS への転用の予定**: TikTok・Shorts にも出すかどうか。音源の差し替えと、TikTok のAI量の設定の影響を考える必要があるため。
