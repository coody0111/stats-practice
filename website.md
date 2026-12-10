# 統計學練習題整理

> 數學式使用 LaTeX 語法（`$...$` 行內、`$$...$$` 獨立一行），轉成 HTML 時可搭配 KaTeX 或 MathJax 顯示。

## 目錄

- [觀念筆記](#觀念筆記)
- [第 1–4 題](#第-14-題)
- [第 5–9 題](#第-59-題)
- [第 10–13 題](#第-1013-題)
- [第 14–18 題（自編類似題）](#第-1418-題自編類似題)
- [第 19–23 題](#第-1923-題)
- [第 24–29 題](#第-2429-題)
- [題號對照表](#題號對照表)

---

## 觀念筆記

### 1. 單邊信賴區間：α 不用除以 2

- **雙邊**：α 平均分到兩尾，各 α/2，用 $z_{\alpha/2}$（α = 0.05 → 1.96）
- **單邊**：α 全部放在一尾，用 $z_{\alpha}$（α = 0.05 → 1.645）

| 對立假設 $H_1$ | 單邊信賴區間 |
|---|---|
| $\mu > \mu_0$（右尾） | 求**下界**：$\left(\bar{x} - z_{\alpha}\frac{\sigma}{\sqrt{n}},\ \infty\right)$ |
| $\mu < \mu_0$（左尾） | 求**上界**：$\left(-\infty,\ \bar{x} + z_{\alpha}\frac{\sigma}{\sqrt{n}}\right)$ |

### 2. 兩母體變異數比的信賴區間：為什麼下界用除、上界用乘

**(1) 樞紐量**

$$F=\frac{S_1^2/\sigma_1^2}{S_2^2/\sigma_2^2}\sim F(n_1-1,\ n_2-1)$$

**(2) 夾在兩個臨界值之間**

$$F_{1-\alpha/2}(n_1-1,n_2-1) < \frac{S_1^2}{S_2^2}\cdot\frac{\sigma_2^2}{\sigma_1^2} < F_{\alpha/2}(n_1-1,n_2-1)$$

**(3) 解出 $\sigma_1^2/\sigma_2^2$（倒過來時大小方向反轉）**

$$\frac{S_1^2/S_2^2}{F_{\alpha/2}(n_1-1,n_2-1)} < \frac{\sigma_1^2}{\sigma_2^2} < \frac{S_1^2/S_2^2}{F_{1-\alpha/2}(n_1-1,n_2-1)}$$

到這一步，上下界都是「除以 F 值」。

**(4) 上界的分母是左尾的值，表上查不到，改用倒數性質（自由度對調）**

$$F_{1-\alpha/2}(n_1-1,n_2-1)=\frac{1}{F_{\alpha/2}(n_2-1,n_1-1)}$$

除以倒數就等於乘，所以：

$$\text{上界}=\frac{S_1^2}{S_2^2}\times F_{\alpha/2}(n_2-1,n_1-1)$$

> **記法**：下界除以 $F(n_1-1,n_2-1)$，上界乘以自由度對調後的 $F(n_2-1,n_1-1)$，兩個都查右尾 α/2 的值。

### 3. 中央極限定理：樣本夠大，平均數就近似常態

母體平均數 μ、變異數 σ²，不管母體是什麼分配，只要 n 夠大（一般以 n ≥ 30 為準），從中隨機抽樣：

$$\bar{X}\approx N\left(\mu,\ \frac{\sigma^2}{n}\right),\qquad \sum X_i\approx N(n\mu,\ n\sigma^2)$$

標準化後就能查 Z 表：

$$Z=\frac{\bar{X}-\mu}{\sigma/\sqrt{n}}=\frac{\sum X_i-n\mu}{\sqrt{n}\,\sigma}$$

**什麼時候用**

| 母體分配 | 樣本數 | 怎麼算 | 例題 |
|---|---|---|---|
| 常態 | 任何 n | $\bar{X}$ 本來就是常態，不用靠 CLT | [第 10 題](#q10)、[第 13 題](#q13) (1) |
| 不知道或不是常態 | n 夠大 | 用 CLT 近似常態 | [第 6 題](#q6)（總和）、[第 7 題](#q7)（平均數） |
| 不知道 | n 小 | CLT 不能用，改用柴比雪夫不等式求下限 | [第 13 題](#q13) (2) |
| 二項分配 | np、n(1−p) 都 ≥ 5 | CLT 的特例，記得做連續性修正 | [第 16 題](#q16) |

> **記法**：平均數的標準差是 $\sigma/\sqrt{n}$，總和的標準差是 $\sqrt{n}\,\sigma$。n 越大，平均數越集中；總和反而越分散。

---

## 第 1–4 題

### 1.

**考點**：單一母體變異數的推論：$\dfrac{(n-1)s^2}{\sigma^2}\sim\chi^2(n-1)$；區間的上下界容易寫反（除以右尾的大卡方值得到下界），而且要先求 $\sigma^2$ 的區間再開根號

Fifteen trainees studying a programmed learning unit of a training course required 58.23 minutes to complete the unit, with a standard deviation of 8.5 minutes. Construct a 99% confidence interval for σ. Determine whether there exists significant evidence that σ is different from 10 minutes?

#### 解答

**思路**：題目問的是母體標準差 σ，所以用卡方分配做單一母體變異數的推論。平均數 58.23 分鐘在這題用不到。

**前提**：完成時間的母體服從常態分配。這個前提一定要成立：卡方區間的公式是在常態母體下推導出來的，母體如果偏斜或有極端值，算出來的「99% 信賴區間」實際包含 σ 的機率可能明顯低於 99%，而且樣本數變大也不會改善。這點和平均數的 t 檢定不同，t 檢定在樣本大時有中央極限定理撐著。

**(1) σ 的 99% 信賴區間**

- n = 15，df = 14，$s^2=8.5^2=72.25$，$(n-1)s^2=14\times72.25=1011.5$
- 查卡方表（df = 14）：$\chi^2_{0.005}=31.319$（右尾 0.005），$\chi^2_{0.995}=4.075$（左尾 0.005）

$$\frac{(n-1)s^2}{\chi^2_{0.005}}<\sigma^2<\frac{(n-1)s^2}{\chi^2_{0.995}}\ \Rightarrow\ \frac{1011.5}{31.319}<\sigma^2<\frac{1011.5}{4.075}\ \Rightarrow\ 32.30<\sigma^2<248.22$$

兩邊開根號：**σ 的 99% 信賴區間為 (5.68, 15.76) 分鐘**。

**(2) 檢定 σ 是否不等於 10**

① $H_0:\sigma=10$，$H_1:\sigma\ne10$（雙尾），α = 0.01（和 99% 信賴區間對應）

② 檢定統計量

$$\chi^2=\frac{(n-1)s^2}{\sigma_0^2}=\frac{1011.5}{100}=10.115$$

③ 拒絕域：$\chi^2<4.075$ 或 $\chi^2>31.319$

④ 10.115 落在兩個臨界值中間，**不拒絕 $H_0$**。p-value ≈ 0.49。

⑤ 也可以直接看 (1)：10 在 (5.68, 15.76) 之內，結論相同。**沒有顯著證據說 σ 不是 10 分鐘。**

> **觀念補充**
>
> - 樞紐量 $\dfrac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$，是變異數推論的基礎。
> - 卡方分配不對稱，所以信賴區間**不是**「估計值 ± 誤差」，兩端到 $s^2$ 的距離不一樣。
> - 分子 $(n-1)s^2$ 固定時，除以越大的數，結果越小。所以**除以右尾的大卡方值（31.319）得到下界，除以左尾的小卡方值（4.075）得到上界**，方向容易寫反。
> - 題目只說「significant」沒給 α 時，跟著信賴水準走：99% 信賴區間對應 α = 0.01。

### 2.

**考點**：迴歸線通過兩點可直接求斜率與截距；再用 $b=r\,S_Y/S_X$ 反推 r，r 和斜率同號

由依變數 Y 對自變數 X 的迴歸方程式可得 $(\hat{Y}\mid X=1)=0.6$，$(\hat{Y}\mid X=-5)=4.92$，且 $S_X=1.8$，$S_Y=2.7$。

1. 試求迴歸直線 $\hat{Y}=\hat{\alpha}+\hat{\beta}X$。
2. 試求 X 與 Y 的相關係數。

#### 解答

**思路**：迴歸直線上的兩個點已知，就能求斜率和截距；再用 $\hat{\beta}=r\,\dfrac{S_Y}{S_X}$ 反推 r。

**(1) 迴歸直線**

兩點 $(1,\ 0.6)$、$(-5,\ 4.92)$ 都在直線上：

$$\hat{\beta}=\frac{4.92-0.6}{-5-1}=\frac{4.32}{-6}=-0.72$$

$$\hat{\alpha}=0.6-(-0.72)(1)=1.32$$

$$\hat{Y}=1.32-0.72X$$

驗算：X = −5 時，$1.32+3.6=4.92$。

**(2) 相關係數**

$$\hat{\beta}=r\cdot\frac{S_Y}{S_X}\ \Rightarrow\ r=\hat{\beta}\cdot\frac{S_X}{S_Y}=-0.72\times\frac{1.8}{2.7}=\mathbf{-0.48}$$

> **觀念補充**
>
> - 斜率和相關係數的關係：$b=r\,\dfrac{S_Y}{S_X}$。標準差一定是正的，所以 **r 和斜率同號**，這題斜率是負的，r 也一定是負的。
> - r 沒有單位、介於 −1 和 1 之間；斜率有單位（Y 的單位 / X 的單位）。
> - 判定係數 $R^2=r^2=0.2304$：X 只解釋了 Y 約 23% 的變異。
> - 最小平方迴歸線一定通過 $(\bar{X},\ \bar{Y})$，這是另一個常用來求截距的條件。

### 3.

**考點**：單因子 ANOVA 的平方和分解與 F 檢定；兩組差的信賴區間要用 ANOVA 的 MSE，自由度是 $N-k=15$，不是 10

隨機抽 18 名工人，任意分成三組分別實施 A、B、C 三種訓練方法，訓練完後分別測試每人成績（每小時生產量），資料如下：

| A | 36 | 26 | 31 | 20 | 34 | 25 |
|---|---|---|---|---|---|---|
| **B** | 40 | 29 | 38 | 32 | 39 | 34 |
| **C** | 32 | 18 | 23 | 21 | 33 | 27 |

1. 由此數據檢定三種訓練方法的效果有無顯著差異，設 α = 0.05。
2. 找出 B 與 C 兩種訓練所得平均成績差額的 95% 信賴區間。

#### 解答

**思路**：三組、每組 6 人、完全隨機分組 → 單因子變異數分析（one-way ANOVA）。(2) 的信賴區間要用 ANOVA 合併的 MSE。

**前提**：三個母體都是常態、變異數相等、樣本彼此獨立。

**基本統計量**

| | A | B | C | 全部 |
|---|---|---|---|---|
| 總和 | 172 | 212 | 154 | 538 |
| 平均 | 28.67 | 35.33 | 25.67 | 29.89 |

$\sum X^2=16836$，修正項 $CF=\dfrac{538^2}{18}=16080.22$

**(1) 變異數分析**

① $H_0:\mu_A=\mu_B=\mu_C$；$H_1$：至少有一個平均數不同；α = 0.05

② 平方和

- $SST=16836-16080.22=755.78$
- $SSTR=\dfrac{172^2+212^2+154^2}{6}-CF=16374-16080.22=293.78$
- $SSE=SST-SSTR=462.00$

③ ANOVA 表

| 變異來源 | SS | df | MS | F |
|---|---|---|---|---|
| 訓練方法 | 293.78 | 2 | 146.89 | 4.77 |
| 誤差 | 462.00 | 15 | 30.80 | |
| 總和 | 755.78 | 17 | | |

④ $F=4.77>F_{0.05}(2,15)=3.68$，**拒絕 $H_0$**（p-value ≈ 0.025）。三種訓練方法的效果有顯著差異。

**(2) $\mu_B-\mu_C$ 的 95% 信賴區間**

$$(\bar{x}_B-\bar{x}_C)\pm t_{0.025}(15)\sqrt{MSE\left(\frac{1}{6}+\frac{1}{6}\right)}$$

$$=9.67\pm2.131\times\sqrt{30.8\times\frac{1}{3}}=9.67\pm2.131\times3.204=9.67\pm6.83$$

**95% 信賴區間為 (2.84, 16.50)**。區間不含 0，B 訓練法的平均產量顯著高於 C，每小時約多 2.8 到 16.5 件。

> **觀念補充：(2) 為什麼 t 的自由度是 15**
>
> **① 15 是 MSE 的自由度**
>
> MSE 是把三組的「組內離差」合起來估計共同的 $\sigma^2$。每一組有 6 個數，但離差要以該組自己的平均數為準，6 個離差加起來一定等於 0，所以只有 5 個能自由變動：
>
> $$df_{\text{誤差}}=(6-1)+(6-1)+(6-1)=15=N-k=18-3$$
>
> 簡單記：**總人數減掉估計了幾個平均數**。估計 3 個組平均，就用掉 3 個自由度。
>
> **② t 的自由度跟著分母裡的變異數估計走**
>
> $$t=\frac{(\bar{x}_B-\bar{x}_C)-(\mu_B-\mu_C)}{\sqrt{MSE\left(\frac{1}{6}+\frac{1}{6}\right)}}$$
>
> 分母用的是 MSE，而 $\dfrac{15\cdot MSE}{\sigma^2}\sim\chi^2(15)$，所以這個 t 服從 $t(15)$。規則是：**分母裡用哪一個變異數估計值，t 就用那個估計值的自由度**。不是看比較的兩組各有幾個人。
>
> **③ 為什麼用 MSE，而不是只用 B、C 兩組**
>
> ANOVA 已經假設三組變異數相等，A 組的資料也在估計同一個 $\sigma^2$，沒有理由丟掉。資料越多，$\sigma^2$ 的估計值每次抽樣的起伏越小：估計值的相對標準差約為 $\sqrt{2/df}$，df = 10 時約 45%，df = 15 時約 37%。
>
> 這個好處是「平均而言」，不保證每一組資料的區間都比較窄。拿這題來對照：
>
> | 做法 | 變異數估計 | df | $t_{0.025}$ | 95% 信賴區間 |
> |---|---|---|---|---|
> | 用 ANOVA 的 MSE | 30.80 | 15 | 2.131 | (2.84, 16.50) |
> | 只用 B、C 兩組合併 | 27.87 | 10 | 2.228 | (2.88, 16.46) |
>
> df = 15 的 t 臨界值比較小，但 A 組的變異數（36.67）偏大，把 MSE 拉高了，所以這次反而是只用兩組的區間稍窄。考試在 ANOVA 題目裡問兩組差的區間時，標準做法是用 MSE 和 df = N − k。
>
> **④ 容易寫錯的自由度**
>
> - 寫成 5（單一組的 n − 1）：只用到一組的資訊。
> - 寫成 10（B、C 兩組的 $n_B+n_C-2$）：那是只用兩組合併變異數時的自由度，分母卻用了 MSE，兩者不一致。
> - 寫成 17（N − 1）：那是總平方和的自由度，沒有扣掉 3 個組平均。
>
> 同樣的規則在[第 8 題](#q8)也看得到：兩組 t 檢定的 df = 11 + 14 − 2 = 23，也是「總人數減掉估計的平均數個數」。

> **觀念補充**
>
> - ANOVA 的想法：比較「組間變異」和「組內變異」。$F=MSTR/MSE$，各組平均差得越開（相對於同一組內每個人之間本來就有的差異），F 越大。
> - F 檢定顯著只說「至少有一組不同」，不說是哪一組；要知道誰跟誰不同，就要做事後比較（見[第 21 題](#q21)、[第 22 題](#q22)）。

### 4.

**考點**：單尾假設檢定的三種方法（臨界值、p-value、信賴區間）；右尾檢定要配單邊信賴**下界**，α 不除以 2

On Sunday's newspaper, I saw a large supermarket's advertisement say "Enjoy your family shopping in our place, and we will let you check out in 9 minutes." I was very curious and spent several hours randomly collecting a sample of 30 customer waiting times at counters, which produced a mean of 9.8 and standard deviation of 2.5 minutes. With α = 0.05, please help me to complete this hypothesis test by using

1. critical value approach;
2. p-value approach;
3. C.I. approach.

#### 解答

**思路**：廣告說「9 分鐘內結帳」，我懷疑實際更久 → 右尾檢定。n = 30 是大樣本，以 s 代替 σ 用 Z 檢定。

① $H_0:\mu\le 9$，$H_1:\mu>9$（右尾檢定），α = 0.05

② 檢定統計量

$$Z_0=\frac{\bar{x}-\mu_0}{s/\sqrt{n}}=\frac{9.8-9}{2.5/\sqrt{30}}=\frac{0.8}{0.4564}\approx1.75$$

**(1) 臨界值法**

拒絕域 $Z>z_{0.05}=1.645$。$Z_0=1.75>1.645$，**拒絕 $H_0$**。

**(2) p-value 法**

$$p\text{-value}=P(Z>1.75)=1-0.9599=\mathbf{0.0401}$$

p-value = 0.0401 < α = 0.05，**拒絕 $H_0$**。

**(3) 信賴區間法**

右尾檢定對應**下界**單邊信賴區間：

$$\bar{x}-z_{0.05}\frac{s}{\sqrt{n}}=9.8-1.645\times\frac{2.5}{\sqrt{30}}\approx 9.049$$

95% 單邊 C.I. 為 $(9.049,\ \infty)$。9 不在區間內，**拒絕 $H_0$**。

**結論**：三種方法結論一致，在 α = 0.05 下有足夠證據說平均等待時間超過 9 分鐘，廣告的說法不可信。

> **觀念補充**
>
> - **三種方法其實是同一件事**：臨界值法比「統計量 vs 臨界值」、p-value 法比「機率 vs α」、信賴區間法看「$\mu_0$ 有沒有在區間裡」。只要 α 和信賴水準對應（α = 0.05 ↔ 95%）、單雙尾方向一致，結論一定相同。
> - p-value 的意義：**假設 $H_0$ 是真的**，看到這麼極端（或更極端）樣本的機率。p 越小，表示如果 $H_0$ 是真的，這種結果越少見，就越有理由拒絕 $H_0$。
> - 單尾檢定要配單邊信賴區間（見[觀念筆記 1](#1-單邊信賴區間α-不用除以-2)）：右尾檢定看下界。
> - 嚴格來說 σ 未知應該用 t 分配：$t_{0.05}(29)=1.699$，p ≈ 0.045，結論相同。n ≥ 30 時 t 和 Z 的臨界值很接近（1.699 vs 1.645），所以課本常直接用 Z。

---

## 第 5–9 題

### 5.

**考點**：σ 已知的單邊信賴區間：想證明「比較好」就求下界，用 $z_{0.05}=1.645$，看 $\mu_0$ 是否落在區間外

A manufacturing process has produced millions of light bulbs with a mean life μ = 14,000 hours, and σ = 2,000 hours. A new process produced a sample of 25 bulbs with $\bar{X}$ = 14,740 (but assume σ remains unchanged at 2,000). Construct a one-sided 95% confidence interval to show how good the new process is. Do we have sufficient evidence to say that the new process performs better?

#### 解答

**思路**：想證明新製程「比較好」→ 右尾 → 求單邊信賴**下界**，看 14,000 有沒有落在區間外。σ 已知，用 Z。

$$\sigma_{\bar{X}}=\frac{\sigma}{\sqrt{n}}=\frac{2{,}000}{\sqrt{25}}=400$$

單邊 95% 信賴下界：

$$\bar{X}-z_{0.05}\,\sigma_{\bar{X}}=14{,}740-1.645\times400=14{,}740-658=\mathbf{14{,}082}$$

區間為 $(14{,}082,\ \infty)$：我們有 95% 的信心，新製程的平均壽命至少 14,082 小時。

**是否比較好**：$H_0:\mu\le14{,}000$，$H_1:\mu>14{,}000$。14,000 不在區間內，**拒絕 $H_0$**，有足夠證據說新製程比較好。

驗算：$Z=\dfrac{14{,}740-14{,}000}{400}=1.85>1.645$，p-value = $P(Z>1.85)=0.0322<0.05$，結論相同。

> **觀念補充**
>
> - 題目要你「show how good」新製程，就是要回答「新製程的平均壽命**至少**有多少」，所以只求下界，而不是雙邊區間。
> - 雙邊 95% 區間是 $14{,}740\pm1.96\times400=(13{,}956,\ 15{,}524)$，會包含 14,000，看起來「不顯著」。這就是單邊和雙邊的差別：單邊把 5% 全放在一側，臨界值從 1.96 降到 1.645，當新製程真的比較好時，比較容易被檢定出來。
> - 單邊或雙邊要在看資料**之前**依研究問題決定，不能看了結果再挑。

### 6.

**考點**：中央極限定理用在**總和**：$\sum X_i\approx N(n\mu,\ n\sigma^2)$，標準差是 $\sqrt{n}\,\sigma$；單位要先換成分鐘

The service time for customers coming through a checkout counter in a retail store are independent random variable with a mean of 1.5 minutes and a variance of 1.0. Please evaluate the possibility that 100 customers can be served in less than 2 hours of total service time.

#### 解答

**思路**：問的是 100 人的**總服務時間**，服務時間的分配不知道，但 n = 100 夠大 → 用中央極限定理處理總和。

令 $X_i$ 為第 i 位顧客的服務時間，$E(X_i)=1.5$，$Var(X_i)=1.0$。

$$E\left(\sum X_i\right)=n\mu=100\times1.5=150,\qquad Var\left(\sum X_i\right)=n\sigma^2=100\times1=100$$

由 CLT，$\sum X_i\approx N(150,\ 100)$，標準差 = 10。2 小時 = 120 分鐘：

$$P\left(\sum X_i<120\right)=P\left(Z<\frac{120-150}{10}\right)=P(Z<-3)=\mathbf{0.0013}$$

**結論**：100 位顧客在 2 小時內服務完的機會只有約 0.13%，幾乎不可能。

> **觀念補充**
>
> - **單位要統一**：服務時間用分鐘，2 小時要換成 120 分鐘。
> - 總和的變異數是 $n\sigma^2$，標準差是 $\sqrt{n}\,\sigma$（不是 $n\sigma$）。獨立變數相加，**變異數相加**，標準差不能直接相加。
> - 也可以改用平均數做：$P(\bar{X}<1.2)$，$\sigma_{\bar{X}}=1/10$，$Z=(1.2-1.5)/0.1=-3$，答案一樣。
> - 服務時間是連續變數，不需要連續性修正（那是二項這類離散分配才要做的）。

### 7.

**考點**：中央極限定理用在**平均數**：$\sigma_{\bar X}=\sigma/\sqrt n$；問平均數就不能用單一個人的 σ

Surveys indicate that an adult between the age 20 and 30 years of age spends a mean of 6 hours per day either watching TV or listening to the radio. The standard deviation of the amount of time spent doing these activities is one hour. If a sample of 49 adults between the ages of 20 and 30 years of age was drawn, what is the probability that the average spend time of the 49 adults is greater than 5.8 hours?

#### 解答

**思路**：問的是 49 人的**平均數**，母體分配不知道，n = 49 夠大 → 中央極限定理。

$$\bar{X}\approx N\left(\mu,\ \frac{\sigma^2}{n}\right)=N\left(6,\ \frac{1}{49}\right),\qquad \sigma_{\bar{X}}=\frac{1}{7}\approx0.1429$$

$$P(\bar{X}>5.8)=P\left(Z>\frac{5.8-6}{1/7}\right)=P(Z>-1.4)=1-0.0808=\mathbf{0.9192}$$

> **觀念補充**
>
> - 單一個人的看電視時間超過 5.8 小時的機率，只能算出 $Z=-0.2$（而且母體不是常態時還不能查 Z 表）；但 49 人的平均數標準差只剩 $1/7$，所以 5.8 離 6 已經有 1.4 個標準誤遠，機率很高。
> - **個體 vs 平均數**：題目問「a randomly selected adult」用 σ；問「the average of n adults」用 $\sigma/\sqrt{n}$。看清楚題目問哪一個。

### 8.

**考點**：兩獨立小樣本的合併變異數 t 檢定（df = 23）；用 t 表估計雙尾 p-value 時要乘 2，並寫出常態、獨立、變異數相等三個假設

Two methods for teaching reading were applied to two randomly selected groups of elementary schoolchildren and then compared on the basis of a reading comprehension test given at the end of the learning period. The sample means and variances computed from the test scores are shown in the accompanying table. Do the data present sufficient evidence to indicate a difference in the mean scores for the populations associated with the two teaching methods? What can be said about the attained significance level? What assumptions are required? What would you conclude at the α = .05 level of significance?

| | Method I | Method II |
|---|---|---|
| Number of children in group | 11 | 14 |
| $\bar{Y}$ | 64 | 69 |
| $S^2$ | 52 | 71 |

#### 解答

**思路**：兩組獨立小樣本、母體變異數未知 → 兩樣本 t 檢定。先確認兩組變異數能不能視為相等，再用合併變異數。

① $H_0:\mu_1=\mu_2$，$H_1:\mu_1\ne\mu_2$（題目問「有無差異」→ 雙尾），α = 0.05

② 合併變異數

$$S_p^2=\frac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2}=\frac{10\times52+13\times71}{23}=\frac{1443}{23}=62.74$$

③ 檢定統計量

$$t=\frac{\bar{Y}_1-\bar{Y}_2}{\sqrt{S_p^2\left(\frac{1}{n_1}+\frac{1}{n_2}\right)}}=\frac{64-69}{\sqrt{62.74\left(\frac{1}{11}+\frac{1}{14}\right)}}=\frac{-5}{3.19}=\mathbf{-1.567}$$

④ 拒絕域：df = 23，$|t|>t_{0.025}(23)=2.069$

⑤ $|-1.567|<2.069$，**不拒絕 $H_0$**。

**達成顯著水準（p-value）**：查 df = 23 的 t 表，$t_{0.10}=1.319$、$t_{0.05}=1.714$，1.567 介於兩者之間，單尾機率在 0.05 到 0.10 之間；雙尾要乘 2，所以 **0.10 < p < 0.20**（精確值約 0.131）。

**需要的假設**

- 兩母體都服從常態分配
- 兩組是彼此獨立的隨機樣本
- 兩母體變異數相等：$F=\dfrac{71}{52}=1.37<F_{0.025}(13,10)\approx3.58$，不拒絕變異數相等，可以用合併變異數

**結論（α = 0.05）**：資料不足以說明兩種教學法的平均閱讀成績有差異。

> **觀念補充**
>
> - **attained significance level 就是 p-value**：讓 $H_0$ 剛好被拒絕的最小 α。這題 p ≈ 0.13，表示 α 要放寬到 0.13 以上才會拒絕。
> - 用 t 表通常查不到精確 p-value，答「介於多少到多少之間」就可以，但雙尾檢定記得**乘 2**。
> - 如果兩組變異數明顯不相等，改用 Welch t 檢定：分母用 $\sqrt{S_1^2/n_1+S_2^2/n_2}$，自由度用 Satterthwaite 公式近似。
> - 不拒絕 $H_0$ 不代表證明了兩者相等，只是證據不夠。

### 9.

**考點**：由離差平方和求最小平方迴歸線與 $R^2$

The sales manager of a click-and-mortar company believes that internet advertisement is the most effective way to market their products. The sales manager recorded the amount of money spent on advertising and the amount of sales for 20 randomly selected months. The average cost for internet advertising for the 20 months was \$110,000. The average sale volume for the 20 months was \$675,000. The following sample statistics were found from the data for the 20 months.

$$\sum(X-\bar{X})^2=205.3,\quad \sum(Y-\bar{Y})^2=341.6,\quad \sum(X-\bar{X})(Y-\bar{Y})=198.4$$

where Y represents the sales volume (in thousands of dollars) and X represents the internet advertising costs (in thousands of dollars).

1. Calculate the least squares estimated regression line.
2. Compute the coefficient of determination.

#### 解答（單位：千美元）

**思路**：已給離差平方和與交叉乘積和，直接套最小平方法公式。

記 $S_{XX}=205.3$、$S_{YY}=341.6$、$S_{XY}=198.4$，$\bar{X}=110$、$\bar{Y}=675$，n = 20。

**(1) 最小平方迴歸線**

$$b=\frac{S_{XY}}{S_{XX}}=\frac{198.4}{205.3}=0.9664,\qquad a=\bar{Y}-b\bar{X}=675-0.9664\times110=568.70$$

$$\hat{Y}=568.70+0.9664X$$

意思：網路廣告每多花 \$1,000，月銷售額平均多約 \$966。

**(2) 判定係數**

$$R^2=\frac{S_{XY}^2}{S_{XX}S_{YY}}=\frac{198.4^2}{205.3\times341.6}=\mathbf{0.5613}$$

銷售額的變異中約 56% 可以由廣告費解釋（相關係數 $r=\sqrt{0.5613}=0.749$）。

> **觀念補充**
>
> - 斜率 $b=S_{XY}/S_{XX}$ 的正負號由 $S_{XY}$ 決定，所以斜率和相關係數 r 一定同號。
> - 簡單迴歸中 $R^2=r^2$；$R^2$ 只說明直線解釋了多少變異，不代表因果關係。

---

## 第 10–13 題

### 10.

**考點**：兩獨立常態相減，變異數**相加**；(3)(4) 把每次「甲 > 乙」當成一次試驗，改用二項分配

甲、乙兩組母體都是常態分配，且標準差都等於 4，但甲母體比乙母體的平均數多 4，試問：

1. 從甲、乙兩母體各隨機抽 1 個樣本，抽到甲的樣本比乙的樣本大的機會是多少？
2. 從甲、乙兩母體各隨機抽 8 個樣本，抽到甲的樣本平均數比乙的樣本平均數大的機會是多少？
3. 每次從甲、乙兩個母體各隨機抽 1 個樣本，共抽 8 次，這 8 次數據都是甲比乙大的機會是多少？
4. 每次從甲、乙兩個母體各隨機抽 1 個樣本，共抽 8 次，這 8 次數據中，甲比乙大至少 3 次的機會是多少？

#### 解答

**思路**：兩個獨立常態變數相減仍是常態，平均數相減、**變異數相加**。(3)(4) 把每一次「甲 > 乙」看成一次伯努利試驗。

設甲 $X\sim N(\mu+4,\ 16)$，乙 $Y\sim N(\mu,\ 16)$，兩者獨立。

**(1) 各抽 1 個**

$$X-Y\sim N(4,\ 16+16=32),\qquad \sigma_{X-Y}=\sqrt{32}=5.657$$

$$P(X-Y>0)=P\left(Z>\frac{0-4}{5.657}\right)=P(Z>-0.71)=\mathbf{0.7611}$$

（不四捨五入到 0.71 時是 0.7602，差異來自查表。）

**(2) 各抽 8 個比平均數**

$$\bar{X}-\bar{Y}\sim N\left(4,\ \frac{16}{8}+\frac{16}{8}=4\right),\qquad \sigma=2$$

$$P(\bar{X}-\bar{Y}>0)=P\left(Z>\frac{-4}{2}\right)=P(Z>-2)=\mathbf{0.9772}$$

**(3) 8 次都是甲比較大**

每次「甲 > 乙」的機率 p = 0.7611，8 次互相獨立：

$$P=(0.7611)^8=\mathbf{0.1126}$$

**(4) 8 次中至少 3 次甲比較大**

令 W 為 8 次中甲比乙大的次數，$W\sim B(8,\ 0.7611)$，用補集計算比較快：

- $P(W=0)=(0.2389)^8\approx0.00001$
- $P(W=1)=8(0.7611)(0.2389)^7\approx0.00027$
- $P(W=2)=28(0.7611)^2(0.2389)^6\approx0.00302$

$$P(W\ge3)=1-(0.00001+0.00027+0.00302)=\mathbf{0.9967}$$

> **觀念補充**
>
> - 比較 (1) 和 (2)：同樣是「甲比乙大」，比單一數值只有 76%，比 8 個的平均數就有 98%。平均數的標準差縮小了 $\sqrt{8}$ 倍，同樣的平均差 4，換算成標準分數從 0.71 變成 2，機率就從 76% 升到 98%。這說明樣本數越大，越容易看出兩個母體真的有差異。
> - $Var(X-Y)=Var(X)+Var(Y)$，**相減也是變異數相加**，這是最常見的錯誤。
> - (3) 和 (4) 看起來很像 (2)，但問的是「次數」，所以是二項分配，不是常態平均數。
> - 「至少」題型通常用 $1-P(\text{不到})$ 計算，項數少很多。

### 11.

**考點**：卡方適合度檢定：期望次數 = 總數 × 二項機率；p 是題目給定、沒有從資料估計，所以 df = 組數 − 1 = 5

A salesperson makes five calls per day. A sample of 200 days gives the frequencies of sales volumes listed below

| Numbers of Sales | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Observed Frequency (days) | 10 | 38 | 69 | 63 | 18 | 2 |

Assume the population is binomial distribution with a probability of purchase p equal to 0.50. Should the hypothesis of a binomial distribution be rejected at the 5% significance level?

#### 解答

**思路**：檢查觀察到的次數分配是否符合某個理論分配 → 卡方適合度檢定。期望次數用 $B(5,\ 0.5)$ 的機率乘上 200 天。

① $H_0$：每天的銷售數服從 $B(5,\ 0.5)$；$H_1$：不服從。α = 0.05

② 期望次數 $E_x=200\times\binom{5}{x}(0.5)^5=200\times\dfrac{\binom{5}{x}}{32}$

| 銷售數 | 0 | 1 | 2 | 3 | 4 | 5 | 合計 |
|---|---|---|---|---|---|---|---|
| $\binom{5}{x}$ | 1 | 5 | 10 | 10 | 5 | 1 | 32 |
| 觀察次數 O | 10 | 38 | 69 | 63 | 18 | 2 | 200 |
| 期望次數 E | 6.25 | 31.25 | 62.5 | 62.5 | 31.25 | 6.25 | 200 |
| $(O-E)^2/E$ | 2.250 | 1.458 | 0.676 | 0.004 | 5.618 | 2.890 | 12.896 |

每一組期望次數都 ≥ 5，不用合併組別。

③ 檢定統計量

$$\chi^2=\sum\frac{(O-E)^2}{E}=\mathbf{12.896}$$

④ 自由度：p = 0.5 是題目給定，沒有從資料估計參數，df = 6 − 1 = 5。拒絕域 $\chi^2>\chi^2_{0.05}(5)=11.07$。

⑤ 12.896 > 11.07，**拒絕 $H_0$**（p-value ≈ 0.024）。資料不服從 p = 0.5 的二項分配。

> **觀念補充**
>
> - 自由度公式：**df = 組數 − 1 − 從資料估計的參數個數**。如果 p 是用樣本算出來的（$\hat{p}=\bar{x}/5$），df 要再減 1 變成 4。
> - 期望次數太小（一般要 ≥ 5）時，統計量的實際分配和卡方分配差很多，查卡方表得到的 p-value 會偏小，容易錯誤拒絕 $H_0$。這時要把相鄰組合併，合併後組數變少，df 也跟著變。
> - 看貢獻最大的格子可以知道「哪裡不符合」：銷售 4 次的天數（18）遠少於期望（31.25），貢獻了 5.618，是拒絕的主因。
> - 卡方適合度檢定永遠是**右尾**檢定：差距越大，統計量越大。

### 12.

**考點**：二因子 ANOVA 補表：自由度與 SS 都可以相加，MS = SS / df；先看交互作用，交互作用顯著時不能直接解釋主效應

Detergent manufacturers frequently make claims about the effectiveness of their products. A consumer protection service decided to test the five best-selling brands of detergent, where each manufacturer claims its product produces the "whitest whites" in all water temperatures. The experiment was conducted in the following way. One hundred fifty white sheets were washed in each brand—10 with cold water, 10 with warm water, and 10 with hot water for each brand. After washing, the "whiteness" scores for each sheet were measured with laser equipment.

| Source | SS | d.f. | MS | F |
|---|---|---|---|---|
| Detergent | 2967.427 | | | |
| Water | | | 1968.54 | |
| Detergent × Water | 2452.053 | | | |
| Error | | | | |
| Total | 24266.560 | | | |

1. Complete the ANOVA table.
2. Can we infer at 5% significance level that there are differences in whiteness scores between the five detergents?
3. Can we infer at 5% significance level that there are differences in whiteness scores between the three water temperatures?
4. Can we infer at 5% significance level that there are interaction between detergents and temperatures?
5. For the three tests in (2)–(4), which one should be performed first? Why? What would you do if this test is found to be significant?

#### 解答

**思路**：兩個因子（洗衣粉 5 種 × 水溫 3 種）、每格重複 10 次 → 二因子變異數分析（有交互作用）。先從自由度著手，再用 SS = MS × df 和 SS 相加關係補齊表格。

a = 5，b = 3，每格 n = 10，N = 5 × 3 × 10 = 150

**(1) 完成 ANOVA 表**

自由度：

- 洗衣粉：a − 1 = 4
- 水溫：b − 1 = 2
- 交互作用：(a − 1)(b − 1) = 8
- 誤差：ab(n − 1) = 15 × 9 = 135
- 總和：N − 1 = 149

平方和：

- 水溫 SS = MS × df = 1968.54 × 2 = 3937.08
- 誤差 SS = 總 SS − 其他三項 = 24266.56 − 2967.427 − 3937.08 − 2452.053 = 14910.00
- 誤差 MS = 14910 / 135 = 110.444

| Source | SS | df | MS | F |
|---|---|---|---|---|
| Detergent | 2967.427 | 4 | 741.857 | 6.717 |
| Water | 3937.08 | 2 | 1968.54 | 17.824 |
| Det × Water | 2452.053 | 8 | 306.507 | 2.775 |
| Error | 14910.00 | 135 | 110.444 | |
| Total | 24266.560 | 149 | | |

每個 F 都是該列的 MS 除以 Error 的 MS。

**(2) 洗衣粉主效應**：$F=6.717>F_{0.05}(4,135)\approx2.44$（p < 0.001），**拒絕 $H_0$**，五種洗衣粉的白度有顯著差異。

**(3) 水溫主效應**：$F=17.824>F_{0.05}(2,135)\approx3.06$（p < 0.001），**拒絕 $H_0$**，三種水溫的白度有顯著差異。

**(4) 交互作用**：$F=2.775>F_{0.05}(8,135)\approx2.01$（p ≈ 0.007），**拒絕 $H_0$**，洗衣粉與水溫之間有交互作用。

**(5) 檢定順序**

應**先檢定交互作用**。交互作用顯著，表示某一種洗衣粉好不好**要看水溫**（例如甲牌在冷水最好、乙牌在熱水最好），這時說「哪一牌整體比較白」會誤導。

交互作用顯著時的做法：

- 畫交互作用圖（橫軸水溫、每種洗衣粉一條線），線不平行就是交互作用
- 改做**單純效應分析**：在每一種水溫下，分別比較五種洗衣粉；或在每一種洗衣粉下比較三種水溫
- 不要只根據主效應下結論：例如「某牌平均最白」可能只在熱水成立，在冷水反而最差

> **觀念補充**
>
> - 二因子 ANOVA 的分解：$SST=SSA+SSB+SSAB+SSE$，自由度也同樣相加：4 + 2 + 8 + 135 = 149。補表格時這兩個「相加」關係是主要工具。
> - 必須每格有重複（n > 1）才能把交互作用和誤差分開；每格只有一個觀察值時，沒有辦法估計純粹的誤差，只能假設沒有交互作用，把交互作用的 SS 當成誤差使用。
> - 交互作用是什麼：兩個因子的效果不能分開相加。如果沒有交互作用，換水溫對每一種洗衣粉的影響都一樣，交互作用圖會是平行線。

### 13.

**考點**：母體常態時 $\bar X$ 也是常態，可以直接查 Z 表；不知道分配又是小樣本時，只能用柴比雪夫不等式求機率下限

已知某校全部大四畢業生之學業成績服從常態分佈，今從該校大四畢業生中隨機抽取 16 位之學業成績。

1. 試求此 16 位之平均學業成績與該校全部大四畢業生之平均成績的差不超過該校全部大四畢業生學業成績標準差之一半的機率。
2. 若沒有假設常態分佈，則此 16 位之平均學業成績與該校全部大四畢業生之平均成績的差不超過 0.5 個該校全部大四畢業生學業成績標準差之機率至少為何？

#### 解答

**思路**：(1) 母體常態 → 樣本平均數也是常態，直接查 Z 表。(2) 沒有常態假設、n = 16 又太小不能用 CLT → 只能用柴比雪夫不等式給下限。

**(1) 有常態假設**

$$\bar{X}\sim N\left(\mu,\ \frac{\sigma^2}{16}\right),\qquad \sigma_{\bar{X}}=\frac{\sigma}{4}$$

$$P\left(|\bar{X}-\mu|\le\frac{\sigma}{2}\right)=P\left(|Z|\le\frac{\sigma/2}{\sigma/4}\right)=P(|Z|\le2)=0.9772-0.0228=\mathbf{0.9544}$$

**(2) 沒有常態假設**

柴比雪夫不等式：任何分配，$P(|X-\mu|<k\sigma)\ge1-\dfrac{1}{k^2}$。

套用在 $\bar{X}$ 上（$E(\bar{X})=\mu$，$\sigma_{\bar{X}}=\sigma/4$）：

$$0.5\sigma=k\times\frac{\sigma}{4}\ \Rightarrow\ k=2$$

$$P\left(|\bar{X}-\mu|<2\sigma_{\bar{X}}\right)\ge1-\frac{1}{2^2}=\mathbf{0.75}$$

機率**至少** 0.75。

> **觀念補充**
>
> - 兩小題問同一件事，答案差很多：常態時是 0.9544，不知道分配時只能保證 0.75。**對分配知道得越少，能保證的機率下限就越低**。
> - 柴比雪夫只需要平均數和變異數存在，適用任何分配，但只給下限（或上限），不是精確機率。
> - 柴比雪夫用在 $\bar{X}$ 時，標準差要用 $\sigma/\sqrt{n}$，不是 σ。
> - 為什麼不能用 CLT：n = 16 不夠大，而且題目明說「沒有假設常態」，就是要你用不依賴分配的方法。

---

## 第 14–18 題（自編類似題）

### 14.

**考點**：兩樣本平均數之差的抽樣分配（變異數相加）；樣本標準差的機率要先平方成 $S^2$，再用 $\dfrac{(n-1)S^2}{\sigma^2}\sim\chi^2$ 查表

一個常態分配的母群，平均數 μ = 80，標準差 σ = 12。由此母群獨立抽取兩組樣本，$N_1=36$、$N_2=21$。

- (A) 求兩樣本平均數之差 $\bar{X}_1-\bar{X}_2$ 大於 3 的機率。
- (B) 第二組樣本標準差 $S_2$（不偏估計值）介於 9 與 15 之間的機率約為何？請說明查哪一個分配表，及如何利用該表求得機率。

#### 解答

**思路**：(A) 兩組平均數之差，常態母體所以差也是常態，變異數相加。(B) 樣本標準差的機率要轉成樣本變異數，再用卡方分配。

**(A) $P(\bar{X}_1-\bar{X}_2>3)$**

$$E(\bar{X}_1-\bar{X}_2)=80-80=0$$

$$Var(\bar{X}_1-\bar{X}_2)=\frac{144}{36}+\frac{144}{21}=4+6.857=10.857,\qquad \sigma=3.295$$

$$P(\bar{X}_1-\bar{X}_2>3)=P\left(Z>\frac{3}{3.295}\right)=P(Z>0.91)=\mathbf{0.1814}$$

**(B) $P(9<S_2<15)$**

查**卡方分配表**。常態母體下：

$$\frac{(N_2-1)S_2^2}{\sigma^2}\sim\chi^2(N_2-1)=\chi^2(20)$$

先把 S 換成 $S^2$，再轉成卡方值：

- S = 9：$\chi^2=\dfrac{20\times81}{144}=11.25$
- S = 15：$\chi^2=\dfrac{20\times225}{144}=31.25$

$$P(9<S_2<15)=P(11.25<\chi^2_{20}<31.25)$$

查 df = 20 的卡方表：左尾 5% 的點是 10.851，右尾 5% 的點是 31.410。11.25 和 31.25 都非常接近這兩個點，所以：

$$P\approx0.95-0.05=\mathbf{0.90}\quad(\text{精確值 }0.8875)$$

> **觀念補充**
>
> - 兩組來自同一個母體，所以 $\bar{X}_1-\bar{X}_2$ 的期望值是 0，但抽樣誤差使它不會剛好是 0。
> - 樣本標準差 S 的分配沒有現成的表可以查，要先平方成 $S^2$，才能用卡方。「S 在 9 和 15 之間」等價於「$S^2$ 在 81 和 225 之間」，因為 S 是正數，平方不改變大小順序。
> - 卡方表只列幾個機率點，題目算出的值不剛好在表上時，找最接近的點估計，並說明是近似值。

### 15.

**考點**：線性轉換不改變相關係數；但斜率和截距有單位，要換回原始單位的平均數與標準差再算

40 名學生分別測量了體重 X'（kg）與身高 Y'（cm），為了計算方便，先進行資料轉換，使 $X=(X'-60)/5$；$Y=(Y'-170)/4$，經計算獲得下列資料（S 為不偏估計值）：

$$N=40,\quad \bar{X}=0.8,\quad \bar{Y}=-0.5,\quad S_X=1.5,\quad S_Y=2.0,\quad \sum X_iY_i=60.0$$

- (A) 求身高與體重的相關係數 $r_{X'Y'}$。
- (B) 求由體重預測身高的迴歸方程式 $\hat{Y}'=a+bX'$（以原始單位表示）。
- (C) 若某生體重為 70 kg，預測其身高。

#### 解答

**思路**：(A) 相關係數不受線性轉換（加減常數、乘正數）影響，直接用轉換後的資料算。(B) 斜率和截距會受單位影響，要把平均數和標準差換回原始單位。

**(A) 相關係數**

先算轉換後資料的共變數（不偏）：

$$S_{XY}=\frac{\sum X_iY_i-N\bar{X}\bar{Y}}{N-1}=\frac{60-40(0.8)(-0.5)}{39}=\frac{60+16}{39}=1.949$$

$$r_{XY}=\frac{S_{XY}}{S_XS_Y}=\frac{1.949}{1.5\times2.0}=\frac{76}{117}=\mathbf{0.6496}$$

$X'=60+5X$、$Y'=170+4Y$，兩個乘數 5 和 4 都是正數，所以 $r_{X'Y'}=r_{XY}=0.6496$。

**(B) 原始單位的迴歸方程式**

換回原始單位：

- $\bar{X}'=60+5(0.8)=64$ kg，$\bar{Y}'=170+4(-0.5)=168$ cm
- $S_{X'}=5\times1.5=7.5$，$S_{Y'}=4\times2.0=8$

$$b=r\cdot\frac{S_{Y'}}{S_{X'}}=0.6496\times\frac{8}{7.5}=0.6929$$

$$a=\bar{Y}'-b\bar{X}'=168-0.6929\times64=123.66$$

$$\hat{Y}'=123.66+0.6929X'$$

**(C) 體重 70 kg 的預測身高**

$$\hat{Y}'=123.66+0.6929\times70=\mathbf{172.16}\ \text{cm}$$

> **觀念補充**
>
> - 線性轉換 $X'=c+dX$：平均數跟著加減乘除、標準差只乘 |d|（加減常數不影響離散程度）、相關係數不變（d 為負時只變號）。
> - 迴歸斜率 $b=r\,S_Y/S_X$，有單位（cm / kg），所以換單位時一定要用原始單位的標準差重算。
> - 資料轉換是手算時代的技巧：把數字變小、變簡單再計算，最後換回來，答案不受影響。

### 16.

**考點**：二項分配的常態近似加連續性修正；拒絕域在 $H_0$ 下決定，檢定力要在真實的 p = 0.6 下計算

丟一枚銅板 150 次，檢定 $H_0:p=0.5$ 對 $H_1:p>0.5$，α = 0.05，以常態分配近似並做連續性修正。

- (A) 正面次數至少為多少時應拒絕 $H_0$？
- (B) 若真實的正面機率 p = 0.6，此檢定的檢定力為多少？

#### 解答

**思路**：正面次數 $X\sim B(150,\ p)$，n 很大，用常態近似。(A) 在 $H_0$ 下找拒絕域的分界；(B) 換成真實的 p = 0.6，算落入拒絕域的機率，就是檢定力。

**(A) 拒絕域**

$H_0$ 下：$\mu=np=75$，$\sigma=\sqrt{np(1-p)}=\sqrt{37.5}=6.124$

右尾檢定，要找最小的整數 c，使 $P(X\ge c)\le0.05$。連續性修正：$X\ge c$ 對應常態的 $X>c-0.5$。

$$\frac{(c-0.5)-75}{6.124}\ge1.645\ \Rightarrow\ c\ge75.5+10.07=85.57$$

c 要是整數，所以正面**至少 86 次**就拒絕 $H_0$。

**(B) p = 0.6 時的檢定力**

真實分配：$\mu=150\times0.6=90$，$\sigma=\sqrt{150\times0.6\times0.4}=\sqrt{36}=6$

$$\text{檢定力}=P(X\ge86\mid p=0.6)=P\left(Z\ge\frac{85.5-90}{6}\right)=P(Z\ge-0.75)=\mathbf{0.7734}$$

（用二項分配精確計算是 0.7741，常態近似只差 0.0007。）

> **觀念補充**
>
> - **檢定力 = $1-\beta$ = 當 $H_1$ 為真時，正確拒絕 $H_0$ 的機率**。拒絕域在 $H_0$ 下決定，機率在 $H_1$ 的真實參數下計算，兩步的 μ、σ 不一樣。
> - 這題 $\beta=1-0.7734=0.2266$：硬幣真的是 0.6 時，仍有約 23% 的機會檢定不出來（型二錯誤）。
> - 影響檢定力的因素：真實值離 $H_0$ 越遠、n 越大、α 越大，檢定力越高。
> - 連續性修正的方向：$P(X\ge86)$ 要從 85.5 開始算，因為整數 86 在連續的數線上對應 [85.5, 86.5]。
> - 常態近似的條件：np 和 n(1 − p) 都 ≥ 5，這題 75 和 75 遠超過。

### 17.

**考點**：已知 X 預測 Y：條件平均用迴歸線，條件標準差是 $\sigma_Y\sqrt{1-r^2}$；題目給的是母體參數，所以用 Z 而不是 t

某團體中，身高的平均數為 168 cm、標準差為 6 cm；體重的平均數為 60 kg、標準差為 8 kg；身高與體重的相關係數 r = 0.75。已知該團體中某成員體重為 72 kg。

- (A) 請以區間估計該成員的身高，使該區間有 95% 的機會包含該成員的正確身高。
- (B) 該成員身高超過 180 cm 的機率為何？

#### 解答

**思路**：已知體重求身高，是用 X 預測 Y 的迴歸。給的是母體參數（平均數、標準差、r），條件分配 $Y\mid X$ 是常態，平均數用迴歸線、標準差用估計標準誤 $\sigma_Y\sqrt{1-r^2}$。

設 X 為體重、Y 為身高：$\mu_X=60$，$\sigma_X=8$，$\mu_Y=168$，$\sigma_Y=6$，r = 0.75。

**(A) 95% 區間**

① 體重 72 的標準分數：$Z_X=\dfrac{72-60}{8}=1.5$

② 預測身高：

$$\hat{Y}=\mu_Y+r\,Z_X\,\sigma_Y=168+0.75\times1.5\times6=174.75$$

③ 估計標準誤（給定 X 後身高的標準差）：

$$\sigma_{Y\cdot X}=\sigma_Y\sqrt{1-r^2}=6\sqrt{1-0.5625}=6\times0.6614=3.969$$

④ 95% 區間：

$$174.75\pm1.96\times3.969=174.75\pm7.78=\mathbf{(166.97,\ 182.53)}$$

**(B) 身高超過 180 的機率**

$$P(Y>180\mid X=72)=P\left(Z>\frac{180-174.75}{3.969}\right)=P(Z>1.32)=\mathbf{0.0934}$$

> **觀念補充**
>
> - **迴歸效應**：體重高於平均 1.5 個標準差，預測身高只高於平均 $0.75\times1.5=1.125$ 個標準差。|r| < 1 時，預測值總是比較「靠近平均」。
> - $\sqrt{1-r^2}$ 是知道 X 後，Y 的不確定性剩下的比例。r = 0.75 時，標準差從 6 降到 3.97；r = 0 時標準差還是 6，知道體重對預測身高沒有任何幫助；r = ±1 時可以完全預測。
> - 這題給的是**母體**參數，所以用 Z（1.96）；如果是樣本資料估計的迴歸，就要用 t 分配和預測區間公式：根號裡是 $1+\frac{1}{n}+\frac{(X_0-\bar{X})^2}{S_{XX}}$。

### 18.

**考點**：兩母體變異數比的 F 信賴區間：下界除以 $F(n_1-1,n_2-1)$，上界乘以自由度對調的 $F(n_2-1,n_1-1)$；看區間是否包含 1

由兩個常態母群各隨機抽取一組樣本，得 $N_1=16$、$S_1^2=20$；$N_2=21$、$S_2^2=12$。

- (A) 求 $\sigma_1^2/\sigma_2^2$ 的 95% 信賴區間。
- (B) 根據 (A) 的結果，是否可認為兩母群的變異數不同？

#### 解答

**思路**：兩個常態母體比較變異數 → F 分配。推導和記法見[觀念筆記 2](#2-兩母體變異數比的信賴區間為什麼下界用除上界用乘)。

**(A) 95% 信賴區間**

$\dfrac{S_1^2}{S_2^2}=\dfrac{20}{12}=1.667$，自由度 $(n_1-1,\ n_2-1)=(15,\ 20)$

查 F 分配表（右尾 0.025）：$F_{0.025}(15,20)=2.57$，$F_{0.025}(20,15)=2.76$

- 下界 $=\dfrac{S_1^2/S_2^2}{F_{0.025}(15,20)}=\dfrac{1.667}{2.57}=0.648$
- 上界 $=\dfrac{S_1^2}{S_2^2}\times F_{0.025}(20,15)=1.667\times2.76=4.59$

**$\sigma_1^2/\sigma_2^2$ 的 95% 信賴區間：(0.648, 4.59)**

**(B) 兩母群變異數是否不同**

$H_0:\sigma_1^2=\sigma_2^2$（等價於 $\sigma_1^2/\sigma_2^2=1$）。區間 (0.648, 4.59) **包含 1**，不拒絕 $H_0$，**沒有足夠證據**說兩母群的變異數不同。

There is insufficient evidence to conclude that the two population variances are different.

> **觀念補充**
>
> - 比較變異數看「比值是不是 1」，比較平均數看「差是不是 0」，兩者別搞混。
> - 樣本變異數比 1.667 看起來差很多，但樣本只有 16 和 21 個時，樣本變異數每次抽樣的結果起伏很大：就算兩個母體變異數完全相同，$S_1^2/S_2^2$ 也有 95% 的機率落在 0.36 到 2.57 之間（$1/F_{0.025}(20,15)$ 到 $F_{0.025}(15,20)$）。1.667 在這個範圍內，所以不顯著。
> - 區間不對稱（1.667 到下界距離 1.02、到上界距離 2.93），因為 F 分配右偏。
> - F 檢定的前提是兩個母體都是常態。母體不是常態（特別是極端值較多）時，就算兩個變異數真的相等，F 檢定拒絕 $H_0$ 的機率也可能遠高於 5%，而且樣本數變大也不會改善。這時可以改用 Levene 檢定，它不需要常態假設。

---

## 第 19–23 題

### 19.

**考點**：卡方獨立性檢定：期望次數 = 列總和 × 行總和 / 總數，df = (列數 − 1)(行數 − 1) = 3

Toyota 汽車公司想瞭解其客戶喜愛的車種是否與其婚姻狀況有關（Tercel 與 Camry），因而統計了以下的數據：

| | 未婚 | 已婚 | 離婚 | 寡居 | Total |
|---|---|---|---|---|---|
| Tercel | 46 | 37 | 10 | 7 | 100 |
| Camry | 48 | 104 | 24 | 24 | 200 |
| Total | 94 | 141 | 34 | 31 | 300 |

試問：在 5% 顯著水準下，客戶喜愛購買的車種是否與婚姻狀況有關？

#### 解答

**思路**：兩個類別變數（車種、婚姻狀況）是否有關 → 卡方獨立性檢定。

① $H_0$：車種與婚姻狀況無關（獨立）；$H_1$：車種與婚姻狀況有關

② α = 0.05

③ 期望次數 $E_{ij}=\dfrac{\text{列總和}\times\text{行總和}}{300}$，例如 Tercel、未婚：$\dfrac{100\times94}{300}=31.33$

| | 未婚 | 已婚 | 離婚 | 寡居 |
|---|---|---|---|---|
| Tercel | 31.33 | 47 | 11.33 | 10.33 |
| Camry | 62.67 | 94 | 22.67 | 20.67 |

每一格期望次數都 ≥ 5。

④ 檢定統計量與拒絕域

$$\chi^2=\sum_{i=1}^{2}\sum_{j=1}^{4}\frac{(O_{ij}-E_{ij})^2}{E_{ij}}\sim\chi^2\big((2-1)(4-1)\big)=\chi^2(3)$$

$$RR=\{\chi^2\ge\chi^2_{0.05}(3)=7.815\}$$

⑤ 各格貢獻 $(O-E)^2/E$：

| | 未婚 | 已婚 | 離婚 | 寡居 |
|---|---|---|---|---|
| Tercel | 6.865 | 2.128 | 0.157 | 1.075 |
| Camry | 3.433 | 1.064 | 0.078 | 0.538 |

$$\chi^2=\mathbf{15.34}$$

也可以用簡算公式 $\chi^2=\sum\sum\dfrac{O_{ij}^2}{E_{ij}}-n$。課本寫 15.349，是期望次數四捨五入造成的差異。

⑥ 15.34 > 7.815，**拒絕 $H_0$**：客戶喜愛購買的車種與婚姻狀況有關。p-value 約 0.0015。

**解讀**：貢獻最大的是「未婚」那一行。未婚客戶買 Tercel 的有 46 人，遠多於期望的 31.33 人，表示未婚族群相對偏好 Tercel（小車），其他族群偏好 Camry。

> **觀念補充**
>
> - **期望次數怎麼來**：如果兩個變數獨立，每一種婚姻狀況買 Tercel 的比例都應該等於整體比例 100/300 = 1/3，所以未婚 94 人中應該有 94/3 = 31.33 人買 Tercel。
> - 自由度 = (列數 − 1)(行數 − 1)：在列、行總和固定時，只有這麼多格可以自由填。
> - 卡方檢定只告訴你「有沒有關」，不告訴你「怎麼有關」；要看各格貢獻或比例，才能解讀關係的方向。
> - 獨立性檢定（一組樣本、兩個變數）和同質性檢定（多組樣本、一個變數）計算方式一樣，差在抽樣設計與假設的寫法。

### 20.

**考點**：由原始總和算 $S_{XX}$、$S_{YY}$、$S_{XY}$；簡單迴歸中 r 的 t 檢定、斜率的 t 檢定、迴歸 F 檢定三者等價（$F=t^2$）

某工管人員研究握力（X）與抬舉重量（Y）之間的關係，他找了 20 位受測者搜集資料，並將結果整理如下：

$$n=20,\ \sum X_i=550,\ \sum Y_i=1620,\ \sum X_i^2=16080,\ \sum Y_i^2=135000,\ \sum X_iY_i=45900$$

1. 試求 X 與 Y 間的相關係數 r；並檢定是否顯著（α = 0.05）。
2. 試求 X 預測 Y 的線型迴歸；並檢定其顯著性（α = 0.05）。

#### 解答

**思路**：題目只給總和，先算出 $S_{XX}$、$S_{YY}$、$S_{XY}$，後面所有東西都從這三個數出發。

**前置計算**（n = 20）

- $\bar{X}=550/20=27.5$，$\bar{Y}=1620/20=81$
- $S_{XX}=\sum X^2-\dfrac{(\sum X)^2}{n}=16080-\dfrac{550^2}{20}=16080-15125=955$
- $S_{YY}=\sum Y^2-\dfrac{(\sum Y)^2}{n}=135000-\dfrac{1620^2}{20}=135000-131220=3780$
- $S_{XY}=\sum XY-\dfrac{\sum X\sum Y}{n}=45900-\dfrac{550\times1620}{20}=45900-44550=1350$

**(1) 相關係數與檢定**

$$r=\frac{S_{XY}}{\sqrt{S_{XX}S_{YY}}}=\frac{1350}{\sqrt{955\times3780}}=\frac{1350}{1899.97}=\mathbf{0.7105}$$

① $H_0:\rho=0$，$H_1:\rho\ne0$，α = 0.05

② 檢定統計量

$$t=\frac{r\sqrt{n-2}}{\sqrt{1-r^2}}=\frac{0.7105\times\sqrt{18}}{\sqrt{1-0.5049}}=\frac{3.0145}{0.7037}=4.284$$

③ 拒絕域 $|t|>t_{0.025}(18)=2.101$

④ 4.284 > 2.101，**拒絕 $H_0$**（p ≈ 0.0004），握力與抬舉重量有顯著的正相關。

**(2) 迴歸方程式與顯著性檢定**

$$b=\frac{S_{XY}}{S_{XX}}=\frac{1350}{955}=1.4136,\qquad a=\bar{Y}-b\bar{X}=81-1.4136\times27.5=42.13$$

$$\hat{Y}=42.13+1.4136X$$

檢定 $H_0:\beta=0$，$H_1:\beta\ne0$：

- $SSR=bS_{XY}=1.4136\times1350=1908.38$
- $SSE=S_{YY}-SSR=3780-1908.38=1871.62$
- $MSE=SSE/(n-2)=1871.62/18=103.98$，$s=10.197$

| 變異來源 | SS | df | MS | F |
|---|---|---|---|---|
| 迴歸 | 1908.38 | 1 | 1908.38 | 18.35 |
| 誤差 | 1871.62 | 18 | 103.98 | |
| 總和 | 3780.00 | 19 | | |

$F=18.35>F_{0.05}(1,18)=4.41$，**拒絕 $H_0$**，迴歸顯著，握力可以用來預測抬舉重量。

也可以用 t 檢定：$t=\dfrac{b}{s/\sqrt{S_{XX}}}=\dfrac{1.4136}{10.197/\sqrt{955}}=\dfrac{1.4136}{0.330}=4.284$，結論相同。

> **觀念補充**
>
> - 簡單迴歸中，「相關係數檢定 $\rho=0$」、「斜率 t 檢定 $\beta=0$」、「迴歸 F 檢定」三者**完全等價**：t 值都是 4.284，而且 $F=t^2=18.35$。
> - $R^2=SSR/SST=1908.38/3780=0.505=r^2$。

### 21.

**考點**：單因子 ANOVA 的三個假設與 F 檢定；F 顯著後用 MSE 做兩兩 t 檢定（LSD）

某工管人員欲比較 A、B、C 三種工作方法的產量，他以完全隨機的方式搜集到下列資料，請幫他進行變異數分析（ANOVA）（所有檢定 α = 0.05）。

| A | B | C |
|---|---|---|
| 315 | 301 | 289 |
| 305 | 305 | 294 |
| 312 | 303 | 292 |
| 306 | 304 | 299 |
| 315 | 299 | 305 |
| 301 | 312 | 297 |

1. 變異數分析的基本假設為何？
2. 請完成變異數分析，作成 ANOVA table，並作結論。
3. 若 A、B、C 三方法產量相等的假設不成立，請進一步以 t 檢定進行成對比較（兩兩比較），並作結論。

#### 解答

**思路**：三種方法、完全隨機設計 → 單因子 ANOVA。F 顯著後，用合併的 MSE 做兩兩 t 檢定（Fisher 的 LSD 法）。

**(1) 變異數分析的基本假設**

- **常態性**：每一種方法的產量母體都服從常態分配
- **變異數同質性**：各母體變異數相等，$\sigma_A^2=\sigma_B^2=\sigma_C^2$
- **獨立性**：各觀察值是獨立的隨機樣本（完全隨機設計保證了這一點）

**(2) ANOVA**

① $H_0:\mu_A=\mu_B=\mu_C$；$H_1$：至少有一個平均數不同；α = 0.05

② 基本統計量

| | A | B | C | 全部 |
|---|---|---|---|---|
| 總和 | 1854 | 1824 | 1776 | 5454 |
| 平均 | 309 | 304 | 296 | 303 |
| 組內離差平方和 | 170 | 100 | 160 | 430 |

③ 平方和

- $SSTR=6\left[(309-303)^2+(304-303)^2+(296-303)^2\right]=6(36+1+49)=516$
- $SSE=170+100+160=430$
- $SST=516+430=946$

④ ANOVA 表

| 變異來源 | SS | df | MS | F |
|---|---|---|---|---|
| 工作方法 | 516 | 2 | 258.00 | 9.00 |
| 誤差 | 430 | 15 | 28.67 | |
| 總和 | 946 | 17 | | |

⑤ $F=9.00>F_{0.05}(2,15)=3.68$（p ≈ 0.003），**拒絕 $H_0$**。三種工作方法的平均產量有顯著差異。

**(3) 兩兩比較（t 檢定）**

使用 ANOVA 的 MSE 作為共同變異數，df = 15：

$$t=\frac{\bar{x}_i-\bar{x}_j}{\sqrt{MSE\left(\frac{1}{6}+\frac{1}{6}\right)}},\qquad \sqrt{28.67\times\frac{1}{3}}=3.091$$

拒絕域：$|t|>t_{0.025}(15)=2.131$（等同兩平均數差 > 2.131 × 3.091 = 6.59 即顯著）

| 比較 | 平均數差 | t | 結論 |
|---|---|---|---|
| A vs B | 5 | 1.62 | 不顯著 |
| A vs C | 13 | 4.21 | **顯著** |
| B vs C | 8 | 2.59 | **顯著** |

**結論**：A 與 B 的產量沒有顯著差異；A 和 B 都顯著高於 C。可以寫成 $\mu_A=\mu_B>\mu_C$，建議採用 A 或 B，不要用 C。

> **觀念補充**
>
> - 為什麼不一開始就做三次 t 檢定：每次 α = 0.05，做三次「至少犯一次型一錯誤」的機率會從 0.05 增加到約 $1-0.95^3\approx0.14$。所以先做 F 檢定，F 顯著了才做兩兩比較，這就是 Fisher 的 LSD 法。
> - 用 MSE（df = 15）而不是只用兩組資料（df = 10）：在變異數同質假設下，MSE 用了全部 18 筆資料估計共同變異數，自由度較大，t 臨界值較小（2.131 vs 2.228）。好處是平均而言的，不保證每次都比較容易顯著，詳細說明見[第 3 題](#q3)的觀念補充。

### 22.

**考點**：單因子 ANOVA 的 F 檢定：由 USS 算 SST、SSTR、SSE，查 $F_{0.05}(2,15)$

Eighteen students enrolled in a statistics course were randomly divided into three groups of six students each. Each group was then randomly assigned to one of three instructional modes, augmenting the traditional course materials: (1) programmed text; (2) video tapes; (3) interactive computer programs. At the end of the course, each student was given the same achievement test. The test scores are shown as following: (USS = 119,206)

| Student | Text (1) | Videotapes (2) | Computer program (3) |
|---|---|---|---|
| 1 | 86 | 78 | 90 |
| 2 | 82 | 70 | 79 |
| 3 | 94 | 65 | 88 |
| 4 | 77 | 74 | 87 |
| 5 | 86 | 63 | 96 |
| 6 | 80 | 76 | 85 |

To test if the treatment means ($\mu_1,\mu_2,\mu_3$) are the same, answer the following questions:

1. Explain which test statistic do you use to perform the test.
2. Perform the test, controlling the α risk at 0.05.

#### 解答

**思路**：三組獨立樣本比較平均數 → 單因子 ANOVA 的 F 檢定。

**(1) 檢定統計量**

三組獨立、隨機分派，要檢定 $H_0:\mu_1=\mu_2=\mu_3$，使用單因子變異數分析的 F 統計量：

$$F=\frac{MSTR}{MSE}=\frac{SSTR/(k-1)}{SSE/(N-k)}\sim F(k-1,\ N-k)=F(2,\ 15)\quad(\text{在 }H_0\text{ 下})$$

不能用多次兩樣本 t 檢定，因為做三次檢定，至少一次錯誤拒絕 $H_0$ 的機率會從 0.05 增加到約 0.14。前提：三個母體常態、變異數相等、樣本獨立。

**(2) 進行檢定**

① $H_0:\mu_1=\mu_2=\mu_3$；$H_1$：至少有一個不同；α = 0.05

② 基本統計量

| | Text (1) | Videotapes (2) | Computer (3) | 全部 |
|---|---|---|---|---|
| 總和 | 505 | 426 | 525 | 1456 |
| 平均 | 84.17 | 71.00 | 87.50 | 80.89 |

③ 平方和（USS = $\sum X^2$ = 119,206）

- $CF=\dfrac{1456^2}{18}=117774.22$
- $SST=119206-117774.22=1431.78$
- $SSTR=\dfrac{505^2+426^2+525^2}{6}-CF=118687.67-117774.22=913.44$
- $SSE=1431.78-913.44=518.33$

④ ANOVA 表

| Source | SS | df | MS | F |
|---|---|---|---|---|
| Treatment | 913.44 | 2 | 456.72 | 13.22 |
| Error | 518.33 | 15 | 34.56 | |
| Total | 1431.78 | 17 | | |

⑤ $F=13.22>F_{0.05}(2,15)=3.68$（p ≈ 0.0005），**拒絕 $H_0$**。三種教學輔助方式的平均成績有顯著差異。

> **觀念補充**
>
> - USS（$\sum X^2$）是未校正平方和，減掉校正項 $CF=(\sum X)^2/N$ 才是 SST。
> - F 顯著只表示「至少有一組不同」，不會告訴你是哪幾組；要知道哪幾組不同，還要做事後多重比較。

### 23.

**考點**：合併變異數 t 檢定的左尾檢定（df = 26）；用 t 表估計 p-value 的範圍

Assume that X and Y are the normal distribution with the same variance.

1. Define the test statistic and critical region for testing $H_0:\mu_X-\mu_Y=0$ against $H_1:\mu_X-\mu_Y<0$. Let α = 0.05.
2. Given that the observations of X were:
   49, 108, 110, 82, 93, 114, 134, 114, 96, 52, 101, 114, 120, 116
   and the observations of Y were:
   133, 108, 93, 119, 119, 98, 106, 131, 87, 153, 116, 129, 97, 110
   We have $\bar{X}=100.2$, $S_X=24.0$, $\bar{Y}=114.2$, $S_Y=18.1$. Calculate the value of the test statistic and state your conclusion.
3. Approximate the p-value.

#### 解答

**思路**：兩個常態母體、變異數相等但未知、兩組獨立 → 合併變異數 t 檢定。$H_1:\mu_X-\mu_Y<0$ → 左尾。

**(1) 檢定統計量與拒絕域**

$$S_p^2=\frac{(n_X-1)S_X^2+(n_Y-1)S_Y^2}{n_X+n_Y-2}$$

$$T=\frac{\bar{X}-\bar{Y}}{S_p\sqrt{\dfrac{1}{n_X}+\dfrac{1}{n_Y}}}\sim t(n_X+n_Y-2)\quad(\text{在 }H_0\text{ 下})$$

$n_X=n_Y=14$，df = 26。左尾檢定，拒絕域：

$$C=\{t\le-t_{0.05}(26)=-1.706\}$$

**(2) 計算與結論**

$$S_p^2=\frac{13\times24.0^2+13\times18.1^2}{26}=\frac{576+327.61}{2}=451.81,\qquad S_p=21.256$$

$$t=\frac{100.2-114.2}{21.256\sqrt{\frac{1}{14}+\frac{1}{14}}}=\frac{-14.0}{21.256\times0.378}=\frac{-14.0}{8.034}=\mathbf{-1.743}$$

$t=-1.743<-1.706$，落在拒絕域，**拒絕 $H_0$**。在 α = 0.05 下，有足夠證據說 $\mu_X<\mu_Y$。

**(3) p-value 近似值**

$$p\text{-value}=P(T\le-1.743)=P(T\ge1.743),\quad T\sim t(26)$$

查 df = 26 的 t 表：$t_{0.05}=1.706$、$t_{0.025}=2.056$，1.743 介於兩者之間：

$$\mathbf{0.025<p\text{-value}<0.05}\quad(\text{精確值約 }0.047)$$

p-value < 0.05，和 (2) 的結論一致。

> **觀念補充**
>
> - 兩組人數相等時，合併變異數就是兩個變異數的平均：$S_p^2=(S_X^2+S_Y^2)/2$。
> - 這題 t = −1.743 只比臨界值 −1.706 多一點點，p ≈ 0.047 也只略小於 0.05，結論很接近分界。如果 α = 0.025 或用雙尾檢定就不會拒絕，所以報告時要寫出 p-value，讀者才知道結論離分界有多近。
> - 左尾檢定的 p-value 是「t 值以下」的面積；因為 t 分配對稱，等於 $P(T\ge|t|)$，可以直接查右尾表。
> - 題目給的 $S_X=24.0$ 和用原始資料算的（約 24.6）略有出入，作答時用題目給的值即可。

---

## 第 24–29 題

### 24.

已知 box and whisker plot：

![第 24 題附圖](images/q24-1.png)

1. 中位數 me = ?
2. 全距（range）R = ?
3. interquartile range = Q3 − Q1 = ?
4. 偏態（skewness）sk > 0，< 0 或 = 0？

> 解答：尚未討論

### 25.

An analysis of a set of data reveals that the first, second and third quartiles are 45, 85, and 105 respectively. Suppose that this data set has only one peak.

1. What do these statistics tell you about the shape of the distribution? Explain your answer.
2. What does the interquartile range tell you about the data?

> 解答：尚未討論

### 26.

One of the problems which health service administration must deal is patient dissatisfaction. One common complaint centers on the amount of time that a patient must wait in order to see a doctor. In a survey to investigate waiting times, medical clinic secretaries were asked to record the waiting times (times from arrival at the clinic until seeing the doctors) for a sample of patients. The data for 1 day is given in the following table.

Waiting time (minutes)：

34, 43, 16, 8, 5, 29, 25, 14, 19, 26, 33, 78, 29, 2, 58, 17, 22, 45, 15, 11

1. Construct a stem-and-leaf display of the data. Is the distribution symmetric, positively skewed, negatively skewed, or bimodal?
2. Compute the sample mean, variance, and median.
3. Compute a 10% trimmed mean. How does the trimmed mean compare in value to the mean and median calculated in part (1).

> 解答：尚未討論

### 27.

隨機抽取某大型企業內男性及女性主管各 5 人，調查其月薪如下：（單位：萬元）

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 女性主管 | 9 | 12 | 8 | 10 | 16 |
| 男性主管 | 16 | 19 | 12 | 11 | 22 |

1. 請問男女主管平均月薪差異的 95% 信賴區間為何？
2. 請問我們是否可作結論認為此大型企業在主管薪資給付上有性別歧視的現象？

> 解答：尚未討論

### 28.

Two groups of people are surveyed. In a sample of 50 drivers who are single people, the drivers average 106 miles per week for pleasure trips. In a sample of 65 married people, the drivers average 68 miles per week for pleasure trips. The sample standard deviations are 15 and 9 miles, respectively. At α = 0.01, can it be concluded that single people do more driving for pleasure trips than married people?

> 解答：尚未討論

### 29.

The following are eight consecutive week's earnings (in US dollars) of three door-to-door vacuum cleaner salespersons employed by a given firm:

A：231, 209, 216, 243, 207, 200, 223, 184

B：215, 200, 129, 230, 218, 204, 213, 207

C：229, 213, 204, 220, 226, 208, 232, 196

Use the 0.05 level of significance to test the null hypothesis that on the average the three salespersons' weekly earning are the same.

> 解答：尚未討論

---

## 題號對照表

| 新題號 | 原本題號 | 新題號 | 原本題號 |
|---|---|---|---|
| 1 | 範例 9.5 | 13 | 範例 7.6 |
| 2 | 範例 12.1 | 14–18 | 自編類似題 |
| 3 | 範例 11.1 | 19 | 題型 669 |
| 4 | 範例 10.3 | 20 | 題型 609 |
| 5 | 範例 9.10 | 21 | 題型 582 |
| 6 | 範例 7.10 | 22 | 題型 584 |
| 7 | 範例 7.11 | 23 | 題型 514 |
| 8 | 範例 10.13 | | |
| 9 | 範例 12.6 | | |
| 10 | 範例 7.5 | | |
| 11 | 範例 13.6 | | |
| 12 | 範例 11.17 | 24–29 | 練習題 6 |