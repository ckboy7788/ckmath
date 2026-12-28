const PRACTICE={
 "da-01": {
  "kind": "single",
  "q": "<p>某校甲班 25 人平均 64 分，乙班 35 人平均 76 分。兩班合起來平均多少分？</p>",
  "op": [
   "69",
   "70",
   "71",
   "72"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mfrac><mrow><mn>25</mn><mo>×</mo><mn>64</mn><mo>+</mo><mn>35</mn><mo>×</mo><mn>76</mn></mrow><mrow><mn>60</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>4260</mn></mrow><mrow><mn>60</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>71</mn></math>。</span></p>"
 },
 "da-02": {
  "kind": "single",
  "q": "<p>存款三年的利率換算成倍數，總共變成 1.331 倍。平均每年成長多少？</p>",
  "op": [
   "10%",
   "11%",
   "11.03%",
   "33.1%"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mn>1.1</mn></mrow><mrow><mn>3</mn></mrow></msup><mo>=</mo><mn>1.331</mn></math>，</span>平均每年 1.1 倍，成長 10%。</p>"
 },
 "da-03": {
  "kind": "single",
  "q": "<p>五個數據 2、3、5、6、<math displaystyle=\"true\"><mi>x</mi></math> 的平均數是 6，<math displaystyle=\"true\"><mi>x</mi></math> 和中位數各是多少？</p>",
  "op": [
   "<span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>14</mn></math>，</span>中位數 6",
   "<span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>14</mn></math>，</span>中位數 5",
   "<span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>6</mn></math>，</span>中位數 5",
   "<span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>10</mn></math>，</span>中位數 5"
  ],
  "a": "B",
  "sol": "<p>總和是 30，<math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>30</mn><mo>−</mo><mn>16</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>14</mn></math>。</span></p><p>排好是 2、3、5、6、14，中位數是 5。</p>"
 },
 "da-04": {
  "kind": "single",
  "q": "<p>15 個數據由小到大排列，<math displaystyle=\"true\"><msub><mrow><mi>P</mi></mrow><mrow><mn>30</mn></mrow></msub></math> 是第幾個數據？</p>",
  "op": [
   "第 4 個",
   "第 4 和第 5 個的平均",
   "第 5 個",
   "第 6 個"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>15</mn><mo>×</mo><mn>0.3</mn><mo>=</mo><mn>4.5</mn></math>，</span>不是整數，進位到第 5 個。</p>"
 },
 "da-05": {
  "kind": "single",
  "q": "<p>數據 12、7、9、15、20、11、8、18 的第三四分位數是多少？</p>",
  "op": [
   "15",
   "16.5",
   "18",
   "17"
  ],
  "a": "B",
  "sol": "<p>排好是 7、8、9、11、12、15、18、20。<span class=\"nb\"><math displaystyle=\"true\"><mn>8</mn><mo>×</mo><mn>0.75</mn><mo>=</mo><mn>6</mn></math>。</span></p><p>第 6、7 個的平均是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>15</mn><mo>+</mo><mn>18</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo>=</mo><mn>16.5</mn></math>。</span></p>"
 },
 "da-06": {
  "kind": "multi",
  "q": "<p>全校 600 人的測驗，<math displaystyle=\"true\"><msub><mrow><mi>P</mi></mrow><mrow><mn>70</mn></mrow></msub><mo>=</mo><mn>82</mn></math> 分。下列哪些一定正確？</p>",
  "op": [
   "至少有 420 人的分數小於或等於 82",
   "至少有 180 人的分數大於或等於 82",
   "平均分數是 82",
   "82 分的人答對了 70% 的題目",
   "中位數不會超過 82"
  ],
  "a": "ABE",
  "sol": "<p>A：<span class=\"nb\"><math displaystyle=\"true\"><mn>600</mn><mo>×</mo><mn>0.7</mn><mo>=</mo><mn>420</mn></math>。</span>B：<span class=\"nb\"><math displaystyle=\"true\"><mn>600</mn><mo>×</mo><mn>0.3</mn><mo>=</mo><mn>180</mn></math>。</span></p><p>E：<math displaystyle=\"true\"><msub><mrow><mi>P</mi></mrow><mrow><mn>50</mn></mrow></msub></math> 不會超過 <span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>P</mi></mrow><mrow><mn>70</mn></mrow></msub></math>。</span>C、D 和百分位數沒有關係。</p>"
 },
 "da-07": {
  "kind": "single",
  "q": "<p>數據 3、5、5、7 的標準差是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><msqrt><mrow><mn>2</mn></mrow></msqrt></math>",
   "2",
   "<math displaystyle=\"true\"><mn>2</mn><msqrt><mrow><mn>2</mn></mrow></msqrt></math>",
   "1"
  ],
  "a": "A",
  "sol": "<p>平均是 5，離均差平方的平均是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>4</mn><mo>+</mo><mn>0</mn><mo>+</mo><mn>0</mn><mo>+</mo><mn>4</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>=</mo><mn>2</mn></math>。</span></p>"
 },
 "da-08": {
  "kind": "single",
  "q": "<p>8 個數據的平均是 6，平方的總和是 416，標準差是多少？</p>",
  "op": [
   "16",
   "<math displaystyle=\"true\"><msqrt><mrow><mn>46</mn></mrow></msqrt></math>",
   "8",
   "4"
  ],
  "a": "D",
  "sol": "<p><math displaystyle=\"true\"><msup><mrow><mi>σ</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><mfrac><mrow><mn>416</mn></mrow><mrow><mn>8</mn></mrow></mfrac><mo>−</mo><mn>36</mn></math><wbr><math displaystyle=\"true\"><mo>=</mo><mn>52</mn><mo>−</mo><mn>36</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>16</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>σ</mi><mo>=</mo><mn>4</mn></math>。</span></p>"
 },
 "da-09": {
  "kind": "multi",
  "q": "<p>下列哪些正確？</p>",
  "op": [
   "離均差全部相加是 0",
   "標準差可能是負的",
   "所有數據都相同時，標準差是 0",
   "數據越分散，標準差越大",
   "標準差的單位和原數據相同"
  ],
  "a": "ACDE",
  "sol": "<p>標準差是開根號得到的，不會是負的。</p>"
 },
 "da-10": {
  "kind": "single",
  "q": "<p>一組數據的平均是 20，標準差是 4。每個數據都乘以 −3 再加 5，新的平均和標準差是？</p>",
  "op": [
   "平均 −55，標準差 −12",
   "平均 −55，標準差 12",
   "平均 −55，標準差 17",
   "平均 65，標準差 12"
  ],
  "a": "B",
  "sol": "<p>平均：<span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo>×</mo><mn>20</mn><mo>+</mo><mn>5</mn><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>55</mn></math>。</span>標準差：<span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mo>×</mo><mn>4</mn><mo>=</mo><mn>12</mn></math>。</span></p>"
 },
 "da-11": {
  "kind": "single",
  "q": "<p>全班平均 60 分，標準差 15 分。小明的 <math displaystyle=\"true\"><mi>z</mi></math> 分數是 1.2，他考了幾分？</p>",
  "op": [
   "72",
   "75",
   "78",
   "61.2"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>60</mn><mo>+</mo><mn>1.2</mn><mo>×</mo><mn>15</mn><mo>=</mo><mn>78</mn></math>。</span></p>"
 },
 "da-12": {
  "kind": "single",
  "q": "<p>攝氏溫度的標準差是 5 度。換成華氏，<span class=\"nb\"><math displaystyle=\"true\"><mi>F</mi><mo>=</mo><mfrac><mrow><mn>9</mn></mrow><mrow><mn>5</mn></mrow></mfrac><mi>C</mi><mo>+</mo><mn>32</mn></math>，</span>華氏溫度的<strong>變異數</strong>是多少？</p>",
  "op": [
   "9",
   "25",
   "41",
   "81"
  ],
  "a": "D",
  "sol": "<p>標準差是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>9</mn></mrow><mrow><mn>5</mn></mrow></mfrac><mo>×</mo><mn>5</mn><mo>=</mo><mn>9</mn></math>，</span>變異數是 81。</p>"
 },
 "da-13": {
  "kind": "single",
  "q": "<p>下列哪一個相關係數，表示點最接近一條直線？</p>",
  "op": [
   "0.6",
   "−0.9",
   "0",
   "0.85"
  ],
  "a": "B",
  "sol": "<p>看絕對值，<math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>−</mo><mn>0.9</mn><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo></math> 最接近 1。</p>"
 },
 "da-14": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi></math>、</span><math displaystyle=\"true\"><mi>y</mi></math> 的相關係數是 −0.4。令 <span class=\"nb\"><math displaystyle=\"true\"><mi>u</mi><mo>=</mo><mn>5</mn><mo>−</mo><mn>2</mn><mi>x</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>v</mi><mo>=</mo><mn>1</mn><mo>−</mo><mi>y</mi></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>u</mi></math>、</span><math displaystyle=\"true\"><mi>v</mi></math> 的相關係數是多少？</p>",
  "op": [
   "0.4",
   "−0.8",
   "−0.4",
   "0.8"
  ],
  "a": "C",
  "sol": "<p>乘上去的數是 −2 和 −1，相乘是正的，相關係數不變。</p>"
 },
 "da-15": {
  "kind": "multi",
  "q": "<p>關於相關係數，下列哪些正確？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>r</mi></math> 一定在 −1 和 1 之間",
   "<math displaystyle=\"true\"><mi>r</mi><mo>=</mo><mn>0</mn></math> 表示兩組數據完全沒有任何關係",
   "<math displaystyle=\"true\"><mi>r</mi><mo>=</mo><mn>1</mn></math> 時，所有的點在一條斜率為正的直線上",
   "<math displaystyle=\"true\"><mi>r</mi><mo>=</mo><mn>0.9</mn></math> 表示 <math displaystyle=\"true\"><mi>x</mi></math> 是 <math displaystyle=\"true\"><mi>y</mi></math> 的原因",
   "把身高由公分換成公尺，<math displaystyle=\"true\"><mi>r</mi></math> 不變"
  ],
  "a": "ACE",
  "sol": "<p>B：可能有彎曲的關係。D：相關不代表因果。</p>"
 },
 "da-16": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>S</mi></mrow><mrow><mi>x</mi><mi>y</mi></mrow></msub><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>12</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>S</mi></mrow><mrow><mi>x</mi><mi>x</mi></mrow></msub><mo>=</mo><mn>9</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>S</mi></mrow><mrow><mi>y</mi><mi>y</mi></mrow></msub><mo>=</mo><mn>25</mn></math>，</span>相關係數是多少？</p>",
  "op": [
   "−0.8",
   "0.8",
   "−0.48",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mfrac><mrow><mn>4</mn></mrow><mrow><mn>75</mn></mrow></mfrac></math>"
  ],
  "a": "A",
  "sol": "<p><math displaystyle=\"true\"><mfrac><mrow><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>12</mn></mrow><mrow><msqrt><mrow><mn>9</mn><mo>×</mo><mn>25</mn></mrow></msqrt></mrow></mfrac><mo>=</mo><mfrac><mrow><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>12</mn></mrow><mrow><mn>15</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>0.8</mn></math>。</span></p>"
 },
 "da-17": {
  "kind": "single",
  "q": "<p>三對數據 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>6</mn><mo stretchy=\"false\">)</mo></math>、</span><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>4</mn><mo stretchy=\"false\">)</mo></math> 的相關係數是多少？</p>",
  "op": [
   "1",
   "0",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "0.5"
  ],
  "a": "D",
  "sol": "<p>平均是 2 和 4。離均差：−1、0、1 和 −2、2、0。</p><p><span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>S</mi></mrow><mrow><mi>x</mi><mi>y</mi></mrow></msub><mo>=</mo><mn>2</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>S</mi></mrow><mrow><mi>x</mi><mi>x</mi></mrow></msub><mo>=</mo><mn>2</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>S</mi></mrow><mrow><mi>y</mi><mi>y</mi></mrow></msub><mo>=</mo><mn>8</mn></math>，</span><math displaystyle=\"true\"><mi>r</mi><mo>=</mo><mfrac><mrow><mn>2</mn></mrow><mrow><msqrt><mrow><mn>16</mn></mrow></msqrt></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>0.5</mn></math>。</span></p>"
 },
 "da-18": {
  "kind": "single",
  "q": "<p>四個點 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>7</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>、</span><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>4</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 的相關係數是多少？</p>",
  "op": [
   "−2",
   "−1",
   "1",
   "0"
  ],
  "a": "B",
  "sol": "<p>四個點都在 <math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mi>x</mi><mo>+</mo><mn>9</mn></math> 上，斜率是負的，<span class=\"nb\"><math displaystyle=\"true\"><mi>r</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math>。</span></p>"
 },
 "da-19": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>y</mi></math> 對 <math displaystyle=\"true\"><mi>x</mi></math> 的最適直線是 <span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>0.8</mn><mi>x</mi><mo>+</mo><mn>12</mn></math>，</span><math displaystyle=\"true\"><mi>x</mi></math> 的平均是 45，<math displaystyle=\"true\"><mi>y</mi></math> 的平均是多少？</p>",
  "op": [
   "36",
   "45",
   "48",
   "57"
  ],
  "a": "C",
  "sol": "<p>直線通過 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><msub><mrow><mi>μ</mi></mrow><mrow><mi>x</mi></mrow></msub><mo>,</mo><msub><mrow><mi>μ</mi></mrow><mrow><mi>y</mi></mrow></msub><mo stretchy=\"false\">)</mo></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>0.8</mn><mo>×</mo><mn>45</mn><mo>+</mo><mn>12</mn><mo>=</mo><mn>48</mn></math>。</span></p>"
 },
 "da-20": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>μ</mi></mrow><mrow><mi>x</mi></mrow></msub><mo>=</mo><mn>10</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>σ</mi></mrow><mrow><mi>x</mi></mrow></msub><mo>=</mo><mn>2</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>μ</mi></mrow><mrow><mi>y</mi></mrow></msub><mo>=</mo><mn>30</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>σ</mi></mrow><mrow><mi>y</mi></mrow></msub><mo>=</mo><mn>5</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>r</mi><mo>=</mo><mn>0.6</mn></math>。</span><math displaystyle=\"true\"><mi>y</mi></math> 對 <math displaystyle=\"true\"><mi>x</mi></math> 的最適直線是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>0.6</mn><mi>x</mi><mo>+</mo><mn>24</mn></math>",
   "<math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>1.5</mn><mi>x</mi><mo>+</mo><mn>15</mn></math>",
   "<math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>2.5</mn><mi>x</mi><mo>+</mo><mn>5</mn></math>",
   "<math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>0.24</mn><mi>x</mi><mo>+</mo><mn>27.6</mn></math>"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><mi>m</mi><mo>=</mo><mn>0.6</mn><mo>×</mo><mfrac><mrow><mn>5</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>1.5</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>−</mo><mn>30</mn><mo>=</mo><mn>1.5</mn><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>10</mn><mo stretchy=\"false\">)</mo></math>。</span></p>"
 },
 "da-21": {
  "kind": "single",
  "q": "<p>數據 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>4</mn><mo>,</mo><mn>6</mn><mo stretchy=\"false\">)</mo></math>，</span><math displaystyle=\"true\"><mi>y</mi></math> 對 <math displaystyle=\"true\"><mi>x</mi></math> 的最適直線預測 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>5</mn></math> 時的 <math displaystyle=\"true\"><mi>y</mi></math> 是多少？</p>",
  "op": [
   "6",
   "6.5",
   "7",
   "5.8"
  ],
  "a": "B",
  "sol": "<p>平均是 2.5 和 3。兩個離均差相乘是 3、0、−0.5、4.5，<span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>S</mi></mrow><mrow><mi>x</mi><mi>y</mi></mrow></msub><mo>=</mo><mn>7</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>S</mi></mrow><mrow><mi>x</mi><mi>x</mi></mrow></msub><mo>=</mo><mn>5</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mi>m</mi><mo>=</mo><mn>1.4</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mo>+</mo><mn>1.4</mn><mo>×</mo><mn>2.5</mn><mo>=</mo><mn>6.5</mn></math>。</span></p>"
 }
};
