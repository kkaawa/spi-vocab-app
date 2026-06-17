import { useState, useEffect, useRef } from "react";

const vocabData = {
  二字熟語: [
    { word: "幹旋", reading: "あっせん", meaning: "間に入って両者をうまくとりもつこと", example: "労働争議の解決に向けて、第三者が幹旋に入った。" },
    { word: "委細", reading: "いさい", meaning: "詳しいこと", example: "委細については、後日書面でご連絡いたします。" },
    { word: "現", reading: "うつつ", meaning: "この世に現に存在しているもの・現実", example: "彼は夢か現かわからないほど美しい景色に見とれた。" },
    { word: "営々", reading: "えいえい", meaning: "せっせと一生懸命に働くさま", example: "彼女は営々と努力を重ね、ついに夢を実現させた。" },
    { word: "英断", reading: "えいだん", meaning: "思い切りがよく決すること・優れた決断", example: "社長の英断により、会社は危機を乗り越えることができた。" },
    { word: "英知", reading: "えいち", meaning: "深遠な道理を知りうる優れた知恵", example: "人類の英知を結集して、この難問を解決しよう。" },
    { word: "会得", reading: "えとく", meaning: "物事の意味・本質などを理解し、悟ること", example: "長年の修行でその技を会得した職人は、後進を丁寧に指導した。" },
    { word: "沿革", reading: "えんかく", meaning: "物事の移り変わり", example: "この学校の沿革を調べると、百年以上の歴史があることがわかった。" },
    { word: "邂逅", reading: "かいこう", meaning: "思いがけなく会うこと・めぐりあい", example: "旅先での邂逅が、後の生涯の友との出会いになった。" },
    { word: "懐柔", reading: "かいじゅう", meaning: "上手く手なずけ従わせること", example: "交渉相手を懐柔するために、先方の要求を一部受け入れた。" },
    { word: "瓦解", reading: "がかい", meaning: "組織的な物事の一部が壊れて、それによって全体がこわれること", example: "内部の裏切りにより、組織は一夜にして瓦解した。" },
    { word: "佳境", reading: "かきょう", meaning: "興味深い場面・おもしろい所", example: "物語がいよいよ佳境に入り、読者は目が離せなくなった。" },
    { word: "過分", reading: "かぶん", meaning: "程度や限度を超えた様", example: "過分なお褒めの言葉をいただき、恐縮しております。" },
    { word: "甘受", reading: "かんじゅ", meaning: "甘んじて受けること", example: "自分の選択の結果を甘受する覚悟ができている。" },
    { word: "看破", reading: "かんぱ", meaning: "物事の本質や真相を見抜くこと", example: "探偵は容疑者の嘘をすぐに看破した。" },
    { word: "気鋭", reading: "きえい", meaning: "意気込みが鋭い事", example: "気鋭の若手研究者がこの分野で注目を集めている。" },
    { word: "機知", reading: "きち", meaning: "その場に応じてとっさに働く鋭い知恵", example: "彼の機知に富んだ返答が場の空気を和ませた。" },
    { word: "義憤", reading: "ぎふん", meaning: "道にはずれたことに対して発する怒り", example: "不正を見て義憤にかられた彼は、内部告発を決意した。" },
    { word: "恭順", reading: "きょうじゅん", meaning: "命令につつしんで従う態度をとること", example: "部下は上司の指示に恭順の意を示した。" },
    { word: "暁通", reading: "ぎょうつう", meaning: "すみずみまで知り尽くしていること", example: "彼は古典文学に暁通しており、どんな質問にも答えられる。" },
    { word: "金言", reading: "きんげん", meaning: "模範となるような優れた格言", example: "「継続は力なり」という金言を胸に、毎日練習を続けた。" },
    { word: "迎合", reading: "げいごう", meaning: "自分の考えを曲げても、他人の意に従って気にいられるようにすること", example: "大衆に迎合するだけの政治家に未来を任せることはできない。" },
    { word: "見識", reading: "けんしき", meaning: "物事を正しく判断する優れた考え方", example: "豊かな見識を持つ彼女の意見は、いつも的を射ている。" },
    { word: "言質", reading: "げんち", meaning: "あとで証拠となる約束の言葉", example: "契約前に言質を取っておくことが重要だ。" },
    { word: "顧慮", reading: "こりょ", meaning: "考慮に入れて心遣いをすること・気づかうこと", example: "周囲への影響を顧慮した上で、慎重に判断を下した。" },
    { word: "猜疑", reading: "さいぎ", meaning: "ねたみ疑うこと", example: "猜疑心の強い彼は、誰のことも信用しようとしなかった。" },
    { word: "再三", reading: "さいさん", meaning: "たびたび、何度も", example: "再三の警告にもかかわらず、彼は規則を破り続けた。" },
    { word: "斯界", reading: "しかい", meaning: "この社会・その道の専門の社会・この方面", example: "彼は斯界の第一人者として広く知られている。" },
    { word: "桎梏", reading: "しっこく", meaning: "人々を手かせ足かせのように縛るもの", example: "旧来の慣習という桎梏から解放されるために、改革が必要だ。" },
    { word: "釈然", reading: "しゃくぜん", meaning: "疑い・恨みなどが消えて心が晴れ晴れするさま", example: "詳しい説明を聞いて、ようやく釈然とした気持ちになれた。" },
    { word: "垂涎", reading: "すいぜん", meaning: "よだれが垂れるほどの欲・ある物を手に入れたいと強く思うこと", example: "垂涎の的だった名車をついに手に入れた。" },
    { word: "趨勢", reading: "すうせい", meaning: "物事が進んでいく勢い", example: "時代の趨勢を読み、いち早くデジタル化に取り組んだ。" },
    { word: "席捲", reading: "せっけん", meaning: "はげしい勢いで、自分の勢力範囲をひろげること", example: "その新商品は発売後すぐに市場を席捲した。" },
    { word: "僭越", reading: "せんえつ", meaning: "自分の身分や資格を越えて、出過ぎたことをすること", example: "僭越ながら、一言申し上げてもよろしいでしょうか。" },
    { word: "断腸", reading: "だんちょう", meaning: "はらわたがちぎれるほど、非常に悲しいこと", example: "愛犬を失った断腸の思いは、言葉では言い表せない。" },
    { word: "耽読", reading: "たんどく", meaning: "夢中になって読みふけること", example: "休日は図書館にこもり、推理小説を耽読して過ごした。" },
    { word: "鳥瞰", reading: "ちょうかん", meaning: "高い所から広い範囲を見下ろすこと", example: "山頂から鳥瞰すると、街全体が箱庭のように見えた。" },
    { word: "跳梁", reading: "ちょうりょう", meaning: "跳ね回ること・転じて好ましくないものがのさばってはびこること", example: "詐欺師が跳梁するこの時代、情報リテラシーが重要だ。" },
    { word: "逓減", reading: "ていげん", meaning: "しだいに減ること・だんだんに減らすこと", example: "経費を逓減させながら、利益を確保する計画を立てた。" },
    { word: "獰悪", reading: "どうあく", meaning: "性質が乱暴で荒っぽいこと・凶悪", example: "獰悪な表情で脅してくる相手に、毅然と立ち向かった。" },
    { word: "透徹", reading: "とうてつ", meaning: "澄んで濁りのないこと・筋が通っていてすみずみまではっきりしていること", example: "透徹した論理で相手の主張の矛盾をついた。" },
    { word: "督励", reading: "とくれい", meaning: "監督し、励ますこと", example: "監督は選手を日々督励し、チームのレベルを上げた。" },
    { word: "罷免", reading: "ひめん", meaning: "職をやめさせること・免職", example: "不祥事が発覚し、大臣は罷免される事態となった。" },
    { word: "敷延", reading: "ふえん", meaning: "意味や趣旨をおし広げて説明すること", example: "基本概念を敷延して、より分かりやすく説明してください。" },
    { word: "不憫", reading: "ふびん", meaning: "かわいそうで哀れむべきこと", example: "親を早くに亡くした子供たちを不憫に思い、支援を決めた。" },
    { word: "粉飾", reading: "ふんしょく", meaning: "立派にみせかけること・事実を偽って飾ること", example: "粉飾決算が発覚し、経営陣は法的責任を問われた。" },
    { word: "奔流", reading: "ほんりゅう", meaning: "勢いの激しい流れ", example: "春の雪解け水が奔流となって谷を流れ下った。" },
    { word: "雄飛", reading: "ゆうひ", meaning: "勇ましく盛んに活動すること", example: "海外市場への雄飛を目指して、語学の勉強に励んでいる。" },
    { word: "落伍", reading: "らくご", meaning: "仲間・集団の列から遅れ、ついて行けなくなること", example: "過酷な訓練についていけず、落伍者が続出した。" },
    { word: "流布", reading: "るふ", meaning: "世間に広まること", example: "根拠のないうわさが流布して、会社の信頼を傷つけた。" },
    { word: "励行", reading: "れいこう", meaning: "決めたことをその通りに実行すること", example: "健康のために早起きを励行することにした。" },
    { word: "憐憫", reading: "れんびん", meaning: "不憫に思うこと・哀れみの気持ち", example: "苦しむ人々への憐憫の気持ちから、ボランティア活動を始めた。" },
    { word: "狼狽", reading: "ろうばい", meaning: "うろたえ騒ぐこと・あわてふためくこと", example: "突然の事故に狼狽した彼は、冷静な判断ができなかった。" },
    { word: "老練", reading: "ろうれん", meaning: "多く経験を積んで、物事に慣れ巧みであること", example: "老練な交渉人が出てきて、問題をあっという間に解決した。" },
    { word: "吹聴", reading: "ふいちょう", meaning: "言いふらすこと", example: "彼は自分の手柄を方々で吹聴して回った。" },
    { word: "符号", reading: "ふごう", meaning: "二つのものが一致すること", example: "証言と防犯カメラの映像が符号し、容疑者が特定された。" },
    { word: "披瀝", reading: "ひれき", meaning: "心の中を打ち明けること", example: "彼は長年の思いを披瀝し、会場は静まり返った。" },
    { word: "困憊", reading: "こんぱい", meaning: "非常に疲れること", example: "連日の残業で困憊した社員たちは、休暇を切望していた。" },
    { word: "比肩", reading: "ひけん", meaning: "肩を並べること・同等であること", example: "彼女の実力は世界トップに比肩するほどだ。" },
    { word: "伝播", reading: "でんぱ", meaning: "広まり伝わること", example: "SNSを通じて情報が瞬時に伝播する時代になった。" },
    { word: "躍如", reading: "やくじょ", meaning: "いきいきと現れるさま", example: "彼の才能が躍如として発揮され、観客を魅了した。" },
    { word: "折衷", reading: "せっちゅう", meaning: "異なるものをうまく取り合わせること", example: "双方の意見を折衷した案が採用された。" },
    { word: "尊大", reading: "そんだい", meaning: "他人を見下すような態度をとること", example: "尊大な態度では、部下の信頼は得られない。" },
    { word: "昵懇", reading: "じっこん", meaning: "親しくつきあうこと・間柄が親しいこと", example: "彼とは学生時代から昵懇の仲だ。" },
    { word: "打診", reading: "だしん", meaning: "相手の意向を確かめること", example: "転職の打診を受け、真剣に考えることにした。" },
    { word: "漸次", reading: "ぜんじ", meaning: "次第に・だんだん", example: "景気は漸次回復の兆しを見せている。" },
    { word: "狡猾", reading: "こうかつ", meaning: "悪賢くてずるいこと", example: "狡猾な手口で消費者を騙す業者が後を絶たない。" },
    { word: "詭弁", reading: "きべん", meaning: "一見もっともらしいが、実際には誤っている議論", example: "彼の主張は詭弁に過ぎず、誰も納得しなかった。" },
    { word: "消長", reading: "しょうちょう", meaning: "盛んになることと衰えること", example: "企業の消長は、時代の変化と密接に関わっている。" },
    { word: "卑近", reading: "ひきん", meaning: "身近でわかりやすいこと", example: "卑近な例を挙げて説明することで、理解が深まった。" },
    { word: "承服", reading: "しょうふく", meaning: "納得して従うこと", example: "この条件には承服しかねると、交渉は難航した。" },
    { word: "奸智", reading: "かんち", meaning: "悪賢い知恵", example: "奸智を巡らせて利益を得ようとする者には気をつけよ。" },
    { word: "更迭", reading: "こうてつ", meaning: "役職などの人事を入れ替えること", example: "失態を犯した大臣が更迭され、新しい人事が発表された。" },
    { word: "至言", reading: "しげん", meaning: "最も適切な言葉・卓越した意見", example: "「時は金なり」とはまさに至言だと感じる。" },
    { word: "腐心", reading: "ふしん", meaning: "ある目的のために心を悩ませ努力すること", example: "解決策を見つけようと腐心した結果、名案が浮かんだ。" },
    { word: "傀儡", reading: "かいらい", meaning: "他人の操り人形として行動する者", example: "彼は傀儡に過ぎず、実権は別の人物が握っていた。" },
    { word: "伍する", reading: "ごする", meaning: "同等の地位や立場に並ぶこと", example: "世界の強豪と伍するためには、さらなる鍛錬が必要だ。" },
    { word: "脆弱", reading: "ぜいじゃく", meaning: "もろくて弱いこと", example: "セキュリティの脆弱な部分を早急に補強する必要がある。" },
    { word: "呵責", reading: "かしゃく", meaning: "厳しく責めること", example: "良心の呵責に耐えかねて、彼は真実を告白した。" },
    { word: "悉皆", reading: "しっかい", meaning: "残らずすべて", example: "問題点を悉皆洗い出し、改善策を練った。" },
    { word: "老成", reading: "ろうせい", meaning: "年齢に比して成熟し経験豊富であること", example: "彼は若いのに老成した判断力を持っている。" },
    { word: "忖度", reading: "そんたく", meaning: "他人の心中や意図を推し量ること", example: "上司の意向を忖度するばかりでは、本質的な問題は解決しない。" },
    { word: "軋轢", reading: "あつれき", meaning: "人間関係における摩擦や衝突", example: "部署間の軋轢が激化し、プロジェクトが停滞した。" },
    { word: "進言", reading: "しんげん", meaning: "目上の人に対して意見や提案を申し述べること", example: "部下は勇気を持って社長に進言した。" },
    { word: "杞憂", reading: "きゆう", meaning: "心配しないでいいことを心配すること・とりこし苦労", example: "試験に落ちるかもという不安は、全くの杞憂に終わった。" },
    { word: "私淑", reading: "ししゅく", meaning: "密かにその人を師として敬い模範として学ぶこと", example: "彼はその哲学者に私淑し、著書を繰り返し読んだ。" },
    { word: "出色", reading: "しゅっしょく", meaning: "他よりも際立って優れていること", example: "今回の作品は出色の出来栄えで、高い評価を得た。" },
    { word: "崇高", reading: "すうこう", meaning: "高貴で気高いこと", example: "彼女の崇高な精神に、多くの人が感動した。" },
    { word: "斟酌", reading: "しんしゃく", meaning: "相手の事情や心情を考慮すること", example: "事情を斟酌した上で、処分を軽くすることにした。" },
    { word: "逡巡", reading: "しゅんじゅん", meaning: "決断できずに迷うこと", example: "彼は逡巡した末、転職を決意した。" },
    { word: "漸進", reading: "ぜんしん", meaning: "段階的に進むこと", example: "漸進的な改革が、長期的には最も効果的だった。" },
    { word: "遺憾", reading: "いかん", meaning: "物事が思い通りにいかず残念に思うこと", example: "今回の結果は非常に遺憾であり、再発防止に努めます。" },
    { word: "暫定", reading: "ざんてい", meaning: "一時的に決めること", example: "暫定的な措置として、テレワークを導入することにした。" },
    { word: "堅持", reading: "けんじ", meaning: "固く守り続けること", example: "彼は自分の信念を堅持し、圧力に屈しなかった。" },
    { word: "啓蒙", reading: "けいもう", meaning: "知識を広めて無知を啓発すること", example: "市民への啓蒙活動が、環境意識の向上につながった。" },
    { word: "煩雑", reading: "はんざつ", meaning: "込み入っていて面倒なこと", example: "手続きが煩雑で、多くの市民が手を焼いていた。" },
    { word: "試金石", reading: "しきんせき", meaning: "物事の価値や能力を判断する基準", example: "この試合が彼の実力を測る試金石となった。" },
    { word: "端緒", reading: "たんしょ", meaning: "物事の始まりやきっかけ", example: "一通のメールが事件解決の端緒となった。" },
    { word: "権化", reading: "ごんげ", meaning: "ある特性を極端に具現化した人や物", example: "彼はまさに誠実さの権化のような人物だ。" },
    { word: "淘汰", reading: "とうた", meaning: "良いものを残し悪いものを排除すること", example: "競争による淘汰が、業界全体の質を高める。" },
    { word: "譲歩", reading: "じょうほ", meaning: "自分の意見を引き込め相手に譲ること", example: "双方が譲歩し、ようやく合意に達した。" },
    { word: "猶予", reading: "ゆうよ", meaning: "決定や実行を先延ばしすること", example: "返済の猶予を求めて、銀行に相談した。" },
    { word: "克明", reading: "こくめい", meaning: "細かいところまで丁寧であること", example: "彼は出来事を克明に記録し続けていた。" },
    { word: "凡庸", reading: "ぼんよう", meaning: "特に優れても劣ってもいないこと", example: "凡庸な才能でも、努力で道は開けると信じている。" },
    { word: "軽率", reading: "けいそつ", meaning: "深く考えずに行動すること", example: "軽率な発言が誤解を招き、謝罪する羽目になった。" },
    { word: "卓越", reading: "たくえつ", meaning: "他よりも優れていること", example: "卓越した技術力が、この会社の強みだ。" },
    { word: "補完", reading: "ほかん", meaning: "足りない部分を補い完全にすること", example: "二人はお互いの弱点を補完し合うよいパートナーだ。" },
    { word: "陳腐", reading: "ちんぷ", meaning: "古くさくてありふれていること", example: "陳腐なアイデアでは、競争に勝てない。" },
    { word: "風刺", reading: "ふうし", meaning: "社会や人物の欠点を遠回しに批判すること", example: "その小説は政治を風刺した内容で話題になった。" },
    { word: "已然", reading: "いぜん", meaning: "既に起こっていること", example: "問題は已然として存在しており、早急な対処が必要だ。" },
    { word: "慟哭", reading: "どうこく", meaning: "声をあげて激しく泣くこと", example: "訃報を聞いた彼は、その場で慟哭した。" },
    { word: "闊達", reading: "かったつ", meaning: "度量が大きく物事にこだわらず心のままに行動するさま", example: "闊達な人柄の彼は、誰からも慕われていた。" },
    { word: "謬見", reading: "びゅうけん", meaning: "まちがった考えや見解", example: "根拠のない謬見を広めることは、社会に害をなす。" },
    { word: "標榜", reading: "ひょうぼう", meaning: "主義・主張などを公然に表すこと", example: "革新を標榜する候補者が当選した。" },
    { word: "符合", reading: "ふごう", meaning: "完全に一致すること", example: "二つの証言が符合し、事件の全容が明らかになった。" },
    { word: "泰然", reading: "たいぜん", meaning: "落ち着いていて物事に動じない様子", example: "どんな緊急事態でも、彼は泰然として対応した。" },
    { word: "直言", reading: "ちょくげん", meaning: "自分の考えを遠慮せずいうこと", example: "彼は上司にも直言する姿勢で信頼を得ている。" },
    { word: "吐露", reading: "とろ", meaning: "心の中を包み隠さずに打ち明けること", example: "長い沈黙の後、彼女は本心を吐露した。" },
    { word: "殊勝", reading: "しゅしょう", meaning: "心がけや行動が感心なさま・けなげであるさま", example: "失敗を素直に認める殊勝な態度に、皆が感心した。" },
    { word: "焦眉", reading: "しょうび", meaning: "眉毛を焦がすばかりに火が迫るように危難が迫ること", example: "資金不足は焦眉の急であり、すぐに対策が必要だ。" },
    { word: "担勇", reading: "たんゆう", meaning: "ものに動じない勇気があること", example: "担勇な指揮官のもと、部隊は困難を乗り越えた。" },
    { word: "新鋭", reading: "しんえい", meaning: "新しく現れて勢いが鋭いこと", example: "新鋭のスタートアップが業界に旋風を巻き起こした。" },
    { word: "汗顔", reading: "かんがん", meaning: "恥じて顔に汗をかくこと", example: "自分の不手際を思い出し、今でも汗顔の至りだ。" },
    { word: "刻銘", reading: "こくめい", meaning: "石碑に刻まれた文字や、しっかり心に刻むこと", example: "恩師の言葉を刻銘して、日々の指針としている。" },
    { word: "銘記", reading: "めいき", meaning: "しっかり心に刻み込むこと", example: "この失敗を銘記して、二度と同じ過ちを繰り返さない。" },
    { word: "達観", reading: "たっかん", meaning: "物事の本質を見抜くこと", example: "達観した目で物事を見られるよう、経験を積み重ねたい。" },
    { word: "変節", reading: "へんせつ", meaning: "それまでの主義や信念を変えること", example: "彼の変節に、支持者たちは失望した。" },
    { word: "寡少", reading: "かしょう", meaning: "非常に少ないこと", example: "証拠が寡少なため、判断を保留することにした。" },
    { word: "流転", reading: "るてん", meaning: "絶えず移り変わること", example: "人の縁は流転するものだと、年を重ねて実感する。" },
    { word: "煩瑣", reading: "はんさ", meaning: "こまごまとして面倒なこと", example: "煩瑣な書類手続きに、多くの時間を費やした。" },
    { word: "弁駁", reading: "べんばく", meaning: "他人の言論の誤りを論じ反駁すること", example: "彼の意見に対して、鋭い弁駁がなされた。" },
    { word: "遁走", reading: "とんそう", meaning: "逃げること", example: "追い詰められた犯人は山中へ遁走した。" },
    { word: "割愛", reading: "かつあい", meaning: "惜しいと思うものを捨てること", example: "時間の都合上、詳細な説明は割愛させていただきます。" },
    { word: "瀟洒", reading: "しょうしゃ", meaning: "すっきりとオシャレなさま", example: "瀟洒な装いの彼女は、会場でひときわ目を引いた。" },
    { word: "齟齬", reading: "そご", meaning: "物事が噛み合わないこと", example: "認識の齟齬が生じていたため、改めて確認し合った。" },
    { word: "跋扈", reading: "ばっこ", meaning: "思うままにのさばること", example: "詐欺師が跋扈する社会を正すため、啓蒙活動が必要だ。" },
    { word: "忍従", reading: "にんじゅう", meaning: "じっと我慢して従うこと", example: "長年の忍従が報われ、ようやく認められる日が来た。" },
    { word: "専横", reading: "せんおう", meaning: "わがままで横暴なこと", example: "専横な上司のもとで、部下たちは疲弊していた。" },
    { word: "座視", reading: "ざし", meaning: "黙ってみていること", example: "不正を座視することは、共犯と同じだ。" },
    { word: "反目", reading: "はんもく", meaning: "仲が悪くにらみあうこと", example: "二派の反目が続き、組織の運営に支障をきたした。" },
    { word: "法外", reading: "ほうがい", meaning: "普通に考えられる程度を大きく超えること", example: "法外な値段を提示され、交渉は決裂した。" },
    { word: "絶大", reading: "ぜつだい", meaning: "きわめて大きいこと", example: "その決断は絶大な影響力を社会に与えた。" },
    { word: "予見", reading: "よけん", meaning: "まだ起こらないことを前もって見通すこと", example: "未来を予見する力が、優れたリーダーには必要だ。" },
    { word: "徒食", reading: "としょく", meaning: "仕事をしないで食べること", example: "徒食の生活に飽き、自ら事業を立ち上げることにした。" },
    { word: "稀有", reading: "けう", meaning: "珍しいこと", example: "彼のような稀有な才能は、百年に一人現れるかどうかだ。" },
    { word: "忌憚", reading: "きたん", meaning: "遠慮すること", example: "忌憚のない意見を聞かせてほしいと、社長は言った。" },
    { word: "不為", reading: "ふため", meaning: "ためにならないこと", example: "過度な干渉は子どもの成長に不為だ。" },
    { word: "無粋", reading: "ぶすい", meaning: "野暮なこと", example: "場の雰囲気を読まない発言は、無粋というものだ。" },
    { word: "無稽", reading: "むけい", meaning: "よりどころのない、根拠のないこと", example: "荒唐無稽な話に付き合う余裕はない。" },
    { word: "右筆", reading: "うひつ", meaning: "文書を書く役の人・秘書的な役割", example: "右筆として仕えた彼は、主君の言葉を忠実に記録した。" },
    { word: "一興", reading: "いっきょう", meaning: "ちょっとした楽しみや趣向", example: "たまには料理に挑戦するのも一興だ。" },
    { word: "幇間", reading: "ほうかん", meaning: "宴会を盛り上げる役の人・太鼓持ち", example: "幇間のように相手に媚びてばかりいると、信用を失う。" },
    { word: "盤石", reading: "ばんじゃく", meaning: "きわめて堅固なこと", example: "盤石な体制を築いた上で、新規事業に参入した。" },
    { word: "欣快", reading: "きんかい", meaning: "非常にうれしいこと", example: "長年の夢が叶い、欣快の極みに達した。" },
    { word: "矜持", reading: "きょうじ", meaning: "自分の能力を信じて誇りを持つこと", example: "職人としての矜持を胸に、丁寧な仕事を続けている。" },
    { word: "蚕食", reading: "さんしょく", meaning: "次第に他の領域を侵していくこと", example: "他社の市場を蚕食するような戦略は、信頼を損なう。" },
    { word: "回視", reading: "かいし", meaning: "過去を振り返ること", example: "キャリアを回視し、今後の方向性を考え直した。" },
    { word: "蒙昧", reading: "もうまい", meaning: "知識が不十分で道理がわからないこと", example: "蒙昧な状態を脱するために、学び続けることが大切だ。" },
    { word: "中生", reading: "ちゅうせい", meaning: "早・中・晩に分けたときの中間の時期", example: "彼の中生期の作品は、特に評価が高い。" },
    { word: "造詣", reading: "ぞうけい", meaning: "ある分野に関しての知識や優れた技量", example: "彼女は音楽に深い造詣を持っており、専門家も舌を巻く。" },
    { word: "溜飲", reading: "りゅういん", meaning: "胸の不調による不満や怒りが解消されること", example: "長年の誤解が解け、ようやく溜飲が下がった。" },
    { word: "器量", reading: "きりょう", meaning: "物の役に立つ能力や人物の度量", example: "リーダーには器量の大きさが求められる。" },
    { word: "領袖", reading: "りょうしゅう", meaning: "集団のかしら・指導者", example: "業界の領袖として、彼の発言は大きな影響力を持つ。" },
    { word: "陶冶", reading: "とうや", meaning: "才能を作り上げ人格を育てること", example: "子どもの感性を陶冶するには、芸術に触れる機会が重要だ。" },
    { word: "閨秀", reading: "けいしゅう", meaning: "学問や芸術に優れた女性", example: "彼女は近代文学を代表する閨秀作家として名を残している。" },
    { word: "進取", reading: "しんしゅ", meaning: "自ら進んでことを行うこと", example: "進取の気性に富んだ若者が、新しいビジネスを創出した。" },
  ],
  四字熟語: [
    { word: "内憂外患", reading: "ないゆうがいかん", meaning: "国内にある心配事と国際上の心配事", example: "内憂外患を抱えたその国の首相は、連日会議を繰り返した。" },
    { word: "破顔一笑", reading: "はがんいっしょう", meaning: "顔をほころばせてにっこり笑うこと", example: "子供の無邪気な言葉に、厳格な父も破顔一笑した。" },
    { word: "破天荒", reading: "はてんこう", meaning: "常識にとらわれないこと", example: "彼の破天荒なアイデアが、業界に革命をもたらした。" },
    { word: "波乱万丈", reading: "はらんばんじょう", meaning: "人生は予想外の出来事が起こり、予想外の方向に進んでいくこと", example: "波乱万丈な人生を歩んできた彼の自伝は、ベストセラーになった。" },
    { word: "百花繚乱", reading: "ひゃっかりょうらん", meaning: "優れた人や業績などが一時期にたくさん現れること", example: "この時代は天才芸術家が百花繚乱と現れた黄金期だった。" },
    { word: "本末転倒", reading: "ほんまつてんとう", meaning: "根本的で重要な事柄と些細なつまらない事柄とを取り違えること", example: "節約のために仕事を休むのは本末転倒というものだ。" },
    { word: "無知蒙昧", reading: "むちもうまい", meaning: "学問がなく、物事の道理にくらいこと", example: "無知蒙昧なままでいることは、自分自身への冒涜だ。" },
    { word: "無念無想", reading: "むねんむそう", meaning: "無心・一切の妄念を離れること", example: "無念無想の境地で試合に臨んだ選手は、最高のパフォーマンスを発揮した。" },
    { word: "明鏡止水", reading: "めいきょうしすい", meaning: "何のわだかまりもない、静かに澄みきった心の状態", example: "瞑想を続けることで、明鏡止水の心境に近づけた気がする。" },
    { word: "理路整然", reading: "りろせいぜん", meaning: "話や考えの筋道がきちんと通っているさま", example: "彼女の理路整然とした説明に、反論の余地がなかった。" },
    { word: "融通無碍", reading: "ゆうずうむげ", meaning: "一定の考え方にとらわれることなく、自由にどんな事態にも対応できること", example: "融通無碍な発想で問題に取り組むことが、イノベーションの源だ。" },
    { word: "絶体絶命", reading: "ぜったいぜつめい", meaning: "追い詰められて逃れられない困難な立場にあること", example: "絶体絶命のピンチに、思わぬ助けが現れた。" },
    { word: "前代未聞", reading: "ぜんだいみもん", meaning: "これまでに一度も聞いたことがないこと", example: "前代未聞の大記録を達成し、選手は歓声に包まれた。" },
    { word: "泰然自若", reading: "たいぜんじじゃく", meaning: "常に落ち着き払っていて冷静な様", example: "危機的状況でも、リーダーは泰然自若として的確な指示を出した。" },
    { word: "胆大心小", reading: "たんだいしんしょう", meaning: "度胸は大きく、注意は細かくすべきこと", example: "胆大心小を心がけることで、大胆な挑戦と細心の注意が両立できる。" },
    { word: "単刀直入", reading: "たんとうちょくにゅう", meaning: "いきなり問題の要点に入ること", example: "単刀直入に申し上げますが、この計画には賛成できません。" },
    { word: "魑魅魍魎", reading: "ちみもうりょう", meaning: "山の怪物や川の怪物、様々な化け物", example: "政界には魑魅魍魎が跋扈しており、油断ならない世界だ。" },
    { word: "朝三暮四", reading: "ちょうさんぼし", meaning: "目先の違いに気をとられて、同じ結果となるのに気づかないこと", example: "給与の支払い方を変えるだけで喜ぶ社員は、まさに朝三暮四だ。" },
    { word: "徹頭徹尾", reading: "てっとうてつび", meaning: "始めから終わりまで徹底しているさま", example: "彼は徹頭徹尾、自分のスタイルを貫き通した。" },
    { word: "天衣無縫", reading: "てんいむほう", meaning: "詩や文章などに技巧を凝らしたあとがなく、自然で完美であるさま", example: "天衣無縫な文章を書くためには、深い教養と感受性が必要だ。" },
    { word: "電光石火", reading: "でんこうせっか", meaning: "動作などが非常に迅速なさま", example: "電光石火の早業で、彼は瞬く間に問題を解決してしまった。" },
    { word: "天変地異", reading: "てんぺんちい", meaning: "台風や地震など、天地間の自然の異変", example: "天変地異に備えて、非常用持ち出し袋を用意しておこう。" },
    { word: "当意即妙", reading: "とういそくみょう", meaning: "その場にうまく適応して機転をきかすこと", example: "司会者の当意即妙な受け答えで、場の雰囲気がなごんだ。" },
    { word: "自業自得", reading: "じごうじとく", meaning: "自分のしたことが原因で自ら受ける苦しみや災難のたとえ", example: "準備を怠って失敗したのだから、自業自得というほかない。" },
    { word: "自縄自縛", reading: "じじょうじばく", meaning: "自分の言動や心がけによって、自分自身動きがとれなくなること", example: "約束を増やしすぎて自縄自縛になり、身動きが取れなくなった。" },
    { word: "七転八起", reading: "しちてんはっき", meaning: "何度失敗してもくじけず、たちあがって奮闘すること", example: "七転八起の精神で挑み続けた末、ついに事業を軌道に乗せた。" },
    { word: "七転八倒", reading: "しちてんばっとう", meaning: "転がりまわって、苦しむこと", example: "激しい腹痛で七転八倒する患者を、医師が懸命に治療した。" },
    { word: "四面楚歌", reading: "しめんそか", meaning: "まわりが敵ばかりで孤立してしまうこと", example: "四面楚歌の状況に置かれても、彼は信念を曲げなかった。" },
    { word: "首尾一貫", reading: "しゅびいっかん", meaning: "考えや態度などが矛盾無く終始する", example: "彼の主張は首尾一貫しており、どこからも突っ込めない。" },
    { word: "支離滅裂", reading: "しりめつれつ", meaning: "物事に一貫性がなく、ばらばらに乱れて筋道が立たないさま", example: "極度の緊張で、彼のスピーチは支離滅裂になってしまった。" },
    { word: "神出鬼没", reading: "しんしゅつきぼつ", meaning: "行動が自由自在で、所在などが容易に計り知れないこと", example: "神出鬼没のスパイは、誰にも捕まえることができなかった。" },
    { word: "森羅万象", reading: "しんらばんしょう", meaning: "宇宙に存在する数限りない全てのもの", example: "俳人は森羅万象に美を見出し、それを十七字に凝縮する。" },
    { word: "勢力伯仲", reading: "せいりょくはくちゅう", meaning: "互いの力が接近していて優劣がつけにくいこと", example: "両チームは勢力伯仲で、試合は最後まで目が離せなかった。" },
    { word: "清廉潔白", reading: "せいれんけっぱく", meaning: "心や行いがきれいで後ろ暗いところのないこと", example: "清廉潔白な政治家を育てることが、民主主義の礎となる。" },
    { word: "唯唯諾諾", reading: "いいだくだく", meaning: "ただただ人の意見に盲従するさま・言いなりになること", example: "上司に唯唯諾諾と従うだけでなく、時には意見を述べることも重要だ。" },
    { word: "意気消沈", reading: "いきしょうちん", meaning: "元気をなくし沈み込むこと", example: "試験に落ちた彼は意気消沈して、しばらく口を利かなかった。" },
    { word: "意気投合", reading: "いきとうごう", meaning: "互いの気持ちがぴったりと合って仲良くなること", example: "初対面なのにすっかり意気投合し、夜遅くまで語り合った。" },
    { word: "一言一句", reading: "いちごんいっく", meaning: "一つひとつの言葉のこと", example: "彼の一言一句を聞き漏らすまいと、皆が耳を澄ませた。" },
    { word: "一挙両得", reading: "いっきょりょうとく", meaning: "1つの事をして同時に2つの利益を得ること", example: "運動しながら通勤することで、健康維持と時間節約の一挙両得だ。" },
    { word: "一心不乱", reading: "いっしんふらん", meaning: "1つのことに心を集中して他に気をとられないこと", example: "一心不乱に練習を重ねた彼は、大会で優勝を果たした。" },
    { word: "右往左往", reading: "うおうさおう", meaning: "うろたえてあちらへ行ったりこちらへ行ったりすること", example: "突然の停電に乗客は右往左往し、駅構内は混乱した。" },
    { word: "虚心坦懐", reading: "きょしんたんかい", meaning: "何のわだかまりもない素直なさっぱりした心で物事に臨むさま", example: "虚心坦懐に相手の話を聞くことが、良い対話の第一歩だ。" },
    { word: "荒唐無稽", reading: "こうとうむけい", meaning: "言動や考えに根拠がなく現実味のないこと", example: "荒唐無稽に見えたアイデアが、革命的な発明につながることもある。" },
    { word: "孤立無援", reading: "こりつむえん", meaning: "仲間もなく助けてくれるものがいないこと", example: "孤立無援の状況でも、彼は諦めずに困難に立ち向かった。" },
    { word: "自画自賛", reading: "じがじさん", meaning: "自分で自分のことをほめること", example: "自画自賛ばかりしていると、周囲の信頼を失ってしまう。" },
    { word: "試行錯誤", reading: "しこうさくご", meaning: "種々の方法を試み、失敗を繰り返しながら目的に向かって解決方法を追求すること", example: "試行錯誤を重ねた末、ようやく最適な製造方法を見つけ出した。" },
  ],
  その他: [
    { word: "おしなべて", reading: "おしなべて", meaning: "全て・一様に", example: "おしなべて見れば、今年の業績は良好だった。" },
    { word: "たゆらう", reading: "たゆらう", meaning: "揺れ動くこと", example: "水面にたゆらう光が、幻想的な景色を作り出していた。" },
    { word: "いみじくも", reading: "いみじくも", meaning: "うまく・巧みに", example: "彼はいみじくも問題の核心をついた一言を放った。" },
    { word: "ぞんざい", reading: "ぞんざい", meaning: "物事をいい加減に扱うさま・粗雑なこと", example: "ぞんざいな言葉遣いは、相手への敬意を欠くことになる。" },
  ],
};

const seen = new Set();
const allWords = [
  ...vocabData["二字熟語"].map(w => ({ ...w, type: "二字熟語" })),
  ...vocabData["四字熟語"].map(w => ({ ...w, type: "四字熟語" })),
  ...vocabData["その他"].map(w => ({ ...w, type: "その他" })),
].filter(w => {
  if (seen.has(w.word)) return false;
  seen.add(w.word);
  return true;
});

// SM-2 lite spaced repetition
function calcSRS(current, quality) {
  let { ef = 2.5, interval = 0, reps = 0 } = current || {};
  if (quality < 2) {
    reps = 0;
    interval = 1;
  } else {
    if (reps === 0) interval = 1;
    else if (reps === 1) interval = 6;
    else interval = Math.round(interval * ef);
    reps += 1;
    ef = Math.max(1.3, ef + 0.1 - (4 - quality) * (0.08 + (4 - quality) * 0.02));
  }
  return { ef, interval, reps, due: Date.now() + interval * 86400000 };
}

function getMastery(srs) {
  const r = srs?.reps || 0;
  if (r === 0) return 0;
  if (r <= 2) return 1;
  if (r <= 4) return 2;
  if (r <= 6) return 3;
  return 4;
}

const MASTERY = [
  { label: "未学習", color: "#6b7280", bg: "rgba(107,114,128,0.15)" },
  { label: "入門",   color: "#60a5fa", bg: "rgba(96,165,250,0.15)" },
  { label: "学習中", color: "#a78bfa", bg: "rgba(167,139,250,0.15)" },
  { label: "習得",   color: "#34d399", bg: "rgba(52,211,153,0.15)" },
  { label: "マスター", color: "#fbbf24", bg: "rgba(251,191,36,0.15)" },
];

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export default function SPIApp() {
  const [mode, setMode] = useState("menu");
  const [filter, setFilter] = useState("全て");
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizList, setQuizList] = useState([]);
  const [flipped, setFlipped] = useState(false);
  const [score, setScore] = useState({ correct: 0, incorrect: 0, unsure: 0 });
  const [quizDone, setQuizDone] = useState(false);
  const [browseIdx, setBrowseIdx] = useState(0);
  const [browseFlipped, setBrowseFlipped] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [starred, setStarred] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem("spi_starred") || "[]")); }
    catch { return new Set(); }
  });
  const [showStarredOnly, setShowStarredOnly] = useState(false);
  const [results, setResults] = useState(() => {
    try { return JSON.parse(localStorage.getItem("spi_results") || "{}"); }
    catch { return {}; }
  });
  const [resultsView, setResultsView] = useState(null);

  // SRS state
  const [srsData, setSrsData] = useState(() => {
    try { return JSON.parse(localStorage.getItem("spi_srs") || "{}"); }
    catch { return {}; }
  });

  // Streak state
  const [streak, setStreak] = useState(() => {
    try { return JSON.parse(localStorage.getItem("spi_streak") || '{"count":0,"last":""}'); }
    catch { return { count: 0, last: "" }; }
  });

  // Quiz type: "flip" | "choice"
  const [quizType, setQuizType] = useState("flip");

  // 4択 state
  const [choices, setChoices] = useState([]);
  const [choiceSelected, setChoiceSelected] = useState(null); // null | word string

  // Swipe support
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  function updateStreak() {
    const today = todayStr();
    setStreak(prev => {
      if (prev.last === today) return prev;
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      const newCount = prev.last === yesterday ? prev.count + 1 : 1;
      const next = { count: newCount, last: today };
      try { localStorage.setItem("spi_streak", JSON.stringify(next)); } catch {}
      return next;
    });
  }

  function updateSRS(word, quality) {
    setSrsData(prev => {
      const next = { ...prev, [word]: calcSRS(prev[word], quality) };
      try { localStorage.setItem("spi_srs", JSON.stringify(next)); } catch {}
      return next;
    });
  }

  function recordResult(word, status) {
    setResults(prev => {
      const next = { ...prev, [word]: status };
      try { localStorage.setItem("spi_results", JSON.stringify(next)); } catch {}
      return next;
    });
  }

  function toggleStar(word) {
    setStarred(prev => {
      const next = new Set(prev);
      next.has(word) ? next.delete(word) : next.add(word);
      try { localStorage.setItem("spi_starred", JSON.stringify([...next])); } catch {}
      return next;
    });
  }

  const dueWords = allWords.filter(w => {
    const s = srsData[w.word];
    return s && s.reps > 0 && s.due <= Date.now();
  });

  const filteredWords = allWords.filter(w => {
    const matchType = filter === "全て" || w.type === filter;
    const matchSearch = w.word.includes(searchQuery) || w.reading.includes(searchQuery) || w.meaning.includes(searchQuery);
    const matchStar = !showStarredOnly || starred.has(w.word);
    return matchType && matchSearch && matchStar;
  });

  function makeChoices(quiz) {
    if (!quiz) return [];
    const pool = allWords.filter(w => w.word !== quiz.word && w.type === quiz.type);
    const wrong = [...pool].sort(() => Math.random() - 0.5).slice(0, 3);
    if (wrong.length < 3) {
      const extra = allWords.filter(w => w.word !== quiz.word && !wrong.find(x => x.word === w.word));
      while (wrong.length < 3 && extra.length > 0) wrong.push(extra.splice(Math.floor(Math.random() * extra.length), 1)[0]);
    }
    return [quiz, ...wrong].sort(() => Math.random() - 0.5);
  }

  function startQuiz(list, type = "flip") {
    const shuffled = [...list].sort(() => Math.random() - 0.5);
    setQuizList(shuffled);
    setQuizIndex(0);
    setFlipped(false);
    setScore({ correct: 0, incorrect: 0, unsure: 0 });
    setQuizDone(false);
    setQuizType(type);
    setChoiceSelected(null);
    if (type === "choice") setChoices(makeChoices(shuffled[0]));
    setMode("quiz");
    updateStreak();
  }

  function handleAnswer(status) {
    const currentQuiz = quizList[quizIndex];
    recordResult(currentQuiz.word, status);
    const quality = status === "correct" ? 4 : status === "unsure" ? 2 : 0;
    updateSRS(currentQuiz.word, quality);

    const newScore = { ...score };
    if (status === "correct") newScore.correct += 1;
    else if (status === "incorrect") newScore.incorrect += 1;
    else if (status === "unsure") newScore.unsure += 1;
    setScore(newScore);

    const nextIdx = quizIndex + 1;
    if (nextIdx >= quizList.length) {
      setQuizDone(true);
    } else {
      setQuizIndex(nextIdx);
      setFlipped(false);
      setChoiceSelected(null);
      if (quizType === "choice") setChoices(makeChoices(quizList[nextIdx]));
    }
  }

  function handleChoiceTap(choiceWord) {
    if (choiceSelected !== null) return;
    setChoiceSelected(choiceWord);
    const currentQuiz = quizList[quizIndex];
    const isCorrect = choiceWord === currentQuiz.word;
    setTimeout(() => {
      handleAnswer(isCorrect ? "correct" : "incorrect");
    }, 900);
  }

  // Swipe handling for flip quiz
  function onTouchStart(e) {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }

  function onTouchEnd(e) {
    if (touchStartX.current === null || !flipped) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) < 40 && Math.abs(dy) < 40) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      if (dx > 50) handleAnswer("correct");
      else if (dx < -50) handleAnswer("incorrect");
    } else {
      if (dy < -50) handleAnswer("unsure");
    }
    touchStartX.current = null;
  }

  const currentQuiz = quizList[quizIndex];
  const currentBrowse = filteredWords[browseIdx] || filteredWords[0];
  const pct = quizList.length > 0 ? Math.round((quizIndex / quizList.length) * 100) : 0;

  const masteryStats = [0, 1, 2, 3, 4].map(lvl =>
    allWords.filter(w => getMastery(srsData[w.word]) === lvl).length
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
      fontFamily: "'Noto Serif JP', 'Hiragino Mincho ProN', serif",
      color: "#e8e0f0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@300;400;700&family=Shippori+Mincho:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .card { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.15); border-radius: 20px; backdrop-filter: blur(10px); transition: all 0.3s ease; }
        .btn { cursor: pointer; border: none; border-radius: 12px; font-family: 'Noto Serif JP', serif; transition: all 0.2s ease; font-size: 15px; }
        .btn:hover { transform: translateY(-2px); filter: brightness(1.1); }
        .btn:active { transform: scale(0.97); }
        .flip-card { perspective: 1000px; }
        .flip-inner { position: relative; width: 100%; transform-style: preserve-3d; transition: transform 0.5s cubic-bezier(0.4,0,0.2,1); }
        .flip-inner.flipped { transform: rotateY(180deg); }
        .flip-front, .flip-back { backface-visibility: hidden; -webkit-backface-visibility: hidden; width: 100%; }
        .flip-back { position: absolute; top: 0; left: 0; transform: rotateY(180deg); }
        .tab-btn { padding: 8px 14px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.2); background: transparent; color: #b8a9d4; cursor: pointer; font-size: 12px; transition: all 0.2s; font-family: 'Noto Serif JP', serif; }
        .tab-btn.active { background: rgba(180,120,255,0.4); color: white; border-color: rgba(180,120,255,0.6); }
        .word-row { display: flex; align-items: flex-start; gap: 12px; padding: 14px 18px; border-radius: 12px; cursor: pointer; transition: background 0.2s; border-bottom: 1px solid rgba(255,255,255,0.06); }
        .word-row:hover { background: rgba(255,255,255,0.06); }
        .word-row.selected { background: rgba(180,120,255,0.2); }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(180,120,255,0.4); border-radius: 4px; }
        .progress-bar { height: 6px; border-radius: 3px; background: rgba(255,255,255,0.1); overflow: hidden; }
        .progress-fill { height: 100%; background: linear-gradient(90deg, #a855f7, #6366f1); border-radius: 3px; transition: width 0.4s ease; }
        input[type=text] { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); border-radius: 10px; color: white; padding: 10px 14px; width: 100%; font-size: 14px; font-family: 'Noto Serif JP', serif; outline: none; }
        input[type=text]::placeholder { color: rgba(255,255,255,0.35); }
        input[type=text]:focus { border-color: rgba(180,120,255,0.5); }
        .choice-btn { width: 100%; padding: 16px 14px; border-radius: 14px; border: 1.5px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.06); color: #e8e0f0; font-family: 'Noto Serif JP', serif; font-size: 14px; line-height: 1.6; text-align: left; cursor: pointer; transition: all 0.15s; }
        .choice-btn:active { transform: scale(0.98); }
        .choice-btn.correct { background: rgba(34,197,94,0.25); border-color: #22c55e; color: #86efac; }
        .choice-btn.wrong { background: rgba(239,68,68,0.2); border-color: #ef4444; color: #fca5a5; }
        .choice-btn.reveal { background: rgba(34,197,94,0.15); border-color: rgba(34,197,94,0.5); }
        .swipe-hint { display: flex; justify-content: center; gap: 20px; font-size: 11px; color: rgba(255,255,255,0.3); margin-top: 10px; }
        @keyframes pop { 0%{transform:scale(1)} 50%{transform:scale(1.04)} 100%{transform:scale(1)} }
        .pop { animation: pop 0.2s ease; }
      `}</style>

      {/* Header */}
      <div style={{ background: "rgba(0,0,0,0.3)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.1)", padding: "14px 18px", display: "flex", alignItems: "center", gap: "12px", position: "sticky", top: 0, zIndex: 100 }}>
        {mode !== "menu" && (
          <button className="btn" onClick={() => setMode("menu")} style={{ background: "rgba(255,255,255,0.1)", color: "white", padding: "8px 14px", fontSize: "13px", flexShrink: 0 }}>← 戻る</button>
        )}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: "17px", fontWeight: 700, letterSpacing: "0.05em" }}>📚 SPI 熟語マスター</div>
          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", marginTop: "1px" }}>全{allWords.length}語収録</div>
        </div>
        {streak.count > 0 && (
          <div style={{ textAlign: "center", background: "rgba(251,191,36,0.15)", border: "1px solid rgba(251,191,36,0.3)", borderRadius: 10, padding: "6px 12px" }}>
            <div style={{ fontSize: 18 }}>🔥</div>
            <div style={{ fontSize: 11, color: "#fde68a", fontWeight: 700 }}>{streak.count}日</div>
          </div>
        )}
      </div>

      <div style={{ maxWidth: 600, margin: "0 auto", padding: "18px 14px 40px" }}>

        {/* ==================== MENU ==================== */}
        {mode === "menu" && (
          <div>
            <div style={{ textAlign: "center", marginBottom: 28, paddingTop: 8 }}>
              <div style={{ fontSize: 48, marginBottom: 6 }}>🎌</div>
              <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "0.08em" }}>SPI 言語対策</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 4 }}>就活に向けて語彙力を鍛えよう</div>
            </div>

            {/* Mastery bar */}
            <div className="card" style={{ padding: "14px 16px", marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginBottom: 10 }}>習熟度の内訳</div>
              <div style={{ display: "flex", height: 10, borderRadius: 6, overflow: "hidden", gap: 1 }}>
                {masteryStats.map((count, i) => (
                  count > 0 ? <div key={i} style={{ flex: count, background: MASTERY[i].color, transition: "flex 0.5s" }} /> : null
                ))}
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                {MASTERY.map((m, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: m.color }} />
                    <span style={{ color: "rgba(255,255,255,0.55)" }}>{m.label} {masteryStats[i]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {/* 単語帳 */}
              <button className="btn card" onClick={() => { setMode("browse"); setBrowseIdx(0); setBrowseFlipped(false); }}
                style={{ padding: "18px 20px", background: "linear-gradient(135deg, rgba(168,85,247,0.3), rgba(99,102,241,0.3))", border: "1px solid rgba(168,85,247,0.4)", color: "white", textAlign: "left", width: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ fontSize: 32 }}>📖</div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>単語帳で学ぶ</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>カードをめくって例文を確認</div>
                  </div>
                </div>
              </button>

              {/* めくり式クイズ */}
              <button className="btn card" onClick={() => startQuiz(filteredWords, "flip")}
                style={{ padding: "18px 20px", background: "linear-gradient(135deg, rgba(236,72,153,0.25), rgba(168,85,247,0.25))", border: "1px solid rgba(236,72,153,0.4)", color: "white", textAlign: "left", width: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ fontSize: 32 }}>🔄</div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>めくり式クイズ</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>カードを開いて自己採点・スワイプ対応</div>
                  </div>
                </div>
              </button>

              {/* 4択クイズ */}
              <button className="btn card" onClick={() => startQuiz(filteredWords, "choice")}
                style={{ padding: "18px 20px", background: "linear-gradient(135deg, rgba(16,185,129,0.25), rgba(99,102,241,0.25))", border: "1px solid rgba(16,185,129,0.4)", color: "white", textAlign: "left", width: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ fontSize: 32 }}>🎯</div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>4択クイズ <span style={{ fontSize: 11, background: "rgba(16,185,129,0.3)", borderRadius: 6, padding: "2px 6px", marginLeft: 4 }}>NEW</span></div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>SPI本番と同じ選択形式で練習</div>
                  </div>
                </div>
              </button>

              {/* 今日の復習 */}
              {dueWords.length > 0 && (
                <button className="btn card" onClick={() => startQuiz(dueWords, "choice")}
                  style={{ padding: "18px 20px", background: "linear-gradient(135deg, rgba(251,191,36,0.2), rgba(236,72,153,0.2))", border: "1px solid rgba(251,191,36,0.5)", color: "white", textAlign: "left", width: "100%" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ fontSize: 32 }}>📅</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 16, fontWeight: 700 }}>今日の復習</div>
                      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>忘れる前に復習すべき語句</div>
                    </div>
                    <div style={{ background: "#fbbf24", color: "#1c1917", borderRadius: 20, padding: "4px 12px", fontWeight: 700, fontSize: 14, flexShrink: 0 }}>{dueWords.length}語</div>
                  </div>
                </button>
              )}

              {/* 苦手集中 */}
              {starred.size > 0 && (
                <button className="btn card" onClick={() => startQuiz(allWords.filter(w => starred.has(w.word)), "choice")}
                  style={{ padding: "18px 20px", background: "linear-gradient(135deg, rgba(251,191,36,0.15), rgba(236,72,153,0.15))", border: "1px solid rgba(251,191,36,0.3)", color: "white", textAlign: "left", width: "100%" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ fontSize: 32 }}>⭐</div>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 700 }}>苦手集中練習</div>
                      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>星をつけた {starred.size}語</div>
                    </div>
                  </div>
                </button>
              )}
            </div>

            {/* Quiz results summary */}
            {Object.keys(results).length > 0 && (() => {
              const correctList = Object.entries(results).filter(([, s]) => s === "correct");
              const unsureList = Object.entries(results).filter(([, s]) => s === "unsure");
              const incorrectList = Object.entries(results).filter(([, s]) => s === "incorrect");
              return (
                <div className="card" style={{ marginTop: 14, padding: "16px 18px" }}>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginBottom: 10 }}>クイズ累計成績</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {[
                      { key: "correct", label: "✅ 正解", count: correctList.length, color: "#86efac", bg: "rgba(34,197,94,0.12)", border: "rgba(34,197,94,0.3)" },
                      { key: "unsure", label: "🤔 微妙", count: unsureList.length, color: "#fde68a", bg: "rgba(251,191,36,0.12)", border: "rgba(251,191,36,0.3)" },
                      { key: "incorrect", label: "❌ 不正解", count: incorrectList.length, color: "#fca5a5", bg: "rgba(239,68,68,0.12)", border: "rgba(239,68,68,0.3)" },
                    ].map(({ key, label, count, color, bg, border }) => (
                      <button key={key} className="btn" onClick={() => { setResultsView(key); setMode("results"); }}
                        style={{ flex: 1, textAlign: "center", padding: "12px 4px", background: bg, border: `1px solid ${border}`, borderRadius: 10 }}>
                        <div style={{ fontSize: 20, fontWeight: 700, color }}>{count}</div>
                        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", marginTop: 3 }}>{label}</div>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* Category counts */}
            <div className="card" style={{ marginTop: 14, padding: "16px 18px" }}>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginBottom: 10 }}>収録語数</div>
              <div style={{ display: "flex", gap: 8 }}>
                {["二字熟語", "四字熟語", "その他"].map(t => (
                  <div key={t} style={{ flex: 1, textAlign: "center", padding: "10px 4px", background: "rgba(255,255,255,0.05)", borderRadius: 10 }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: "#c084fc" }}>{allWords.filter(w => w.type === t).length}</div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", marginTop: 3 }}>{t}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== BROWSE ==================== */}
        {mode === "browse" && (
          <div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
                {["全て", "二字熟語", "四字熟語", "その他"].map(f => (
                  <button key={f} className={`tab-btn ${filter === f ? "active" : ""}`} onClick={() => { setFilter(f); setBrowseIdx(0); setBrowseFlipped(false); }}>{f}</button>
                ))}
                <button className={`tab-btn ${showStarredOnly ? "active" : ""}`} onClick={() => { setShowStarredOnly(!showStarredOnly); setBrowseIdx(0); setBrowseFlipped(false); }}>
                  ⭐{starred.size > 0 ? `(${starred.size})` : ""}
                </button>
              </div>
              <input type="text" placeholder="熟語・読み・意味で検索..." value={searchQuery} onChange={e => { setSearchQuery(e.target.value); setBrowseIdx(0); setBrowseFlipped(false); }} />
            </div>

            {filteredWords.length === 0 ? (
              <div style={{ textAlign: "center", padding: 40, color: "rgba(255,255,255,0.4)" }}>見つかりませんでした</div>
            ) : (
              <>
                <div style={{ position: "relative" }}>
                  {/* Star button */}
                  <button className="btn" onClick={e => { e.stopPropagation(); toggleStar(currentBrowse.word); }}
                    style={{ position: "absolute", top: 12, right: 12, zIndex: 10, background: "transparent", border: "none", fontSize: 24, lineHeight: 1, padding: "4px", filter: starred.has(currentBrowse?.word) ? "drop-shadow(0 0 6px #fbbf24)" : "none" }}>
                    {starred.has(currentBrowse?.word) ? "⭐" : "☆"}
                  </button>

                  {/* Mastery badge */}
                  {currentBrowse && (() => {
                    const m = getMastery(srsData[currentBrowse.word]);
                    return (
                      <div style={{ position: "absolute", top: 12, left: 12, zIndex: 10, background: MASTERY[m].bg, border: `1px solid ${MASTERY[m].color}`, borderRadius: 8, padding: "3px 8px", fontSize: 11, color: MASTERY[m].color }}>
                        {MASTERY[m].label}
                      </div>
                    );
                  })()}

                  <div className="flip-card" style={{ marginBottom: 14 }} onClick={() => setBrowseFlipped(!browseFlipped)}>
                    <div className={`flip-inner ${browseFlipped ? "flipped" : ""}`} style={{ minHeight: 220 }}>
                      <div className="flip-front card" style={{ padding: "44px 24px 28px", textAlign: "center", minHeight: 220, display: "flex", flexDirection: "column", justifyContent: "center", cursor: "pointer" }}>
                        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginBottom: 8, letterSpacing: "0.12em" }}>{currentBrowse?.type} · {browseIdx + 1}/{filteredWords.length}</div>
                        <div style={{ fontSize: currentBrowse?.type === "四字熟語" ? 40 : 36, fontWeight: 700, letterSpacing: "0.1em", marginBottom: 8, fontFamily: "'Shippori Mincho', serif" }}>{currentBrowse?.word}</div>
                        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)" }}>（{currentBrowse?.reading}）</div>
                        <div style={{ marginTop: 18, fontSize: 11, color: "rgba(255,255,255,0.2)" }}>タップして意味を見る →</div>
                      </div>
                      <div className="flip-back card" style={{ padding: "24px", minHeight: 220, display: "flex", flexDirection: "column", justifyContent: "center", background: "rgba(168,85,247,0.12)" }}>
                        <div style={{ fontSize: 18, fontWeight: 700, textAlign: "center", marginBottom: 12, fontFamily: "'Shippori Mincho', serif" }}>{currentBrowse?.word}</div>
                        <div style={{ background: "rgba(0,0,0,0.2)", borderRadius: 10, padding: "10px 12px", marginBottom: 10 }}>
                          <div style={{ fontSize: 11, color: "#c084fc", marginBottom: 3 }}>意味</div>
                          <div style={{ fontSize: 13, lineHeight: 1.7 }}>{currentBrowse?.meaning}</div>
                        </div>
                        <div style={{ background: "rgba(0,0,0,0.2)", borderRadius: 10, padding: "10px 12px" }}>
                          <div style={{ fontSize: 11, color: "#c084fc", marginBottom: 3 }}>例文</div>
                          <div style={{ fontSize: 12, lineHeight: 1.8, color: "rgba(255,255,255,0.8)" }}>{currentBrowse?.example}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
                  <button className="btn" onClick={() => { setBrowseIdx(Math.max(0, browseIdx - 1)); setBrowseFlipped(false); }} disabled={browseIdx === 0}
                    style={{ flex: 1, padding: "13px", background: "rgba(255,255,255,0.1)", color: "white", opacity: browseIdx === 0 ? 0.4 : 1 }}>← 前へ</button>
                  <button className="btn" onClick={() => { setBrowseIdx(Math.min(filteredWords.length - 1, browseIdx + 1)); setBrowseFlipped(false); }} disabled={browseIdx === filteredWords.length - 1}
                    style={{ flex: 1, padding: "13px", background: "rgba(255,255,255,0.1)", color: "white", opacity: browseIdx === filteredWords.length - 1 ? 0.4 : 1 }}>次へ →</button>
                </div>

                <div className="card" style={{ padding: "6px 0", maxHeight: 300, overflowY: "auto" }}>
                  {filteredWords.map((w, i) => {
                    const m = getMastery(srsData[w.word]);
                    return (
                      <div key={i} className={`word-row ${i === browseIdx ? "selected" : ""}`} onClick={() => { setBrowseIdx(i); setBrowseFlipped(false); }}>
                        <div style={{ minWidth: 8, width: 4, borderRadius: 2, background: MASTERY[m].color, alignSelf: "stretch", flexShrink: 0 }} />
                        <div style={{ minWidth: 76 }}>
                          <span style={{ fontSize: 16, fontWeight: 700, fontFamily: "'Shippori Mincho', serif" }}>{w.word}</span>
                          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginTop: 1 }}>{w.reading}</div>
                        </div>
                        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", lineHeight: 1.5, flex: 1 }}>{w.meaning.slice(0, 28)}{w.meaning.length > 28 ? "…" : ""}</div>
                        {starred.has(w.word) && <span style={{ fontSize: 13, flexShrink: 0 }}>⭐</span>}
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}

        {/* ==================== RESULTS LIST ==================== */}
        {mode === "results" && (() => {
          const labelMap = { correct: "✅ 正解集", unsure: "🤔 微妙集", incorrect: "❌ 不正解集" };
          const list = allWords.filter(w => results[w.word] === resultsView);
          return (
            <div>
              <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
                {["correct", "unsure", "incorrect"].map(k => (
                  <button key={k} className={`tab-btn ${resultsView === k ? "active" : ""}`} onClick={() => setResultsView(k)}>{labelMap[k]}</button>
                ))}
              </div>
              {list.length > 0 && (
                <button className="btn" onClick={() => startQuiz(list, "choice")}
                  style={{ width: "100%", padding: "12px", marginBottom: 12, background: "rgba(168,85,247,0.25)", border: "1px solid rgba(168,85,247,0.4)", color: "white", fontSize: 14 }}>
                  この{list.length}語で4択クイズ →
                </button>
              )}
              {list.length === 0 ? (
                <div style={{ textAlign: "center", padding: 40, color: "rgba(255,255,255,0.4)" }}>まだ記録がありません</div>
              ) : (
                <div className="card" style={{ padding: "6px 0" }}>
                  {list.map((w, i) => (
                    <div key={i} className="word-row">
                      <div style={{ minWidth: 80 }}>
                        <span style={{ fontSize: 16, fontWeight: 700, fontFamily: "'Shippori Mincho', serif" }}>{w.word}</span>
                        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginTop: 1 }}>{w.reading}</div>
                      </div>
                      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", lineHeight: 1.5, flex: 1 }}>{w.meaning}</div>
                      <button className="btn" onClick={() => toggleStar(w.word)} style={{ background: "transparent", border: "none", fontSize: 18, padding: "2px", flexShrink: 0, filter: starred.has(w.word) ? "drop-shadow(0 0 6px #fbbf24)" : "none" }}>
                        {starred.has(w.word) ? "⭐" : "☆"}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })()}

        {/* ==================== QUIZ ==================== */}
        {mode === "quiz" && !quizDone && currentQuiz && (
          <div>
            {/* Progress */}
            <div style={{ marginBottom: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>
                <span>{quizIndex + 1} / {quizList.length}</span>
                <span>✅{score.correct} 🤔{score.unsure} ❌{score.incorrect}</span>
              </div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
            </div>

            {/* ---- FLIP QUIZ ---- */}
            {quizType === "flip" && (
              <>
                <div style={{ position: "relative" }}>
                  <button className="btn" onClick={() => toggleStar(currentQuiz.word)}
                    style={{ position: "absolute", top: 10, right: 10, zIndex: 10, background: "transparent", border: "none", fontSize: 24, padding: "4px", filter: starred.has(currentQuiz.word) ? "drop-shadow(0 0 6px #fbbf24)" : "none" }}>
                    {starred.has(currentQuiz.word) ? "⭐" : "☆"}
                  </button>
                  <div className="flip-card" onClick={() => setFlipped(!flipped)}
                    onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} style={{ marginBottom: 12, userSelect: "none" }}>
                    <div className={`flip-inner ${flipped ? "flipped" : ""}`} style={{ minHeight: 260 }}>
                      <div className="flip-front card" style={{ padding: "36px 24px", textAlign: "center", minHeight: 260, display: "flex", flexDirection: "column", justifyContent: "center", cursor: "pointer" }}>
                        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em", marginBottom: 10 }}>{currentQuiz.type}</div>
                        <div style={{ fontSize: currentQuiz.type === "四字熟語" ? 44 : 38, fontWeight: 700, letterSpacing: "0.1em", fontFamily: "'Shippori Mincho', serif" }}>{currentQuiz.word}</div>
                        <div style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", marginTop: 10 }}>（{currentQuiz.reading}）</div>
                        <div style={{ marginTop: 20, fontSize: 11, color: "rgba(255,255,255,0.2)" }}>タップで答えを確認</div>
                      </div>
                      <div className="flip-back card" style={{ padding: "24px", minHeight: 260, display: "flex", flexDirection: "column", justifyContent: "center", background: "rgba(168,85,247,0.12)" }}>
                        <div style={{ fontSize: 20, fontWeight: 700, textAlign: "center", marginBottom: 12, fontFamily: "'Shippori Mincho', serif" }}>{currentQuiz.word}</div>
                        <div style={{ background: "rgba(0,0,0,0.25)", borderRadius: 10, padding: "10px 12px", marginBottom: 10 }}>
                          <div style={{ fontSize: 11, color: "#c084fc", marginBottom: 3 }}>意味</div>
                          <div style={{ fontSize: 14, lineHeight: 1.7 }}>{currentQuiz.meaning}</div>
                        </div>
                        <div style={{ background: "rgba(0,0,0,0.25)", borderRadius: 10, padding: "10px 12px" }}>
                          <div style={{ fontSize: 11, color: "#c084fc", marginBottom: 3 }}>例文</div>
                          <div style={{ fontSize: 13, lineHeight: 1.8, color: "rgba(255,255,255,0.8)" }}>{currentQuiz.example}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {flipped ? (
                  <>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="btn" onClick={() => handleAnswer("incorrect")} style={{ flex: 1, padding: "15px 6px", background: "rgba(239,68,68,0.22)", border: "1px solid rgba(239,68,68,0.4)", color: "#fca5a5", fontSize: 13 }}>❌ 不正解</button>
                      <button className="btn" onClick={() => handleAnswer("unsure")} style={{ flex: 1, padding: "15px 6px", background: "rgba(251,191,36,0.18)", border: "1px solid rgba(251,191,36,0.4)", color: "#fde68a", fontSize: 13 }}>🤔 微妙</button>
                      <button className="btn" onClick={() => handleAnswer("correct")} style={{ flex: 1, padding: "15px 6px", background: "rgba(34,197,94,0.22)", border: "1px solid rgba(34,197,94,0.4)", color: "#86efac", fontSize: 13 }}>✅ 正解</button>
                    </div>
                    <div className="swipe-hint">
                      <span>← スワイプ: 不正解</span>
                      <span>上: 微妙</span>
                      <span>→ スワイプ: 正解</span>
                    </div>
                  </>
                ) : (
                  <div style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 8 }}>カードをタップして答えを確認しよう</div>
                )}
              </>
            )}

            {/* ---- 4択 QUIZ ---- */}
            {quizType === "choice" && (
              <>
                <div className="card" style={{ padding: "28px 20px", textAlign: "center", marginBottom: 16, position: "relative" }}>
                  <button className="btn" onClick={() => toggleStar(currentQuiz.word)}
                    style={{ position: "absolute", top: 10, right: 10, background: "transparent", border: "none", fontSize: 22, padding: "4px", filter: starred.has(currentQuiz.word) ? "drop-shadow(0 0 6px #fbbf24)" : "none" }}>
                    {starred.has(currentQuiz.word) ? "⭐" : "☆"}
                  </button>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em", marginBottom: 10 }}>{currentQuiz.type}</div>
                  <div style={{ fontSize: currentQuiz.type === "四字熟語" ? 42 : 36, fontWeight: 700, letterSpacing: "0.1em", fontFamily: "'Shippori Mincho', serif", marginBottom: 8 }}>{currentQuiz.word}</div>
                  <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)" }}>（{currentQuiz.reading}）</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 12 }}>意味として正しいものを選べ</div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {choices.map((c, i) => {
                    const isCorrectAnswer = c.word === currentQuiz.word;
                    const isSelected = choiceSelected === c.word;
                    const revealed = choiceSelected !== null;
                    let cls = "choice-btn";
                    if (revealed) {
                      if (isCorrectAnswer) cls += " correct";
                      else if (isSelected) cls += " wrong";
                    }
                    return (
                      <button key={i} className={cls} onClick={() => handleChoiceTap(c.word)}
                        style={{ opacity: revealed && !isCorrectAnswer && !isSelected ? 0.45 : 1 }}>
                        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginRight: 8 }}>{["A", "B", "C", "D"][i]}.</span>
                        {c.meaning}
                        {revealed && isCorrectAnswer && <span style={{ marginLeft: 6, fontSize: 13 }}>✓</span>}
                        {revealed && isSelected && !isCorrectAnswer && <span style={{ marginLeft: 6, fontSize: 13 }}>✗</span>}
                      </button>
                    );
                  })}
                </div>

                {choiceSelected !== null && (
                  <div style={{ marginTop: 14, background: "rgba(0,0,0,0.2)", borderRadius: 12, padding: "12px 14px" }}>
                    <div style={{ fontSize: 11, color: "#c084fc", marginBottom: 3 }}>例文</div>
                    <div style={{ fontSize: 13, lineHeight: 1.8, color: "rgba(255,255,255,0.8)" }}>{currentQuiz.example}</div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* ==================== QUIZ DONE ==================== */}
        {mode === "quiz" && quizDone && (
          <div style={{ textAlign: "center", paddingTop: 16 }}>
            <div style={{ fontSize: 56, marginBottom: 12 }}>
              {score.correct / quizList.length >= 0.8 ? "🎉" : score.correct / quizList.length >= 0.5 ? "💪" : "📚"}
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>クイズ完了！</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginBottom: 24 }}>{quizList.length}問中 {score.correct}問正解</div>

            <div className="card" style={{ padding: "22px", marginBottom: 20 }}>
              <div style={{ fontSize: 46, fontWeight: 700, color: "#c084fc" }}>{Math.round(score.correct / quizList.length * 100)}%</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>正解率</div>
              <div className="progress-bar" style={{ marginTop: 14 }}>
                <div className="progress-fill" style={{ width: `${Math.round(score.correct / quizList.length * 100)}%` }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, gap: 8 }}>
                {[
                  { label: "正解", val: score.correct, color: "#86efac", bg: "rgba(34,197,94,0.1)" },
                  { label: "微妙", val: score.unsure, color: "#fde68a", bg: "rgba(251,191,36,0.1)" },
                  { label: "不正解", val: score.incorrect, color: "#fca5a5", bg: "rgba(239,68,68,0.1)" },
                ].map(({ label, val, color, bg }) => (
                  <div key={label} style={{ flex: 1, padding: "10px 4px", background: bg, borderRadius: 8 }}>
                    <div style={{ fontSize: 20, color, fontWeight: 700 }}>{val}</div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Retry incorrect */}
            {score.incorrect > 0 && (
              <button className="btn" onClick={() => startQuiz(quizList.filter(w => results[w.word] === "incorrect"), "choice")}
                style={{ width: "100%", padding: "14px", marginBottom: 10, background: "rgba(239,68,68,0.2)", border: "1px solid rgba(239,68,68,0.4)", color: "#fca5a5", fontSize: 14 }}>
                ❌ 不正解の{score.incorrect}語だけもう一度
              </button>
            )}

            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn" onClick={() => startQuiz(quizList, quizType)}
                style={{ flex: 1, padding: "14px", background: "rgba(168,85,247,0.3)", border: "1px solid rgba(168,85,247,0.5)", color: "white" }}>もう一度</button>
              <button className="btn" onClick={() => setMode("menu")}
                style={{ flex: 1, padding: "14px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)", color: "white" }}>メニューへ</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
