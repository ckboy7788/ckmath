const PRACTICE={
 "ds-01": {
  "kind": "single",
  "q": "<p>擲 3 枚公正硬幣，<math displaystyle=\"true\"><mi>X</mi></math> 是正面的個數，<math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo>=</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>8</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>"
  ],
  "a": "B",
  "sol": "<p>8 種裡有 3 種剛好兩個正面。</p>"
 },
 "ds-02": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo>=</mo><mi>k</mi><mo stretchy=\"false\">)</mo></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mi>c</mi></mrow><mrow><mi>k</mi></mrow></mfrac></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>k</mi><mo>=</mo><mn>1</mn></math>、</span>2、3，<math displaystyle=\"true\"><mi>c</mi></math> 是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>11</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>6</mn></mrow><mrow><mn>11</mn></mrow></mfrac></math>"
  ],
  "a": "D",
  "sol": "<p><math displaystyle=\"true\"><mi>c</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>11</mn></mrow><mrow><mn>6</mn></mrow></mfrac><mi>c</mi></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>1</mn></math>。</span></p>"
 },
 "ds-03": {
  "kind": "single",
  "q": "<p>擲兩顆骰子，<math displaystyle=\"true\"><mi>X</mi></math> 是較大的點數（相同就取那個數），<math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo>=</mo><mn>4</mn><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>7</mn></mrow><mrow><mn>36</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>9</mn></mrow></mfrac></math>"
  ],
  "a": "A",
  "sol": "<p>兩顆都不超過 4 有 16 種，都不超過 3 有 9 種，相減是 7 種。</p>"
 },
 "ds-04": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>X</mi></math> 是 1、3、6 的機率是 0.2、0.5、0.3，<math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "3",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>10</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>",
   "3.5",
   "4"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>0.2</mn><mo>+</mo><mn>1.5</mn><mo>+</mo><mn>1.8</mn><mo>=</mo><mn>3.5</mn></math>。</span></p>"
 },
 "ds-05": {
  "kind": "single",
  "q": "<p>付 20 元玩一次遊戲，擲一顆骰子，出現 6 點得 60 元，出現 5 點得 30 元，其他沒有錢。平均每次賺多少元？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn></math>",
   "15",
   "5",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>20</mn></math>"
  ],
  "a": "A",
  "sol": "<p>得到的錢的期望值是 <span class=\"nb\"><math displaystyle=\"true\"><mn>10</mn><mo>+</mo><mn>5</mn><mo>=</mo><mn>15</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>15</mn><mo>−</mo><mn>20</mn><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn></math>。</span></p>"
 },
 "ds-06": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>4</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><mi>Y</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math>，</span><math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mi>X</mi><mo>−</mo><mn>2</mn><mi>Y</mi><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "11",
   "13",
   "14",
   "15"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mo>×</mo><mn>4</mn><mo>−</mo><mn>2</mn><mo>×</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mn>1</mn><mo>=</mo><mn>15</mn></math>。</span></p>"
 },
 "ds-07": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>X</mi></math> 是 1、2、5 的機率是 0.4、0.4、0.2，<math displaystyle=\"true\"><mi>X</mi></math> 的變異數是多少？</p>",
  "op": [
   "7",
   "2.16",
   "2.2",
   "4.84"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.4</mn><mo>+</mo><mn>0.8</mn><mo>+</mo><mn>1</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>2.2</mn></math>，</span><math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><msup><mrow><mi>X</mi></mrow><mrow><mn>2</mn></mrow></msup><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.4</mn><mo>+</mo><mn>1.6</mn><mo>+</mo><mn>5</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>7</mn></math>。</span></p><p><math displaystyle=\"true\"><mn>7</mn><mo>−</mo><msup><mrow><mn>2.2</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><mn>7</mn><mo>−</mo><mn>4.84</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>2.16</mn></math>。</span></p>"
 },
 "ds-08": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>3</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><msup><mrow><mi>X</mi></mrow><mrow><mn>2</mn></mrow></msup><mo stretchy=\"false\">)</mo><mo>=</mo><mn>13</mn></math>，</span><math displaystyle=\"true\"><mi>Y</mi><mo>=</mo><mn>5</mn><mo>−</mo><mn>2</mn><mi>X</mi></math> 的標準差是多少？</p>",
  "op": [
   "2",
   "1",
   "4",
   "16"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mi>V</mi><mi>a</mi><mi>r</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>13</mn><mo>−</mo><mn>9</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>4</mn></math>，</span>標準差 2，變成 2 倍是 4。</p>"
 },
 "ds-09": {
  "kind": "multi",
  "q": "<p>全班成績都先乘以 0.8，再加 20 分。哪些正確？</p>",
  "op": [
   "平均變成 0.8 倍再加 20",
   "標準差變成 0.8 倍再加 20",
   "標準差變成 0.8 倍",
   "變異數變成 0.64 倍",
   "變異數不變"
  ],
  "a": "ACD",
  "sol": "<p>加 20 只改變平均。乘以 0.8，標準差變成 0.8 倍，變異數變成 <math displaystyle=\"true\"><msup><mrow><mn>0.8</mn></mrow><mrow><mn>2</mn></mrow></msup></math> 倍。</p>"
 },
 "ds-10": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>X</mi></math>、</span><math displaystyle=\"true\"><mi>Y</mi></math> 獨立，變異數是 2 和 3，<math displaystyle=\"true\"><mn>2</mn><mi>X</mi><mo>−</mo><mi>Y</mi></math> 的變異數是多少？</p>",
  "op": [
   "11",
   "5",
   "7",
   "1"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mn>2</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>×</mo><mn>2</mn><mo>+</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup><mo>×</mo><mn>3</mn><mo>=</mo><mn>11</mn></math>。</span></p>"
 },
 "ds-11": {
  "kind": "multi",
  "q": "<p>哪些<strong>一定</strong>成立？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo>+</mo><mi>Y</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>E</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo stretchy=\"false\">)</mo><mo>+</mo><mi>E</mi><mo stretchy=\"false\">(</mo><mi>Y</mi><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mi>V</mi><mi>a</mi><mi>r</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo>+</mo><mi>Y</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>V</mi><mi>a</mi><mi>r</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo stretchy=\"false\">)</mo><mo>+</mo><mi>V</mi><mi>a</mi><mi>r</mi><mo stretchy=\"false\">(</mo><mi>Y</mi><mo stretchy=\"false\">)</mo></math>",
   "<span class=\"nb\"><math displaystyle=\"true\"><mi>X</mi></math>、</span><math displaystyle=\"true\"><mi>Y</mi></math> 獨立時，<math displaystyle=\"true\"><mi>V</mi><mi>a</mi><mi>r</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo>−</mo><mi>Y</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>V</mi><mi>a</mi><mi>r</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo stretchy=\"false\">)</mo><mo>−</mo><mi>V</mi><mi>a</mi><mi>r</mi><mo stretchy=\"false\">(</mo><mi>Y</mi><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mi>V</mi><mi>a</mi><mi>r</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo stretchy=\"false\">)</mo><mo>≥</mo><mn>0</mn></math>",
   "<math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><msup><mrow><mi>X</mi></mrow><mrow><mn>2</mn></mrow></msup><mo stretchy=\"false\">)</mo><mo>=</mo><mo stretchy=\"false\">(</mo><mi>E</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo stretchy=\"false\">)</mo><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup></math>"
  ],
  "a": "AD",
  "sol": "<p>B 要獨立才可以。C 應該是相加。E 只有變異數是 0 時才相等。</p>"
 },
 "ds-12": {
  "kind": "single",
  "q": "<p>伯努力試驗的變異數是 0.21，成功的機率 <math displaystyle=\"true\"><mi>p</mi></math> 比失敗大，<math displaystyle=\"true\"><mi>p</mi></math> 是多少？</p>",
  "op": [
   "0.3",
   "0.6",
   "0.79",
   "0.7"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>p</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.21</mn></math>，</span><math displaystyle=\"true\"><mi>p</mi><mo>=</mo><mn>0.3</mn></math> 或 0.7，取比較大的。</p>"
 },
 "ds-13": {
  "kind": "single",
  "q": "<p>擲一顆骰子 4 次，剛好 2 次出現 1 點的機率是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>25</mn></mrow><mrow><mn>1296</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>36</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>25</mn></mrow><mrow><mn>216</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><msubsup><mrow><mi>C</mi></mrow><mrow><mn>2</mn></mrow><mrow><mn>4</mn></mrow></msubsup><mo stretchy=\"false\">(</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>6</mn></mrow></mfrac><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup><mo stretchy=\"false\">(</mo><mfrac><mrow><mn>5</mn></mrow><mrow><mn>6</mn></mrow></mfrac><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><mn>6</mn><mo>×</mo><mfrac><mrow><mn>25</mn></mrow><mrow><mn>1296</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>25</mn></mrow><mrow><mn>216</mn></mrow></mfrac></math>。</span></p>"
 },
 "ds-14": {
  "kind": "single",
  "q": "<p>甲每局贏的機率是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>，</span>比賽先贏 3 局的獲勝。甲已經先輸一局，甲獲勝的機率是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>5</mn></mrow><mrow><mn>16</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>8</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>"
  ],
  "a": "A",
  "sol": "<p>接下來最多 4 局，要贏至少 3 局。</p><p>想成打滿 4 局，<span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>4</mn><mo>+</mo><mn>1</mn></mrow><mrow><mn>16</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>5</mn></mrow><mrow><mn>16</mn></mrow></mfrac></math>。</span></p>"
 },
 "ds-15": {
  "kind": "multi",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>X</mi><mo>∼</mo><mi>B</mi><mo stretchy=\"false\">(</mo><mn>19</mn><mo>,</mo><mn>0.25</mn><mo stretchy=\"false\">)</mo></math>，</span>哪些 <math displaystyle=\"true\"><mi>k</mi></math> 讓 <math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo>=</mo><mi>k</mi><mo stretchy=\"false\">)</mo></math> 最大？</p>",
  "op": [
   "3",
   "4",
   "5",
   "6"
  ],
  "a": "BC",
  "sol": "<p><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mi>p</mi><mo>=</mo><mn>5</mn></math> 剛好是整數，<math displaystyle=\"true\"><mi>k</mi><mo>=</mo><mn>4</mn></math> 和 <math displaystyle=\"true\"><mi>k</mi><mo>=</mo><mn>5</mn></math> 一樣大，都是最大。</p>"
 },
 "ds-16": {
  "kind": "single",
  "q": "<p>擲公正硬幣 400 次，正面次數的標準差是多少？</p>",
  "op": [
   "100",
   "10",
   "20",
   "200"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><msqrt><mrow><mn>400</mn><mo>×</mo><mn>0.5</mn><mo>×</mo><mn>0.5</mn></mrow></msqrt><mo>=</mo><mn>10</mn></math>。</span></p>"
 },
 "ds-17": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>X</mi><mo>∼</mo><mi>B</mi><mo stretchy=\"false\">(</mo><mi>n</mi><mo>,</mo><mi>p</mi><mo stretchy=\"false\">)</mo></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>12</mn></math>，</span>標準差 3，<math displaystyle=\"true\"><mi>n</mi></math> 是多少？</p>",
  "op": [
   "36",
   "16",
   "24",
   "48"
  ],
  "a": "D",
  "sol": "<p><math displaystyle=\"true\"><mn>1</mn><mo>−</mo><mi>p</mi><mo>=</mo><mn>9</mn><mo>÷</mo><mn>12</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>0.75</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>p</mi><mo>=</mo><mn>0.25</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>n</mi><mo>=</mo><mn>48</mn></math>。</span></p>"
 },
 "ds-18": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>X</mi><mo>∼</mo><mi>B</mi><mo stretchy=\"false\">(</mo><mn>50</mn><mo>,</mo><mn>0.4</mn><mo stretchy=\"false\">)</mo></math>，</span><math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><msup><mrow><mi>X</mi></mrow><mrow><mn>2</mn></mrow></msup><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "20",
   "400",
   "412",
   "432"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>20</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>V</mi><mi>a</mi><mi>r</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>12</mn></math>，</span><math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><msup><mrow><mi>X</mi></mrow><mrow><mn>2</mn></mrow></msup><mo stretchy=\"false\">)</mo><mo>=</mo><mn>12</mn><mo>+</mo><mn>400</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>412</mn></math>。</span></p>"
 },
 "ds-19": {
  "kind": "single",
  "q": "<p>每次成功的機率是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>，</span>第 3 次才第一次成功的機率是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>9</mn></mrow><mrow><mn>64</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>27</mn></mrow><mrow><mn>64</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>64</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>64</mn></mrow></mfrac></math>"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>4</mn></mrow></mfrac><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup><mo>×</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>9</mn></mrow><mrow><mn>64</mn></mrow></mfrac></math>。</span></p>"
 },
 "ds-20": {
  "kind": "single",
  "q": "<p>抽卡片，每次抽到限定卡的機率是 0.02，每次獨立。平均要抽幾次才會第一次抽到？</p>",
  "op": [
   "20",
   "50",
   "98",
   "100"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>0.02</mn></mrow></mfrac><mo>=</mo><mn>50</mn></math>。</span></p>"
 },
 "ds-21": {
  "kind": "multi",
  "q": "<p><math displaystyle=\"true\"><mi>X</mi></math> 是幾何分布，<span class=\"nb\"><math displaystyle=\"true\"><mi>p</mi><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>。</span>哪些正確？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo>=</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math><wbr><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo>=</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>></mo><mi>P</mi><mo stretchy=\"false\">(</mo><mi>X</mi></math><wbr><math displaystyle=\"true\"><mo>=</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo>></mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>4</mn></mrow><mrow><mn>9</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mi>E</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>3</mn></math>",
   "<math displaystyle=\"true\"><mi>X</mi></math> 最大是 3"
  ],
  "a": "ACD",
  "sol": "<p>B：每一項是前一項的 <math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math> 倍，越來越小。C：前兩次都失敗，<span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup></math>。</span>E：<math displaystyle=\"true\"><mi>X</mi></math> 沒有上限。</p>"
 },
 "ds-22": {
  "kind": "single",
  "q": "<p>擲硬幣 8 次，檢定「硬幣公正」，兩邊都看，<span class=\"nb\"><math displaystyle=\"true\"><mi>α</mi><mo>=</mo><mn>0.05</mn></math>。</span>拒絕域是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>X</mi><mo>≤</mo><mn>1</mn></math> 或 <math displaystyle=\"true\"><mi>X</mi><mo>≥</mo><mn>7</mn></math>",
   "<math displaystyle=\"true\"><mi>X</mi><mo>=</mo><mn>0</mn></math> 或 <math displaystyle=\"true\"><mi>X</mi><mo>=</mo><mn>8</mn></math>",
   "<math displaystyle=\"true\"><mi>X</mi><mo>≤</mo><mn>2</mn></math> 或 <math displaystyle=\"true\"><mi>X</mi><mo>≥</mo><mn>6</mn></math>",
   "<math displaystyle=\"true\"><mi>X</mi><mo>≥</mo><mn>7</mn></math>"
  ],
  "a": "B",
  "sol": "<p>一邊不能超過 0.025。<math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo>=</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>256</mn></mrow></mfrac><mo>≈</mo><mn>0.004</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo>≤</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>9</mn></mrow><mrow><mn>256</mn></mrow></mfrac><mo>≈</mo><mn>0.035</mn></math>，</span>太大。</p>"
 },
 "ds-23": {
  "kind": "multi",
  "q": "<p>藥廠說治癒率是 0.9，有人懷疑沒有這麼高。<math displaystyle=\"true\"><mi>X</mi></math> 是 10 人中治好的人數，<span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo>≤</mo><mn>6</mn><mo stretchy=\"false\">)</mo><mo>≈</mo><mn>0.013</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>X</mi><mo>≤</mo><mn>7</mn><mo stretchy=\"false\">)</mo><mo>≈</mo><mn>0.070</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>α</mi><mo>=</mo><mn>0.05</mn></math>。</span>哪些正確？</p>",
  "op": [
   "<math displaystyle=\"true\"><msub><mrow><mi>H</mi></mrow><mrow><mn>0</mn></mrow></msub></math> 是 <math displaystyle=\"true\"><mi>p</mi><mo>=</mo><mn>0.9</mn></math>",
   "<math displaystyle=\"true\"><msub><mrow><mi>H</mi></mrow><mrow><mn>1</mn></mrow></msub></math> 是 <math displaystyle=\"true\"><mi>p</mi><mo><</mo><mn>0.9</mn></math>",
   "拒絕域是 <math displaystyle=\"true\"><mi>X</mi><mo>≤</mo><mn>7</mn></math>",
   "治好 6 人時，要拒絕 <math displaystyle=\"true\"><msub><mrow><mi>H</mi></mrow><mrow><mn>0</mn></mrow></msub></math>",
   "治好 7 人時，可以證明治癒率是 0.9"
  ],
  "a": "ABD",
  "sol": "<p>拒絕域的機率不能超過 0.05，所以是 <span class=\"nb\"><math displaystyle=\"true\"><mi>X</mi><mo>≤</mo><mn>6</mn></math>。</span>治好 7 人只表示證據不夠，不是證明。</p>"
 },
 "ds-24": {
  "kind": "single",
  "q": "<p>用同樣的資料檢定同一個假設，把顯著水準從 0.05 改成 0.01，會怎樣？</p>",
  "op": [
   "更容易拒絕 <math displaystyle=\"true\"><msub><mrow><mi>H</mi></mrow><mrow><mn>0</mn></mrow></msub></math>",
   "拒絕域變大",
   "一定會改變結論",
   "拒絕域不會變大"
  ],
  "a": "D",
  "sol": "<p>標準變嚴格，更極端的結果才拒絕，拒絕域不會變大。原本不拒絕的，還是不拒絕。</p>"
 }
};
