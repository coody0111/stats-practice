# 統計學練習題整理

> 數學式使用 LaTeX 語法（`$...$` 行內、`$$...$$` 獨立一行），轉成 HTML 時可搭配 KaTeX 或 MathJax 顯示。

## 目錄

- [觀念筆記](#觀念筆記)
- [第 1–4 題](#第-14-題)
- [第 5–9 題](#第-59-題)
- [第 10–13 題](#第-1013-題)
- [第 14–18 題（自編類似題）](#第-1418-題自編類似題)
- [第 19–23 題](#第-1923-題)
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

Fifteen trainees studying a programmed learning unit of a training course required 58.23 minutes to complete the unit, with a standard deviation of 8.5 minutes. Construct a 99% confidence interval for σ. Determine whether there exists significant evidence that σ is different from 10 minutes?

> 解答：尚未討論

### 2.

由依變數 Y 對自變數 X 的迴歸方程式可得 $(\hat{Y}\mid X=1)=0.6$，$(\hat{Y}\mid X=-5)=4.92$，且 $S_X=1.8$，$S_Y=2.7$。

1. 試求迴歸直線 $\hat{Y}=\hat{\alpha}+\hat{\beta}X$。
2. 試求 X 與 Y 的相關係數。

> 解答：尚未討論

### 3.

隨機抽 18 名工人，任意分成三組分別實施 A、B、C 三種訓練方法，訓練完後分別測試每人成績（每小時生產量），資料如下：

| A | 36 | 26 | 31 | 20 | 34 | 25 |
|---|---|---|---|---|---|---|
| **B** | 40 | 29 | 38 | 32 | 39 | 34 |
| **C** | 32 | 18 | 23 | 21 | 33 | 27 |

1. 由此數據檢定三種訓練方法的效果有無顯著差異，設 α = 0.05。
2. 找出 B 與 C 兩種訓練所得平均成績差額的 95% 信賴區間。

> 解答：尚未討論

### 4.

On Sunday's newspaper, I saw a large supermarket's advertisement say "Enjoy your family shopping in our place, and we will let you check out in 9 minutes." I was very curious and spent several hours randomly collecting a sample of 30 customer waiting times at counters, which produced a mean of 9.8 and standard deviation of 2.5 minutes. With α = 0.05, please help me to complete this hypothesis test by using

1. critical value approach;
2. p-value approach;
3. C.I. approach.

#### 解答（討論過的部分）

$H_0:\mu\le 9$，$H_1:\mu>9$（右尾檢定）

- **(1) 臨界值法**：$Z_0=\dfrac{9.8-9}{2.5/\sqrt{30}}\approx 1.75 > 1.645$，拒絕 $H_0$。
- **(3) 信賴區間法**：右尾檢定對應**下界**單邊信賴區間
  $$\bar{x}-z_{0.05}\frac{s}{\sqrt{n}}=9.8-1.645\times\frac{2.5}{\sqrt{30}}\approx 9.049$$
  95% 單邊 C.I. 為 $(9.049,\ \infty)$。9 不在區間內，拒絕 $H_0$，與臨界值法一致。
- (2) p-value 法：尚未討論

---

## 第 5–9 題

### 5.

A manufacturing process has produced millions of light bulbs with a mean life μ = 14,000 hours, and σ = 2,000 hours. A new process produced a sample of 25 bulbs with $\bar{X}$ = 14,740 (but assume σ remains unchanged at 2,000). Construct a one-sided 95% confidence interval to show how good the new process is. Do we have sufficient evidence to say that the new process performs better?

#### 解答

單邊 95% 信賴下界：

$$14{,}740-1.645\times\frac{2{,}000}{\sqrt{25}}=14{,}740-658=\mathbf{14{,}082}$$

區間為 $(14{,}082,\ \infty)$。14,000 不在區間內，所以**有足夠證據**說新製程比較好。

### 6.

The service time for customers coming through a checkout counter in a retail store are independent random variable with a mean of 1.5 minutes and a variance of 1.0. Please evaluate the possibility that 100 customers can be served in less than 2 hours of total service time.

#### 解答

用中央極限定理，$\sum X_i \approx N(150,\ 100)$。2 小時 = 120 分鐘。

$$P\left(\sum X_i<120\right)=P\left(Z<\frac{120-150}{10}\right)=P(Z<-3)=\mathbf{0.0013}$$

### 7.

Surveys indicate that an adult between the age 20 and 30 years of age spends a mean of 6 hours per day either watching TV or listening to the radio. The standard deviation of the amount of time spent doing these activities is one hour. If a sample of 49 adults between the ages of 20 and 30 years of age was drawn, what is the probability that the average spend time of the 49 adults is greater than 5.8 hours?

#### 解答

$\bar{X}\approx N(6,\ 1/49)$

$$P(\bar{X}>5.8)=P\left(Z>\frac{-0.2}{1/7}\right)=P(Z>-1.4)=\mathbf{0.9192}$$

### 8.

Two methods for teaching reading were applied to two randomly selected groups of elementary schoolchildren and then compared on the basis of a reading comprehension test given at the end of the learning period. The sample means and variances computed from the test scores are shown in the accompanying table. Do the data present sufficient evidence to indicate a difference in the mean scores for the populations associated with the two teaching methods? What can be said about the attained significance level? What assumptions are required? What would you conclude at the α = .05 level of significance?

| | Method I | Method II |
|---|---|---|
| Number of children in group | 11 | 14 |
| $\bar{Y}$ | 64 | 69 |
| $S^2$ | 52 | 71 |

#### 解答

合併變異數 t 檢定，$H_0:\mu_1=\mu_2$，$H_1:\mu_1\ne\mu_2$

- $S_p^2=\dfrac{10\times52+13\times71}{23}=62.74$
- $t=\dfrac{64-69}{\sqrt{62.74\left(\frac{1}{11}+\frac{1}{14}\right)}}=\dfrac{-5}{3.19}=\mathbf{-1.567}$
- df = 23，$t_{0.025}=2.069$。$|t|<2.069$，**不拒絕 $H_0$**，兩種教學法沒有顯著差異。
- 達成顯著水準（p-value）：$0.10<p<0.20$，約 0.13。
- 假設：兩母體為常態、兩組是獨立的隨機樣本、兩母體變異數相等（$F=71/52=1.37$，相等的假設合理）。

### 9.

The sales manager of a click-and-mortar company believes that internet advertisement is the most effective way to market their products. The sales manager recorded the amount of money spent on advertising and the amount of sales for 20 randomly selected months. The average cost for internet advertising for the 20 months was \$110,000. The average sale volume for the 20 months was \$675,000. The following sample statistics were found from the data for the 20 months.

$$\sum(X-\bar{X})^2=205.3,\quad \sum(Y-\bar{Y})^2=341.6,\quad \sum(X-\bar{X})(Y-\bar{Y})=198.4$$

where Y represents the sales volume (in thousands of dollars) and X represents the internet advertising costs (in thousands of dollars).

1. Calculate the least squares estimated regression line.
2. Compute the coefficient of determination.
3. Find a 95% prediction interval for the monthly sales volume if the internet advertising expenditure during one particular month is \$120,000.
4. What are the necessary assumptions for the validity of the procedure in part (3).

#### 解答（單位：千美元）

**(1)** $b=198.4/205.3=0.9664$，$a=675-0.9664\times110=568.70$

$$\hat{Y}=568.70+0.9664X$$

**(2)** $R^2=\dfrac{198.4^2}{205.3\times341.6}=\mathbf{0.5613}$

**(3)**
- $\hat{Y}_0=568.70+0.9664\times120=684.66$
- $SSE=341.6-0.9664\times198.4=149.87$，$s^2=149.87/18=8.326$，$s=2.886$
- 誤差範圍 $=t_{0.025,18}\times s\times\sqrt{1+\frac{1}{20}+\frac{(120-110)^2}{205.3}}=2.101\times2.886\times1.240=7.52$
- **預測區間 = (677.15, 692.18)**，約 \$677,150 到 \$692,180

**(4)**
- X 與 Y 是線性關係
- 誤差項彼此獨立
- 誤差項服從常態分配
- 誤差項變異數固定（同質性）

---

## 第 10–13 題

### 10.

甲、乙兩組母體都是常態分配，且標準差都等於 4，但甲母體比乙母體的平均數多 4，試問：

1. 從甲、乙兩母體各隨機抽 1 個樣本，抽到甲的樣本比乙的樣本大的機會是多少？
2. 從甲、乙兩母體各隨機抽 8 個樣本，抽到甲的樣本平均數比乙的樣本平均數大的機會是多少？
3. 每次從甲、乙兩個母體各隨機抽 1 個樣本，共抽 8 次，這 8 次數據都是甲比乙大的機會是多少？
4. 每次從甲、乙兩個母體各隨機抽 1 個樣本，共抽 8 次，這 8 次數據中，甲比乙大至少 3 次的機會是多少？

#### 解答

**(1)** $X-Y\sim N(4,\ 4^2+4^2=32)$

$$P(X-Y>0)=P\left(Z>\frac{-4}{\sqrt{32}}\right)=P(Z>-0.71)=\mathbf{0.7611}$$

**(2)** $\bar{X}-\bar{Y}\sim N(4,\ 32/8=4)$

$$P(\bar{X}-\bar{Y}>0)=P(Z>-2)=\mathbf{0.9772}$$

**(3)** 8 次互相獨立：$(0.7611)^8=\mathbf{0.1126}$

**(4)** 令 W 為 8 次中甲比乙大的次數，$W\sim B(8,\ 0.7611)$

$$P(W\ge3)=1-\sum_{w=0}^{2}\binom{8}{w}(0.7611)^w(0.2389)^{8-w}=\mathbf{0.9967}$$

### 11.

A salesperson makes five calls per day. A sample of 200 days gives the frequencies of sales volumes listed below

| Numbers of Sales | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Observed Frequency (days) | 10 | 38 | 69 | 63 | 18 | 2 |

Assume the population is binomial distribution with a probability of purchase p equal to 0.50. Should the hypothesis of a binomial distribution be rejected at the 5% significance level?

#### 解答

卡方適合度檢定，$H_0$：資料服從 $B(5,\ 0.5)$

| 銷售數 | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 觀察次數 O | 10 | 38 | 69 | 63 | 18 | 2 |
| 期望次數 E | 6.25 | 31.25 | 62.5 | 62.5 | 31.25 | 6.25 |
| $(O-E)^2/E$ | 2.25 | 1.458 | 0.676 | 0.004 | 5.618 | 2.89 |

- 每一組期望次數都 ≥ 5，不用合併組別。
- $\chi^2=\mathbf{12.896}$
- p 為題目給定，不用估計參數，df = 6 − 1 = 5，$\chi^2_{0.05}(5)=11.07$
- 12.896 > 11.07，**拒絕 $H_0$**，資料不服從 $B(5,\ 0.5)$。

### 12.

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

a = 5，b = 3，每格 n = 10，N = 150

**(1)**

| Source | SS | df | MS | F |
|---|---|---|---|---|
| Detergent | 2967.427 | 4 | 741.857 | 6.717 |
| Water | 3937.08 | 2 | 1968.54 | 17.824 |
| Det × Water | 2452.053 | 8 | 306.507 | 2.775 |
| Error | 14910.00 | 135 | 110.444 | |
| Total | 24266.560 | 149 | | |

Water SS = 1968.54 × 2；Error SS = Total SS − 其他三項 SS。

**(2)** $F=6.717>F_{0.05}(4,135)\approx2.44$，**拒絕 $H_0$**，五種洗衣粉的白度有顯著差異。

**(3)** $F=17.824>F_{0.05}(2,135)\approx3.06$，**拒絕 $H_0$**，三種水溫的白度有顯著差異。

**(4)** $F=2.775>F_{0.05}(8,135)\approx2.01$，**拒絕 $H_0$**，洗衣粉與水溫之間有交互作用。

**(5)** 應**先檢定交互作用**。交互作用顯著，表示某一因子的效果會隨另一因子的水準改變，這時直接解釋主效應會誤導，應改看各格平均數，例如在每一種水溫下分別比較五種洗衣粉（單純效應分析）。

### 13.

已知某校全部大四畢業生之學業成績服從常態分佈，今從該校大四畢業生中隨機抽取 16 位之學業成績。

1. 試求此 16 位之平均學業成績與該校全部大四畢業生之平均成績的差不超過該校全部大四畢業生學業成績標準差之一半的機率。
2. 若沒有假設常態分佈，則此 16 位之平均學業成績與該校全部大四畢業生之平均成績的差不超過 0.5 個該校全部大四畢業生學業成績標準差之機率至少為何？

#### 解答

**(1)** $\bar{X}\sim N(\mu,\ \sigma^2/16)$，$\sigma_{\bar{X}}=\sigma/4$

$$P\left(|\bar{X}-\mu|<\frac{\sigma}{2}\right)=P\left(|Z|<\frac{\sigma/2}{\sigma/4}\right)=P(|Z|<2)=\mathbf{0.9544}$$

**(2)** 沒有常態假設，用柴比雪夫不等式。$0.5\sigma=k\times\sigma/4$，得 $k=2$

$$P(|\bar{X}-\mu|<2\sigma_{\bar{X}})\ge1-\frac{1}{2^2}=\mathbf{0.75}$$

---

## 第 14–18 題（自編類似題）

### 14.

一個常態分配的母群，平均數 μ = 80，標準差 σ = 12。由此母群獨立抽取兩組樣本，$N_1=36$、$N_2=21$。

- (A) 求兩樣本平均數之差 $\bar{X}_1-\bar{X}_2$ 大於 3 的機率。
- (B) 第二組樣本標準差 $S_2$（不偏估計值）介於 9 與 15 之間的機率約為何？請說明查哪一個分配表，及如何利用該表求得機率。

#### 解答

**(A)** $\bar{X}_1-\bar{X}_2\sim N(0,\ 144/36+144/21)=N(0,\ 10.857)$，標準差 = 3.295

$$P(\bar{X}_1-\bar{X}_2>3)=P(Z>0.91)=\mathbf{0.1814}$$

**(B)** 查卡方分配表：$(N_2-1)S^2/\sigma^2\sim\chi^2(20)$

- S = 9：$\chi^2=20\times81/144=11.25$
- S = 15：$\chi^2=20\times225/144=31.25$
- 所求 $=P(11.25<\chi^2_{20}<31.25)$
- 查 df = 20：下尾 5% 的點為 10.851，上尾 5% 的點為 31.410，兩值與 11.25、31.25 非常接近
- 機率約為 0.95 − 0.05 = **0.90**（精確值 0.8875）

### 15.

40 名學生分別測量了體重 X'（kg）與身高 Y'（cm），為了計算方便，先進行資料轉換，使 $X=(X'-60)/5$；$Y=(Y'-170)/4$，經計算獲得下列資料（S 為不偏估計值）：

$$N=40,\quad \bar{X}=0.8,\quad \bar{Y}=-0.5,\quad S_X=1.5,\quad S_Y=2.0,\quad \sum X_iY_i=60.0$$

- (A) 求身高與體重的相關係數 $r_{X'Y'}$。
- (B) 求由體重預測身高的迴歸方程式 $\hat{Y}'=a+bX'$（以原始單位表示）。
- (C) 若某生體重為 70 kg，預測其身高。

#### 解答

**(A)** 線性轉換不改變相關係數，$r_{X'Y'}=r_{XY}$

$$r=\frac{\sum XY-N\bar{X}\bar{Y}}{(N-1)S_XS_Y}=\frac{60+16}{39\times1.5\times2}=\frac{76}{117}=\mathbf{0.6496}$$

**(B)**
- $S_{X'}=5\times1.5=7.5$，$S_{Y'}=4\times2=8$
- $\bar{X}'=60+5(0.8)=64$，$\bar{Y}'=170+4(-0.5)=168$
- $b=r\cdot S_{Y'}/S_{X'}=0.6496\times8/7.5=0.6929$
- $a=168-0.6929\times64=123.66$

$$\hat{Y}'=123.66+0.6929X'$$

**(C)** $\hat{Y}'=123.66+0.6929\times70=\mathbf{172.16}$ cm

### 16.

丟一枚銅板 150 次，檢定 $H_0:p=0.5$ 對 $H_1:p>0.5$，α = 0.05，以常態分配近似並做連續性修正。

- (A) 正面次數至少為多少時應拒絕 $H_0$？
- (B) 若真實的正面機率 p = 0.6，此檢定的檢定力為多少？

#### 解答

**(A)** $H_0$ 下：μ = 75，$\sigma=\sqrt{37.5}=6.124$

$$\frac{c-0.5-75}{6.124}\ge1.645\ \Rightarrow\ c\ge85.57$$

正面**至少 86 次**拒絕 $H_0$。

**(B)** p = 0.6：μ = 90，$\sigma=\sqrt{36}=6$

$$\text{檢定力}=P(X\ge86)=P\left(Z\ge\frac{85.5-90}{6}\right)=P(Z\ge-0.75)=\mathbf{0.7734}$$

### 17.

某團體中，身高的平均數為 168 cm、標準差為 6 cm；體重的平均數為 60 kg、標準差為 8 kg；身高與體重的相關係數 r = 0.75。已知該團體中某成員體重為 72 kg。

- (A) 請以區間估計該成員的身高，使該區間有 95% 的機會包含該成員的正確身高。
- (B) 該成員身高超過 180 cm 的機率為何？

#### 解答

**(A)**
- $Z_X=(72-60)/8=1.5$
- $\hat{Y}=168+0.75\times1.5\times6=174.75$
- 估計標準誤 $=6\sqrt{1-0.75^2}=3.969$
- 95% 區間 $=174.75\pm1.96\times3.969=\mathbf{(166.97,\ 182.53)}$

**(B)** $P(Y>180)=P\left(Z>\dfrac{180-174.75}{3.969}\right)=P(Z>1.32)=\mathbf{0.0934}$

### 18.

由兩個常態母群各隨機抽取一組樣本，得 $N_1=16$、$S_1^2=20$；$N_2=21$、$S_2^2=12$。

- (A) 求 $\sigma_1^2/\sigma_2^2$ 的 95% 信賴區間。
- (B) 根據 (A) 的結果，是否可認為兩母群的變異數不同？

#### 解答

**(A)** 查 F 分配表：$F_{0.025}(15,20)=2.57$，$F_{0.025}(20,15)=2.76$

- 下界 $=\dfrac{S_1^2/S_2^2}{F_{0.025}(15,20)}=\dfrac{20/12}{2.57}=0.648$
- 上界 $=\dfrac{S_1^2}{S_2^2}\times F_{0.025}(20,15)=\dfrac{20}{12}\times2.76=4.59$
- 95% 信賴區間：**(0.648, 4.59)**

（為什麼下界用除、上界用乘，見[觀念筆記 2](#2-兩母體變異數比的信賴區間為什麼下界用除上界用乘)）

**(B)** 區間包含 1，**沒有足夠證據**說兩母群的變異數不同。

There is insufficient evidence to conclude that the two population variances are different.

---

## 第 19–23 題

### 19.

Toyota 汽車公司想瞭解其客戶喜愛的車種是否與其婚姻狀況有關（Tercel 與 Camry），因而統計了以下的數據：

| | 未婚 | 已婚 | 離婚 | 寡居 | Total |
|---|---|---|---|---|---|
| Tercel | 46 | 37 | 10 | 7 | 100 |
| Camry | 48 | 104 | 24 | 24 | 200 |
| Total | 94 | 141 | 34 | 31 | 300 |

試問：在 5% 顯著水準下，客戶喜愛購買的車種是否與婚姻狀況有關？

#### 解答

① $H_0$：車種與婚姻狀況無關；$H_1$：車種與婚姻狀況有關

② α = 0.05

③ 期望次數 $E_{ij}=\dfrac{\text{列總和}\times\text{行總和}}{300}$

| | 未婚 | 已婚 | 離婚 | 寡居 |
|---|---|---|---|---|
| Tercel | 31.33 | 47 | 11.33 | 10.33 |
| Camry | 62.67 | 94 | 22.67 | 20.67 |

每一格期望次數都 ≥ 5。

④ 檢定統計量與拒絕域

$$\chi^2=\sum_{i=1}^{2}\sum_{j=1}^{4}\frac{(O_{ij}-E_{ij})^2}{E_{ij}}\sim\chi^2\big((2-1)(4-1)\big)=\chi^2(3)$$

$$RR=\{\chi^2\ge\chi^2_{0.05}(3)=7.815\}$$

⑤ $\chi^2=\sum\sum\dfrac{O_{ij}^2}{E_{ij}}-300=\mathbf{15.34}$（課本寫 15.349，是期望次數四捨五入造成的差異）

⑥ 15.34 > 7.815，**拒絕 $H_0$**：客戶喜愛購買的車種與婚姻狀況有關。p-value 約 0.0015。

### 20.

某工管人員研究握力（X）與抬舉重量（Y）之間的關係，他找了 20 位受測者搜集資料，並將結果整理如下：

$$n=20,\ \sum X_i=550,\ \sum Y_i=1620,\ \sum X_i^2=16080,\ \sum Y_i^2=135000,\ \sum X_iY_i=45900$$

1. 試求 X 與 Y 間的相關係數 r；並檢定是否顯著（α = 0.05）。
2. 試求 X 預測 Y 的線型迴歸；並檢定其顯著性（α = 0.05）。
3. 某人的握力為 30，試求其抬舉重量的 95% 信賴區間。

> 解答：尚未討論

### 21.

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

> 解答：尚未討論

### 22.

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
3. Construct simultaneous confidence intervals for the pairwise comparisons $\mu_1-\mu_2$, $\mu_2-\mu_3$, $\mu_1-\mu_3$ such that the joint confidence coefficient is at least 94%. What information is provided by the confidence intervals?

> 解答：尚未討論

### 23.

Assume that X and Y are the normal distribution with the same variance.

1. Define the test statistic and critical region for testing $H_0:\mu_X-\mu_Y=0$ against $H_1:\mu_X-\mu_Y<0$. Let α = 0.05.
2. Given that the observations of X were:
   49, 108, 110, 82, 93, 114, 134, 114, 96, 52, 101, 114, 120, 116
   and the observations of Y were:
   133, 108, 93, 119, 119, 98, 106, 131, 87, 153, 116, 129, 97, 110
   We have $\bar{X}=100.2$, $S_X=24.0$, $\bar{Y}=114.2$, $S_Y=18.1$. Calculate the value of the test statistic and state your conclusion.
3. Approximate the p-value.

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
| 12 | 範例 11.17 | | |