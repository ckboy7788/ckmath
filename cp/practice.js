const PRACTICE={
 "cp-01": {
  "kind": "single",
  "q": "<p>「今天下雨，或者明天放假」的否定是什麼？</p>",
  "op": [
   "今天沒下雨，或者明天沒放假",
   "今天沒下雨，而且明天沒放假",
   "今天下雨，而且明天沒放假",
   "今天下雨，而且明天放假"
  ],
  "a": "B",
  "sol": "<p>「或」的否定要換成「且」，兩句都要否定。</p>"
 },
 "cp-02": {
  "kind": "multi",
  "q": "<p>關於條件，下列哪些正確？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>x</mi><mo>></mo><mn>5</mn></math> 是 <math displaystyle=\"true\"><mi>x</mi><mo>></mo><mn>3</mn></math> 的充分條件",
   "<math displaystyle=\"true\"><mi>x</mi><mo>></mo><mn>3</mn></math> 是 <math displaystyle=\"true\"><mi>x</mi><mo>></mo><mn>5</mn></math> 的必要條件",
   "<math displaystyle=\"true\"><mi>a</mi><mi>b</mi><mo>=</mo><mn>0</mn></math> 是 <math displaystyle=\"true\"><mi>a</mi><mo>=</mo><mn>0</mn></math> 的充分條件",
   "四邊相等是正方形的必要條件",
   "「若 <math displaystyle=\"true\"><mi>p</mi></math> 則 <span class=\"nb\"><math displaystyle=\"true\"><mi>q</mi></math>」</span>和「若 <math displaystyle=\"true\"><mi>q</mi></math> 則 <span class=\"nb\"><math displaystyle=\"true\"><mi>p</mi></math>」</span>意思相同"
  ],
  "a": "ABD",
  "sol": "<p>A、B：<math displaystyle=\"true\"><mi>x</mi><mo>></mo><mn>5</mn></math> 可以推出 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>></mo><mn>3</mn></math>。</span>C：也可能是 <span class=\"nb\"><math displaystyle=\"true\"><mi>b</mi><mo>=</mo><mn>0</mn></math>。</span></p><p>D：正方形的四邊一定相等。E：反過來不一定成立。</p>"
 },
 "cp-03": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>A</mi></math> 是 12 的正因數，<math displaystyle=\"true\"><mi>B</mi></math> 是 18 的正因數，<math displaystyle=\"true\"><mi>A</mi><mo>∩</mo><mi>B</mi></math> 有幾個元素？</p>",
  "op": [
   "8 個",
   "6 個",
   "4 個",
   "2 個"
  ],
  "a": "C",
  "sol": "<p>同時是 12 和 18 的因數，就是 6 的因數：1、2、3、6。</p>"
 },
 "cp-04": {
  "kind": "single",
  "q": "<p>從甲地到乙地有 3 條路，乙地到丙地有 4 條路，甲地直接到丙地有 2 條路。甲地到丙地有幾種走法？</p>",
  "op": [
   "9",
   "12",
   "24",
   "14"
  ],
  "a": "D",
  "sol": "<p>經過乙地：<span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mo>×</mo><mn>4</mn><mo>=</mo><mn>12</mn></math>。</span>直接到：2。相加是 14。</p>"
 },
 "cp-05": {
  "kind": "single",
  "q": "<p>由 0、1、2、3、4、5 組成數字不重複的三位數，其中 5 的倍數有幾個？</p>",
  "op": [
   "36",
   "40",
   "20",
   "32"
  ],
  "a": "A",
  "sol": "<p>個位是 0：<span class=\"nb\"><math displaystyle=\"true\"><mn>5</mn><mo>×</mo><mn>4</mn><mo>=</mo><mn>20</mn></math>。</span>個位是 5：百位不能是 0，<span class=\"nb\"><math displaystyle=\"true\"><mn>4</mn><mo>×</mo><mn>4</mn><mo>=</mo><mn>16</mn></math>。</span>相加是 36。</p>"
 },
 "cp-06": {
  "kind": "single",
  "q": "<p>200 的正因數有幾個？</p>",
  "op": [
   "8",
   "10",
   "12",
   "15"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>200</mn><mo>=</mo><msup><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></msup><mo>×</mo><msup><mrow><mn>5</mn></mrow><mrow><mn>2</mn></mrow></msup></math>。</span>2 可以取 0 到 3 個，5 可以取 0 到 2 個，<span class=\"nb\"><math displaystyle=\"true\"><mn>4</mn><mo>×</mo><mn>3</mn><mo>=</mo><mn>12</mn></math>。</span></p>"
 },
 "cp-07": {
  "kind": "single",
  "q": "<p>1 到 200 的整數中，是 4 或 5 的倍數有幾個？</p>",
  "op": [
   "90",
   "80",
   "70",
   "100"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>50</mn><mo>+</mo><mn>40</mn><mo>−</mo><mn>10</mn><mo>=</mo><mn>80</mn></math>，</span>10 是 20 的倍數的個數。</p>"
 },
 "cp-08": {
  "kind": "single",
  "q": "<p>35 人中，會游泳 20 人，會騎車 25 人，兩種都不會 3 人。兩種都會的有幾人？</p>",
  "op": [
   "10",
   "12",
   "15",
   "13"
  ],
  "a": "D",
  "sol": "<p>至少會一種的有 <math displaystyle=\"true\"><mn>35</mn><mo>−</mo><mn>3</mn><mo>=</mo><mn>32</mn></math> 人，<span class=\"nb\"><math displaystyle=\"true\"><mn>20</mn><mo>+</mo><mn>25</mn><mo>−</mo><mn>32</mn><mo>=</mo><mn>13</mn></math>。</span></p>"
 },
 "cp-09": {
  "kind": "single",
  "q": "<p>1 到 60 的整數中，不是 2、3、5 任何一個的倍數，有幾個？</p>",
  "op": [
   "14",
   "15",
   "16",
   "18"
  ],
  "a": "C",
  "sol": "<p>至少是一個的倍數：<span class=\"nb\"><math displaystyle=\"true\"><mn>30</mn><mo>+</mo><mn>20</mn><mo>+</mo><mn>12</mn><mo>−</mo><mn>10</mn><mo>−</mo><mn>4</mn><mo>−</mo><mn>6</mn><mo>+</mo><mn>2</mn><mo>=</mo><mn>44</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mn>60</mn><mo>−</mo><mn>44</mn><mo>=</mo><mn>16</mn></math>。</span></p>"
 },
 "cp-10": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><msubsup><mrow><mi>P</mi></mrow><mrow><mn>3</mn></mrow><mrow><mi>n</mi></mrow></msubsup><mo>=</mo><mn>20</mn><mi>n</mi></math>，</span><math displaystyle=\"true\"><mi>n</mi></math> 是多少？</p>",
  "op": [
   "4",
   "5",
   "6",
   "7"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>n</mi><mo stretchy=\"false\">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>n</mi><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>20</mn><mi>n</mi></math>，</span><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>n</mi><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>20</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>5</mn><mo>×</mo><mn>4</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>n</mi><mo>=</mo><mn>6</mn></math>。</span></p>"
 },
 "cp-11": {
  "kind": "single",
  "q": "<p>6 種不同的飲料選 4 種，由左到右排在架子上，有幾種排法？</p>",
  "op": [
   "360",
   "24",
   "15",
   "720"
  ],
  "a": "A",
  "sol": "<p><math displaystyle=\"true\"><msubsup><mrow><mi>P</mi></mrow><mrow><mn>4</mn></mrow><mrow><mn>6</mn></mrow></msubsup><mo>=</mo><mn>6</mn><mo>×</mo><mn>5</mn><mo>×</mo><mn>4</mn><mo>×</mo><mn>3</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>360</mn></math>。</span></p>"
 },
 "cp-12": {
  "kind": "multi",
  "q": "<p>關於階乘，下列哪些正確？</p>",
  "op": [
   "<math displaystyle=\"true\"><mn>0</mn><mo>!</mo><mo>=</mo><mn>1</mn></math>",
   "<math displaystyle=\"true\"><mn>5</mn><mo>!</mo><mo>=</mo><mn>120</mn></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>8</mn><mo>!</mo></mrow><mrow><mn>6</mn><mo>!</mo></mrow></mfrac><mo>=</mo><mn>56</mn></math>",
   "<math displaystyle=\"true\"><mn>3</mn><mo>!</mo><mo>+</mo><mn>3</mn><mo>!</mo><mo>=</mo><mn>6</mn><mo>!</mo></math>",
   "<math displaystyle=\"true\"><mn>6</mn><mo>!</mo><mo>=</mo><mn>6</mn><mo>×</mo><mn>5</mn><mo>!</mo></math>"
  ],
  "a": "ABCE",
  "sol": "<p>D：<span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mo>!</mo><mo>+</mo><mn>3</mn><mo>!</mo><mo>=</mo><mn>12</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>6</mn><mo>!</mo><mo>=</mo><mn>720</mn></math>。</span></p>"
 },
 "cp-13": {
  "kind": "single",
  "q": "<p>甲、乙、丙、丁、戊、己排成一列，甲、乙、丙三人全部相鄰，有幾種排法？</p>",
  "op": [
   "36",
   "144",
   "720",
   "24"
  ],
  "a": "B",
  "sol": "<p>三人綁成一組，和其他三人共 4 個排列：<span class=\"nb\"><math displaystyle=\"true\"><mn>4</mn><mo>!</mo><mo>×</mo><mn>3</mn><mo>!</mo><mo>=</mo><mn>144</mn></math>。</span></p>"
 },
 "cp-14": {
  "kind": "single",
  "q": "<p>4 個大人和 2 個小孩排成一列，2 個小孩不相鄰，有幾種排法？</p>",
  "op": [
   "240",
   "360",
   "480",
   "600"
  ],
  "a": "C",
  "sol": "<p>先排大人 <span class=\"nb\"><math displaystyle=\"true\"><mn>4</mn><mo>!</mo><mo>=</mo><mn>24</mn></math>，</span>5 個空隙排 2 個小孩 <span class=\"nb\"><math displaystyle=\"true\"><msubsup><mrow><mi>P</mi></mrow><mrow><mn>2</mn></mrow><mrow><mn>5</mn></mrow></msubsup><mo>=</mo><mn>20</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>24</mn><mo>×</mo><mn>20</mn><mo>=</mo><mn>480</mn></math>。</span></p>"
 },
 "cp-15": {
  "kind": "single",
  "q": "<p>4 個人排成一列，甲不排第一位，乙不排第二位，有幾種排法？</p>",
  "op": [
   "14",
   "12",
   "10",
   "18"
  ],
  "a": "A",
  "sol": "<p><math displaystyle=\"true\"><mn>4</mn><mo>!</mo><mo>−</mo><mn>3</mn><mo>!</mo><mo>−</mo><mn>3</mn><mo>!</mo><mo>+</mo><mn>2</mn><mo>!</mo><mo>=</mo><mn>24</mn><mo>−</mo><mn>12</mn><mo>+</mo><mn>2</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>14</mn></math>。</span></p>"
 },
 "cp-16": {
  "kind": "single",
  "q": "<p>把 1、1、2、2、2、3 六個數字全部排成六位數，有幾個？</p>",
  "op": [
   "120",
   "60",
   "720",
   "360"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><mfrac><mrow><mn>6</mn><mo>!</mo></mrow><mrow><mn>2</mn><mo>!</mo><mo>×</mo><mn>3</mn><mo>!</mo></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>720</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>60</mn></math>。</span></p>"
 },
 "cp-17": {
  "kind": "single",
  "q": "<p>往右 5 格、往上 2 格的棋盤街道，從左下走最短路徑到右上，有幾種走法？</p>",
  "op": [
   "10",
   "32",
   "42",
   "21"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>7</mn><mo>!</mo></mrow><mrow><mn>5</mn><mo>!</mo><mo>×</mo><mn>2</mn><mo>!</mo></mrow></mfrac><mo>=</mo><mn>21</mn></math>。</span></p>"
 },
 "cp-18": {
  "kind": "single",
  "q": "<p>6 個人排成一列，甲在乙的左邊，乙在丙的左邊，不一定相鄰，有幾種排法？</p>",
  "op": [
   "120",
   "720",
   "360",
   "24"
  ],
  "a": "A",
  "sol": "<p>三人的順序固定，<span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>6</mn><mo>!</mo></mrow><mrow><mn>3</mn><mo>!</mo></mrow></mfrac><mo>=</mo><mn>120</mn></math>。</span></p>"
 },
 "cp-19": {
  "kind": "single",
  "q": "<p>4 個人各自從 5 間餐廳選一間吃飯，可以選同一間，有幾種選法？</p>",
  "op": [
   "<math displaystyle=\"true\"><msup><mrow><mn>4</mn></mrow><mrow><mn>5</mn></mrow></msup></math>",
   "<math displaystyle=\"true\"><msup><mrow><mn>5</mn></mrow><mrow><mn>4</mn></mrow></msup></math>",
   "20",
   "<math displaystyle=\"true\"><msubsup><mrow><mi>P</mi></mrow><mrow><mn>4</mn></mrow><mrow><mn>5</mn></mrow></msubsup></math>"
  ],
  "a": "B",
  "sol": "<p>每個人各選一次，都有 5 種選擇，<span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mn>5</mn></mrow><mrow><mn>4</mn></mrow></msup><mo>=</mo><mn>625</mn></math>。</span></p>"
 },
 "cp-20": {
  "kind": "single",
  "q": "<p>用 0、1、2、3 四個數字組成三位數，數字可以重複，有幾個？</p>",
  "op": [
   "64",
   "36",
   "18",
   "48"
  ],
  "a": "D",
  "sol": "<p>百位不能是 0，有 3 種，另外兩位各 4 種，<span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mo>×</mo><mn>4</mn><mo>×</mo><mn>4</mn><mo>=</mo><mn>48</mn></math>。</span></p>"
 },
 "cp-21": {
  "kind": "single",
  "q": "<p>5 位學生分別選籃球、桌球其中一項，兩項都要有人選，有幾種選法？</p>",
  "op": [
   "32",
   "30",
   "25",
   "20"
  ],
  "a": "B",
  "sol": "<p>全部 <span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mn>2</mn></mrow><mrow><mn>5</mn></mrow></msup><mo>=</mo><mn>32</mn></math>，</span>減去全部選同一項的 2 種，是 30。</p>"
 },
 "cp-22": {
  "kind": "single",
  "q": "<p>10 個人兩兩握手一次，總共握手幾次？</p>",
  "op": [
   "90",
   "100",
   "45",
   "20"
  ],
  "a": "C",
  "sol": "<p>兩個人決定一次握手，<span class=\"nb\"><math displaystyle=\"true\"><msubsup><mrow><mi>C</mi></mrow><mrow><mn>2</mn></mrow><mrow><mn>10</mn></mrow></msubsup><mo>=</mo><mn>45</mn></math>。</span></p>"
 },
 "cp-23": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><msubsup><mrow><mi>C</mi></mrow><mrow><mi>n</mi></mrow><mrow><mn>12</mn></mrow></msubsup><mo>=</mo><msubsup><mrow><mi>C</mi></mrow><mrow><mn>2</mn><mi>n</mi><mo>−</mo><mn>3</mn></mrow><mrow><mn>12</mn></mrow></msubsup></math>，</span><math displaystyle=\"true\"><mi>n</mi></math> 是多少？</p>",
  "op": [
   "只有 3",
   "只有 5",
   "3 或 5",
   "4"
  ],
  "a": "C",
  "sol": "<p>兩個數相等：<span class=\"nb\"><math displaystyle=\"true\"><mi>n</mi><mo>=</mo><mn>2</mn><mi>n</mi><mo>−</mo><mn>3</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>n</mi><mo>=</mo><mn>3</mn></math>。</span>或是相加等於 12：<span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mi>n</mi><mo>−</mo><mn>3</mn><mo>=</mo><mn>12</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>n</mi><mo>=</mo><mn>5</mn></math>。</span></p>"
 },
 "cp-24": {
  "kind": "single",
  "q": "<p>6 男 4 女選出 3 人，至少有 1 男而且至少有 1 女，有幾種選法？</p>",
  "op": [
   "96",
   "100",
   "116",
   "120"
  ],
  "a": "A",
  "sol": "<p><math displaystyle=\"true\"><msubsup><mrow><mi>C</mi></mrow><mrow><mn>3</mn></mrow><mrow><mn>10</mn></mrow></msubsup><mo>−</mo><msubsup><mrow><mi>C</mi></mrow><mrow><mn>3</mn></mrow><mrow><mn>6</mn></mrow></msubsup><mo>−</mo><msubsup><mrow><mi>C</mi></mrow><mrow><mn>3</mn></mrow><mrow><mn>4</mn></mrow></msubsup><mo>=</mo><mn>120</mn><mo>−</mo><mn>20</mn><mo>−</mo><mn>4</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>96</mn></math>。</span></p>"
 },
 "cp-25": {
  "kind": "single",
  "q": "<p>8 個人平分成兩組，每組 4 人，兩組沒有名字，有幾種分法？</p>",
  "op": [
   "70",
   "35",
   "140",
   "1680"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><msubsup><mrow><mi>C</mi></mrow><mrow><mn>4</mn></mrow><mrow><mn>8</mn></mrow></msubsup><mo>×</mo><msubsup><mrow><mi>C</mi></mrow><mrow><mn>4</mn></mrow><mrow><mn>4</mn></mrow></msubsup></mrow><mrow><mn>2</mn><mo>!</mo></mrow></mfrac><mo>=</mo><mn>35</mn></math>。</span></p>"
 },
 "cp-26": {
  "kind": "single",
  "q": "<p>7 個人分成 3、2、2 人三組，沒有名字，有幾種分法？</p>",
  "op": [
   "210",
   "630",
   "35",
   "105"
  ],
  "a": "D",
  "sol": "<p><math displaystyle=\"true\"><mfrac><mrow><msubsup><mrow><mi>C</mi></mrow><mrow><mn>3</mn></mrow><mrow><mn>7</mn></mrow></msubsup><mo>×</mo><msubsup><mrow><mi>C</mi></mrow><mrow><mn>2</mn></mrow><mrow><mn>4</mn></mrow></msubsup><mo>×</mo><msubsup><mrow><mi>C</mi></mrow><mrow><mn>2</mn></mrow><mrow><mn>2</mn></mrow></msubsup></mrow><mrow><mn>2</mn><mo>!</mo></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>35</mn><mo>×</mo><mn>6</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>105</mn></math>。</span></p>"
 },
 "cp-27": {
  "kind": "single",
  "q": "<p>5 位志工分到甲、乙、丙三個攤位，每個攤位至少 1 人，有幾種分法？</p>",
  "op": [
   "243",
   "60",
   "150",
   "90"
  ],
  "a": "C",
  "sol": "<p>3、1、1 人：<span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><msubsup><mrow><mi>C</mi></mrow><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></msubsup><mo>×</mo><msubsup><mrow><mi>C</mi></mrow><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></msubsup></mrow><mrow><mn>2</mn><mo>!</mo></mrow></mfrac><mo>×</mo><mn>3</mn><mo>!</mo><mo>=</mo><mn>60</mn></math>。</span></p><p>2、2、1 人：<span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><msubsup><mrow><mi>C</mi></mrow><mrow><mn>2</mn></mrow><mrow><mn>5</mn></mrow></msubsup><mo>×</mo><msubsup><mrow><mi>C</mi></mrow><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></msubsup></mrow><mrow><mn>2</mn><mo>!</mo></mrow></mfrac><mo>×</mo><mn>3</mn><mo>!</mo><mo>=</mo><mn>90</mn></math>。</span>相加是 150。</p>"
 },
 "cp-28": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>3</mn><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>4</mn></mrow></msup></math> 展開式中 <math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math> 的係數是多少？</p>",
  "op": [
   "54",
   "36",
   "9",
   "108"
  ],
  "a": "A",
  "sol": "<p><math displaystyle=\"true\"><msubsup><mrow><mi>C</mi></mrow><mrow><mn>2</mn></mrow><mrow><mn>4</mn></mrow></msubsup><mo>×</mo><msup><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><mn>6</mn><mo>×</mo><mn>9</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>54</mn></math>。</span></p>"
 },
 "cp-29": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mi>x</mi></mrow></mfrac><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>6</mn></mrow></msup></math> 展開式的常數項是多少？</p>",
  "op": [
   "−15",
   "20",
   "−20",
   "15"
  ],
  "a": "D",
  "sol": "<p><math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math> 選 2 個，<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mi>x</mi></mrow></mfrac></math> 選 4 個，<math displaystyle=\"true\"><mi>x</mi></math> 才會消掉。<span class=\"nb\"><math displaystyle=\"true\"><msubsup><mrow><mi>C</mi></mrow><mrow><mn>4</mn></mrow><mrow><mn>6</mn></mrow></msubsup><mo>×</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>4</mn></mrow></msup><mo>=</mo><mn>15</mn></math>。</span></p>"
 },
 "cp-30": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><msubsup><mrow><mi>C</mi></mrow><mrow><mn>1</mn></mrow><mrow><mn>10</mn></mrow></msubsup><mo>+</mo><msubsup><mrow><mi>C</mi></mrow><mrow><mn>2</mn></mrow><mrow><mn>10</mn></mrow></msubsup><mo>+</mo><mi>⋯</mi><mo>+</mo><msubsup><mrow><mi>C</mi></mrow><mrow><mn>10</mn></mrow><mrow><mn>10</mn></mrow></msubsup></math> 是多少？</p>",
  "op": [
   "1024",
   "1023",
   "1022",
   "512"
  ],
  "a": "B",
  "sol": "<p>全部是 <span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mn>2</mn></mrow><mrow><mn>10</mn></mrow></msup><mo>=</mo><mn>1024</mn></math>，</span>少了 <span class=\"nb\"><math displaystyle=\"true\"><msubsup><mrow><mi>C</mi></mrow><mrow><mn>0</mn></mrow><mrow><mn>10</mn></mrow></msubsup><mo>=</mo><mn>1</mn></math>。</span></p>"
 },
 "cp-31": {
  "kind": "single",
  "q": "<p>擲兩顆骰子，點數和是 8 的機率是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>11</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>9</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>5</mn></mrow><mrow><mn>36</mn></mrow></mfrac></math>"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>6</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>4</mn><mo>,</mo><mn>4</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>5</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>6</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>，</span>共 5 種。</p>"
 },
 "cp-32": {
  "kind": "single",
  "q": "<p>丟 3 枚公正的硬幣，剛好出現 2 個正面的機率是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>8</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>"
  ],
  "a": "B",
  "sol": "<p>全部 8 種，剛好 2 個正面有 <math displaystyle=\"true\"><msubsup><mrow><mi>C</mi></mrow><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></msubsup><mo>=</mo><mn>3</mn></math> 種。</p>"
 },
 "cp-33": {
  "kind": "single",
  "q": "<p>袋中有 5 顆紅球、3 顆白球，一次取 3 顆，剛好 2 紅 1 白的機率是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>15</mn></mrow><mrow><mn>28</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>15</mn></mrow><mrow><mn>56</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>8</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>5</mn></mrow><mrow><mn>14</mn></mrow></mfrac></math>"
  ],
  "a": "A",
  "sol": "<p><math displaystyle=\"true\"><mfrac><mrow><msubsup><mrow><mi>C</mi></mrow><mrow><mn>2</mn></mrow><mrow><mn>5</mn></mrow></msubsup><mo>×</mo><msubsup><mrow><mi>C</mi></mrow><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></msubsup></mrow><mrow><msubsup><mrow><mi>C</mi></mrow><mrow><mn>3</mn></mrow><mrow><mn>8</mn></mrow></msubsup></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>30</mn></mrow><mrow><mn>56</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>15</mn></mrow><mrow><mn>28</mn></mrow></mfrac></math>。</span></p>"
 },
 "cp-34": {
  "kind": "single",
  "q": "<p>丟 5 枚公正的硬幣，至少一個正面的機率是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>5</mn></mrow><mrow><mn>32</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>32</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>31</mn></mrow><mrow><mn>32</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>15</mn></mrow><mrow><mn>16</mn></mrow></mfrac></math>"
  ],
  "a": "C",
  "sol": "<p>反面是全部都是反面，<span class=\"nb\"><math displaystyle=\"true\"><mn>1</mn><mo>−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>32</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>31</mn></mrow><mrow><mn>32</mn></mrow></mfrac></math>。</span></p>"
 },
 "cp-35": {
  "kind": "multi",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.6</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.5</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo>∪</mo><mi>B</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.8</mn></math>，</span>下列哪些正確？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.3</mn></math>",
   "<math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mi>′</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.4</mn></math>",
   "<span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi></math>、</span><math displaystyle=\"true\"><mi>B</mi></math> 互斥",
   "兩個都沒發生的機率是 0.2",
   "只有 <math displaystyle=\"true\"><mi>A</mi></math> 發生的機率是 0.3"
  ],
  "a": "ABDE",
  "sol": "<p><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.6</mn><mo>+</mo><mn>0.5</mn><mo>−</mo><mn>0.8</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>0.3</mn></math>，</span>不是 0，所以不互斥。</p><p>只有 <math displaystyle=\"true\"><mi>A</mi></math> 發生：<span class=\"nb\"><math displaystyle=\"true\"><mn>0.6</mn><mo>−</mo><mn>0.3</mn><mo>=</mo><mn>0.3</mn></math>。</span></p>"
 },
 "cp-36": {
  "kind": "single",
  "q": "<p>從 1 到 10 的號碼球一次取 2 顆，乘積是偶數的機率是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>7</mn></mrow><mrow><mn>9</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>9</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>"
  ],
  "a": "B",
  "sol": "<p>反面是兩顆都是奇數，<math displaystyle=\"true\"><mn>1</mn><mo>−</mo><mfrac><mrow><msubsup><mrow><mi>C</mi></mrow><mrow><mn>2</mn></mrow><mrow><mn>5</mn></mrow></msubsup></mrow><mrow><msubsup><mrow><mi>C</mi></mrow><mrow><mn>2</mn></mrow><mrow><mn>10</mn></mrow></msubsup></mrow></mfrac><mo>=</mo><mn>1</mn><mo>−</mo><mfrac><mrow><mn>10</mn></mrow><mrow><mn>45</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>7</mn></mrow><mrow><mn>9</mn></mrow></mfrac></math>。</span></p>"
 },
 "cp-37": {
  "kind": "single",
  "q": "<p>丟兩枚公正的硬幣，每個正面得 30 元，期望值是多少？</p>",
  "op": [
   "15 元",
   "45 元",
   "30 元",
   "60 元"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>60</mn><mo>×</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>+</mo><mn>30</mn><mo>×</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo>+</mo><mn>0</mn><mo>×</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>=</mo><mn>30</mn></math>。</span></p>"
 },
 "cp-38": {
  "kind": "single",
  "q": "<p>彩券 1000 張，1 張獎金 5000 元，10 張獎金 500 元。每張賣 20 元，買一張的淨利期望值是多少？</p>",
  "op": [
   "10 元",
   "−10 元",
   "−15 元",
   "0 元"
  ],
  "a": "B",
  "sol": "<p>獎金的期望值是 <math displaystyle=\"true\"><mfrac><mrow><mn>5000</mn><mo>+</mo><mn>5000</mn></mrow><mrow><mn>1000</mn></mrow></mfrac><mo>=</mo><mn>10</mn></math> 元，<math displaystyle=\"true\"><mn>10</mn><mo>−</mo><mn>20</mn><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>10</mn></math> 元。</p>"
 },
 "cp-39": {
  "kind": "single",
  "q": "<p>擲一顆骰子，出現 6 點得 <math displaystyle=\"true\"><mi>a</mi></math> 元，其他點數要付 20 元。遊戲公平時，<math displaystyle=\"true\"><mi>a</mi></math> 是多少？</p>",
  "op": [
   "20",
   "60",
   "120",
   "100"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>6</mn></mrow></mfrac><mi>a</mi><mo>−</mo><mfrac><mrow><mn>5</mn></mrow><mrow><mn>6</mn></mrow></mfrac><mo>×</mo><mn>20</mn><mo>=</mo><mn>0</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>=</mo><mn>100</mn></math>。</span></p>"
 }
};
