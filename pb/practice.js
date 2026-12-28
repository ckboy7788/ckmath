const PRACTICE={
 "pb-01": {
  "kind": "single",
  "q": "<p>擲一顆公正骰子，已知出現奇數點，求點數是質數的機率。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>",
   "1"
  ],
  "a": "C",
  "sol": "<p>奇數點有 1、3、5，其中 3、5 是質數，機率是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>。</span>1 不是質數。</p>"
 },
 "pb-02": {
  "kind": "single",
  "q": "<p>擲兩顆公正骰子，已知點數和是 8，求其中有一顆是 6 點的機率。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>18</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>11</mn></mrow><mrow><mn>36</mn></mrow></mfrac></math>"
  ],
  "a": "C",
  "sol": "<p>點數和是 8 的有 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>6</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>4</mn><mo>,</mo><mn>4</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>5</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>、</span><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>6</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math> 共 5 種。</p><p>其中 2 種有 6 點，機率是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>。</span></p>"
 },
 "pb-03": {
  "kind": "single",
  "q": "<p>調查 100 位學生：有吃早餐的 70 人當中，7 人遲到；沒吃早餐的 30 人當中，9 人遲到。任選一位遲到的學生，求他有吃早餐的機率。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>10</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>7</mn></mrow><mrow><mn>16</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>9</mn></mrow><mrow><mn>16</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>7</mn></mrow><mrow><mn>10</mn></mrow></mfrac></math>"
  ],
  "a": "B",
  "sol": "<p>分母是遲到的 <math displaystyle=\"true\"><mn>7</mn><mo>+</mo><mn>9</mn><mo>=</mo><mn>16</mn></math> 人，其中 7 人有吃早餐。</p><p><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>10</mn></mrow></mfrac></math> 是「有吃早餐的人當中，遲到的機率」，分母不同。</p>"
 },
 "pb-04": {
  "kind": "single",
  "q": "<p>已知 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.6</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.24</mn></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>A</mi><mo stretchy=\"false\">)</mo></math>。</span></p>",
  "op": [
   "0.144",
   "0.24",
   "0.36",
   "0.4"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>0.24</mn></mrow><mrow><mn>0.6</mn></mrow></mfrac><mo>=</mo><mn>0.4</mn></math>。</span></p>"
 },
 "pb-05": {
  "kind": "single",
  "q": "<p>已知 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo>∪</mo><mi>B</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>B</mi><mo stretchy=\"false\">)</mo></math>。</span></p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>−</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math>。</span></p><p>分母是 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo stretchy=\"false\">)</mo></math>，</span>所以 <math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>B</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>6</mn></mrow></mfrac><mo>×</mo><mn>3</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>。</span></p>"
 },
 "pb-06": {
  "kind": "multi",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi></math>、</span><math displaystyle=\"true\"><mi>B</mi></math> 是兩個事件，<math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo stretchy=\"false\">)</mo></math> 介於 0 和 1 之間，但不等於 0 或 1。下列敘述哪些一定正確？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mi>′</mi><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>1</mn><mo>−</mo><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>A</mi><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>B</mi><mo stretchy=\"false\">)</mo></math>",
   "如果 <math displaystyle=\"true\"><mi>A</mi></math> 發生時 <math displaystyle=\"true\"><mi>B</mi></math> 一定發生，則 <math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>1</mn></math>",
   "如果 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi></math>、</span><math displaystyle=\"true\"><mi>B</mi></math> 互斥，則 <math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></math>",
   "<math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>+</mo><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>A</mi><mi>′</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>1</mn></math>"
  ],
  "a": "ACD",
  "sol": "<p>B 錯：兩個條件機率的分母不同。</p><p>E 錯：直線右邊不同，不能相加成 1。</p>"
 },
 "pb-07": {
  "kind": "multi",
  "q": "<p>擲一顆公正骰子，<math displaystyle=\"true\"><mi>A</mi></math> 是「偶數點」。下列哪些事件和 <math displaystyle=\"true\"><mi>A</mi></math> 獨立？</p>",
  "op": [
   "不超過 2 點",
   "不超過 3 點",
   "3 的倍數",
   "大於 4 點",
   "質數"
  ],
  "a": "ACD",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>，</span>獨立時，事件裡的偶數點必須剛好占一半。</p><p>A 是 1、2 點，C 是 3、6 點，D 是 5、6 點，偶數都占一半。</p><p>B 是 1、2、3 點，E 是 2、3、5 點，偶數只占 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>。</span></p>"
 },
 "pb-08": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi></math>、</span><math displaystyle=\"true\"><mi>B</mi></math> 是獨立事件，<span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.4</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.5</mn></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo>∪</mo><mi>B</mi><mo stretchy=\"false\">)</mo></math>。</span></p>",
  "op": [
   "0.2",
   "0.7",
   "0.8",
   "0.9"
  ],
  "a": "B",
  "sol": "<p>獨立，所以 <math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.4</mn><mo>×</mo><mn>0.5</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>0.2</mn></math>。</span></p><p><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo>∪</mo><mi>B</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.4</mn><mo>+</mo><mn>0.5</mn><mo>−</mo><mn>0.2</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>0.7</mn></math>。</span></p>"
 },
 "pb-09": {
  "kind": "single",
  "q": "<p>甲、乙射擊的命中率分別是 <math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math> 和 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>，</span>兩人互不影響。各射一發，求恰好一人命中的機率。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>5</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>11</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math>"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math> <math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>12</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>5</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math>。</span></p>"
 },
 "pb-10": {
  "kind": "single",
  "q": "<p>三人各自解同一題，解出的機率分別是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>，</span>互不影響。求至少一人解出的機率。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>24</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>13</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math>"
  ],
  "a": "C",
  "sol": "<p>三人都沒解出：<span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>。</span></p><p>至少一人解出：<span class=\"nb\"><math displaystyle=\"true\"><mn>1</mn><mo>−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>。</span>直接相加得到 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>13</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math>，</span>超過 1，不可能是機率。</p>"
 },
 "pb-11": {
  "kind": "single",
  "q": "<p>每次實驗成功的機率是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>，</span>各次獨立。至少要做幾次，才能讓至少成功一次的機率超過 0.95？</p>",
  "op": [
   "2 次",
   "4 次",
   "5 次",
   "10 次"
  ],
  "a": "C",
  "sol": "<p>全部失敗的機率要小於 0.05。</p><p><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>4</mn></mrow></msup><mo>=</mo><mn>0.0625</mn></math>，</span>不夠；<span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>5</mn></mrow></msup><mo>=</mo><mn>0.03125</mn></math>，</span>足夠。</p>"
 },
 "pb-12": {
  "kind": "single",
  "q": "<p>甲、乙比賽，每場甲獲勝的機率是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>，</span>沒有平手，各場獨立。先贏兩場的人得到冠軍，求甲得到冠軍的機率。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>9</mn></mrow><mrow><mn>25</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>81</mn></mrow><mrow><mn>125</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>98</mn></mrow><mrow><mn>125</mn></mrow></mfrac></math>"
  ],
  "a": "C",
  "sol": "<p>兩場結束：<span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>9</mn></mrow><mrow><mn>25</mn></mrow></mfrac></math>。</span></p><p>三場結束：<span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mo>×</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>5</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>36</mn></mrow><mrow><mn>125</mn></mrow></mfrac></math>。</span></p><p>相加是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>45</mn></mrow><mrow><mn>125</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>36</mn></mrow><mrow><mn>125</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>81</mn></mrow><mrow><mn>125</mn></mrow></mfrac></math>。</span></p>"
 },
 "pb-13": {
  "kind": "single",
  "q": "<p>袋中有 4 顆紅球、3 顆白球，一次取一球，取後不放回。求前兩球都是紅球的機率。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>16</mn></mrow><mrow><mn>49</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>7</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>7</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>7</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>6</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>7</mn></mrow></mfrac></math>。</span></p><p><math displaystyle=\"true\"><mfrac><mrow><mn>16</mn></mrow><mrow><mn>49</mn></mrow></mfrac></math> 是取後放回的答案。</p>"
 },
 "pb-14": {
  "kind": "single",
  "q": "<p>10 支籤中有 2 支有獎，甲先抽、乙後抽，抽出不放回，而且甲沒有公布結果。求乙中獎的機率。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>9</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>9</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>10</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>9</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>8</mn></mrow><mrow><mn>10</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>9</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>18</mn></mrow><mrow><mn>90</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>。</span></p><p>和甲中獎的機率相同，抽籤的順序不影響公平。</p>"
 },
 "pb-15": {
  "kind": "single",
  "q": "<p>袋中有 3 顆紅球、2 顆白球，一次取一球，取後不放回。求依序取出紅、白、紅的機率。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>18</mn></mrow><mrow><mn>125</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>10</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>12</mn></mrow><mrow><mn>60</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>。</span></p>"
 },
 "pb-16": {
  "kind": "single",
  "q": "<p>某零件有 70% 來自甲廠，30% 來自乙廠，不良率依序是 1% 和 4%。任取一個零件，求它是不良品的機率。</p>",
  "op": [
   "1.9%",
   "2.5%",
   "3.1%",
   "5%"
  ],
  "a": "A",
  "sol": "<p><math displaystyle=\"true\"><mn>0.7</mn><mo>×</mo><mn>0.01</mn><mo>+</mo><mn>0.3</mn><mo>×</mo><mn>0.04</mn></math> <math displaystyle=\"true\"><mo>=</mo><mn>0.007</mn><mo>+</mo><mn>0.012</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>0.019</mn></math>。</span></p><p>2.5% 是把兩個不良率直接平均，沒有考慮產量不同。</p>"
 },
 "pb-17": {
  "kind": "single",
  "q": "<p>甲袋有 3 紅 1 白，乙袋有 1 紅 2 白。擲一顆公正骰子，出現 1、2 點選甲袋，否則選乙袋，再從袋中取一球。求取到紅球的機率。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>7</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>13</mn></mrow><mrow><mn>24</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>17</mn></mrow><mrow><mn>36</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math> <math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>9</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>17</mn></mrow><mrow><mn>36</mn></mrow></mfrac></math>。</span></p>"
 },
 "pb-18": {
  "kind": "single",
  "q": "<p>已知 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.4</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.5</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>A</mi><mi>′</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.25</mn></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo stretchy=\"false\">)</mo></math>。</span></p>",
  "op": [
   "0.2",
   "0.35",
   "0.375",
   "0.75"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><mn>0.4</mn><mo>×</mo><mn>0.5</mn><mo>+</mo><mn>0.6</mn><mo>×</mo><mn>0.25</mn><mo>=</mo><mn>0.2</mn><mo>+</mo><mn>0.15</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>0.35</mn></math>。</span></p>"
 },
 "pb-19": {
  "kind": "single",
  "q": "<p>某零件有 70% 來自甲廠，30% 來自乙廠，不良率依序是 1% 和 4%。任取一個零件發現是不良品，求它來自乙廠的機率。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>10</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>7</mn></mrow><mrow><mn>19</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>12</mn></mrow><mrow><mn>19</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>"
  ],
  "a": "C",
  "sol": "<p>不良品的兩條路：甲廠 0.007，乙廠 0.012。</p><p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>0.012</mn></mrow><mrow><mn>0.007</mn><mo>+</mo><mn>0.012</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>12</mn></mrow><mrow><mn>19</mn></mrow></mfrac></math>。</span></p>"
 },
 "pb-20": {
  "kind": "single",
  "q": "<p>一題四選一的單選題，某生會做的機率是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>。</span>會做就一定答對，不會做就任意猜。已知他答對，求他真的會做的機率。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>5</mn></mrow><mrow><mn>8</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>"
  ],
  "a": "D",
  "sol": "<p>會做：<span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>。</span>不會做但猜對：<span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>8</mn></mrow></mfrac></math>。</span></p><p><math displaystyle=\"true\"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>8</mn></mrow></mfrac></math> 占 <math displaystyle=\"true\"><mfrac><mrow><mn>5</mn></mrow><mrow><mn>8</mn></mrow></mfrac></math> 的 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>。</span><math displaystyle=\"true\"><mfrac><mrow><mn>5</mn></mrow><mrow><mn>8</mn></mrow></mfrac></math> 是答對的機率。</p>"
 },
 "pb-21": {
  "kind": "single",
  "q": "<p>某疾病的盛行率是 2%。生病的人有 95% 會篩檢出陽性，沒有生病的人有 5% 會被誤判成陽性。某人篩檢結果是陽性，求他真的生病的機率。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>50</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>19</mn></mrow><mrow><mn>68</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>49</mn></mrow><mrow><mn>68</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>19</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math>"
  ],
  "a": "B",
  "sol": "<p>想成 10000 人：生病 200 人，陽性 190 人；沒有生病 9800 人，誤判 490 人。</p><p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>190</mn></mrow><mrow><mn>190</mn><mo>+</mo><mn>490</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>19</mn></mrow><mrow><mn>68</mn></mrow></mfrac></math>，</span>大約 28%。</p>"
 },
 "pb-22": {
  "kind": "multi",
  "q": "<p>下列哪些機率是用<strong>客觀機率</strong>得到的？</p>",
  "op": [
   "某路公車過去 500 次發車有 480 次準點，估計準點機率是 0.96",
   "小明覺得自己這次段考有八成會及格",
   "抽驗 1000 件產品有 12 件不良，估計不良率是 1.2%",
   "公正骰子六面機會相等，所以出現 6 點的機率是 <math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math>",
   "球評憑經驗認為主隊有六成會贏"
  ],
  "a": "AC",
  "sol": "<p>A、C 用多次觀察得到的比例來估計，是客觀機率。</p><p>B、E 是個人判斷，屬於主觀機率。D 是每個結果機會相等的古典機率。</p>"
 },
 "pb-23": {
  "kind": "multi",
  "q": "<p>下列敘述哪些正確？</p>",
  "op": [
   "重複試驗的次數越多，事件發生的比例通常越穩定",
   "公正硬幣擲 100 次，一定剛好出現 50 次正面",
   "公正硬幣連續出現 5 次正面，下一次正面的機率會小於 <math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "主觀機率也必須介於 0 和 1 之間",
   "得到新的資訊以後，可以修正主觀機率"
  ],
  "a": "ADE",
  "sol": "<p>B 錯：比例會靠近 0.5，但是次數不一定剛好一半。</p><p>C 錯：每次擲硬幣互相獨立，下一次的機率仍然是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>。</span></p>"
 },
 "pb-24": {
  "kind": "single",
  "q": "<p>小美認為今天下雨的機率是 0.4。根據經驗，會下雨的日子有 80% 早上有烏雲，不下雨的日子有 20% 早上有烏雲。今天早上有烏雲，小美應該把下雨的機率修正成多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>8</mn></mrow><mrow><mn>25</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>8</mn></mrow><mrow><mn>11</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>"
  ],
  "a": "C",
  "sol": "<p>下雨而且有烏雲：<span class=\"nb\"><math displaystyle=\"true\"><mn>0.4</mn><mo>×</mo><mn>0.8</mn><mo>=</mo><mn>0.32</mn></math>。</span>不下雨但有烏雲：<span class=\"nb\"><math displaystyle=\"true\"><mn>0.6</mn><mo>×</mo><mn>0.2</mn><mo>=</mo><mn>0.12</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>0.32</mn></mrow><mrow><mn>0.32</mn><mo>+</mo><mn>0.12</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>8</mn></mrow><mrow><mn>11</mn></mrow></mfrac></math>。</span></p>"
 }
};
