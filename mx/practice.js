const PRACTICE={
 "mx-01": {
  "kind": "single",
  "q": "<p>方程組 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mi>z</mi><mo>=</mo><mn>2</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>−</mo><mi>z</mi><mo>=</mo><mn>4</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mi>z</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>6</mn></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi></math>。</span></p>",
  "op": [
   "1",
   "2",
   "4",
   "8"
  ],
  "a": "C",
  "sol": "<p>由下往上解：<span class=\"nb\"><math displaystyle=\"true\"><mi>z</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn></math>，</span><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>4</mn><mo>−</mo><mn>3</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>1</mn></math>。</span></p><p><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>2</mn><mo>−</mo><mn>1</mn><mo>+</mo><mn>3</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>4</mn></math>。</span></p>"
 },
 "mx-02": {
  "kind": "single",
  "q": "<p>下列哪一個是這個方程組的增廣矩陣？</p><p><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">{</mo><mtable class=\"sys\"><mtr><mtd><mn>2</mn><mi>x</mi><mo>+</mo><mi>z</mi><mo>=</mo><mn>1</mn></mtd></mtr><mtr><mtd><mi>x</mi><mo>−</mo><mi>y</mi><mo>=</mo><mn>3</mn></mtd></mtr><mtr><mtd><mi>y</mi><mo>+</mo><mn>4</mn><mi>z</mi><mo>=</mo><mn>0</mn></mtd></mtr></mtable></mrow></math></p>",
  "op": [
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"aug\"><mtr><mtd><mn>2</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd class=\"bar\"><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd class=\"bar\"><mn>3</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>4</mn></mtd><mtd class=\"bar\"><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"aug\"><mtr><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd class=\"bar\"><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd class=\"bar\"><mn>3</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>4</mn></mtd><mtd><mn>0</mn></mtd><mtd class=\"bar\"><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"aug\"><mtr><mtd><mn>2</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd class=\"bar\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd class=\"bar\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>4</mn></mtd><mtd class=\"bar\"><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"aug\"><mtr><mtd><mn>2</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd class=\"bar\"><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd class=\"bar\"><mn>3</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>4</mn></mtd><mtd class=\"bar\"><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>"
  ],
  "a": "A",
  "sol": "<p>沒有出現的未知數補 0，常數放在右邊，正負號不變。</p>"
 },
 "mx-03": {
  "kind": "single",
  "q": "<p>解方程組，求 <math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mi>z</mi></math> 的值。</p><p><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">{</mo><mtable class=\"sys\"><mtr><mtd><mi>x</mi><mo>−</mo><mi>y</mi><mo>+</mo><mi>z</mi><mo>=</mo><mn>2</mn></mtd></mtr><mtr><mtd><mi>x</mi><mo>+</mo><mn>2</mn><mi>y</mi><mo>+</mo><mn>3</mn><mi>z</mi><mo>=</mo><mn>14</mn></mtd></mtr><mtr><mtd><mn>2</mn><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mi>z</mi><mo>=</mo><mn>7</mn></mtd></mtr></mtable></mrow></math></p>",
  "op": [
   "3",
   "6",
   "9",
   "12"
  ],
  "a": "B",
  "sol": "<p>第一式減去第三式：<span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mi>x</mi><mo>−</mo><mn>2</mn><mi>y</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn></math>，</span>所以 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mn>2</mn><mi>y</mi><mo>=</mo><mn>5</mn></math>。</span></p><p>代入第二式：<span class=\"nb\"><math displaystyle=\"true\"><mn>5</mn><mo>+</mo><mn>3</mn><mi>z</mi><mo>=</mo><mn>14</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>z</mi><mo>=</mo><mn>3</mn></math>。</span></p><p>代回第一式：<span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>−</mo><mi>y</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math>，</span>和 <math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mn>2</mn><mi>y</mi><mo>=</mo><mn>5</mn></math> 解得 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>1</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>2</mn></math>，</span>總和是 6。</p>"
 },
 "mx-04": {
  "kind": "multi",
  "q": "<p>下列哪些動作是列運算，不會改變方程組的解？</p>",
  "op": [
   "交換第 1 列和第 3 列",
   "第 2 列乘以 5",
   "第 2 列乘以 0",
   "第 1 列乘以 <span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn></math>，</span>加到第 2 列",
   "每一列的常數都加 1"
  ],
  "a": "ABD",
  "sol": "<p>C 錯：乘以 0 等於丟掉一個方程式。</p><p>E 錯：等號只有右邊加 1，方程式就改變了。</p>"
 },
 "mx-05": {
  "kind": "single",
  "q": "<p>第 1 列乘以某個數，加到第 2 列，讓第 2 列的第 1 個數變成 0。新的第 2 列是哪一個？</p><p><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"aug\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd class=\"bar\"><mn>3</mn></mtd></mtr><mtr><mtd><mn>3</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd><mtd class=\"bar\"><mn>4</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math></p>",
  "op": [
   "<math displaystyle=\"true\"><mn>0</mn><mspace width=\".45em\"></mspace><mo>−</mo><mn>5</mn><mspace width=\".45em\"></mspace><mn>5</mn><mspace width=\".45em\"></mspace><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mspace width=\".45em\"></mspace><mo>−</mo><mn>5</mn></math>",
   "<math displaystyle=\"true\"><mn>0</mn><mspace width=\".45em\"></mspace><mo>−</mo><mn>5</mn><mspace width=\".45em\"></mspace><mo>−</mo><mn>1</mn><mspace width=\".45em\"></mspace><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mspace width=\".45em\"></mspace><mo>−</mo><mn>5</mn></math>",
   "<math displaystyle=\"true\"><mn>0</mn><mspace width=\".45em\"></mspace><mn>7</mn><mspace width=\".45em\"></mspace><mo>−</mo><mn>1</mn><mspace width=\".45em\"></mspace><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mspace width=\".45em\"></mspace><mn>13</mn></math>",
   "<math displaystyle=\"true\"><mn>0</mn><mspace width=\".45em\"></mspace><mo>−</mo><mn>5</mn><mspace width=\".45em\"></mspace><mn>5</mn><mspace width=\".45em\"></mspace><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mspace width=\".45em\"></mspace><mn>4</mn></math>"
  ],
  "a": "A",
  "sol": "<p>第 1 列要乘以 <span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn></math>，</span>得到 <span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>6</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>9</mn></math>。</span></p><p>加到第 2 列：<span class=\"nb\"><math displaystyle=\"true\"><mn>0</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mn>5</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn></math>。</span>常數也要一起算。</p>"
 },
 "mx-06": {
  "kind": "single",
  "q": "<p>增廣矩陣經過列運算變成下面的矩陣，求 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mi>z</mi></math>。</span></p><p><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"aug\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd><mtd class=\"bar\"><mn>3</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd class=\"bar\"><mn>4</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>3</mn></mtd><mtd class=\"bar\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>6</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math></p>",
  "op": [
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></math>",
   "1",
   "2",
   "3"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>z</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></math>，</span><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>4</mn><mo>−</mo><mn>2</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>2</mn></math>，</span><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>3</mn><mo>−</mo><mn>4</mn><mo>+</mo><mn>2</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>1</mn></math>。</span></p><p>總和是 <span class=\"nb\"><math displaystyle=\"true\"><mn>1</mn><mo>+</mo><mn>2</mn><mo>−</mo><mn>2</mn><mo>=</mo><mn>1</mn></math>。</span></p>"
 },
 "mx-07": {
  "kind": "single",
  "q": "<p>增廣矩陣化簡成下面的矩陣，方程組有幾組解？</p><p><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"aug\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd><mtd class=\"bar\"><mn>5</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd class=\"bar\"><mn>3</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd class=\"bar\"><mn>4</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math></p>",
  "op": [
   "無解",
   "恰有一組解",
   "恰有兩組解",
   "無限多組解"
  ],
  "a": "A",
  "sol": "<p>最後一列是 <span class=\"nb\"><math displaystyle=\"true\"><mn>0</mn><mo>=</mo><mn>4</mn></math>，</span>不可能成立，所以無解。</p>"
 },
 "mx-08": {
  "kind": "single",
  "q": "<p>下列哪一個是方程組的解？<math displaystyle=\"true\"><mi>t</mi></math> 是任意實數。</p><p><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"aug\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd><mtd class=\"bar\"><mn>5</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd class=\"bar\"><mn>3</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd class=\"bar\"><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math></p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>5</mn><mo>+</mo><mn>2</mn><mi>t</mi><mo>,</mo><mn>3</mn><mo>−</mo><mi>t</mi><mo>,</mo><mi>t</mi><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>5</mn><mo>−</mo><mn>2</mn><mi>t</mi><mo>,</mo><mn>3</mn><mo>+</mo><mi>t</mi><mo>,</mo><mi>t</mi><mo stretchy=\"false\">)</mo></math>",
   "<span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>5</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>，</span>只有這一組",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mi>t</mi><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "B",
  "sol": "<p>令 <span class=\"nb\"><math displaystyle=\"true\"><mi>z</mi><mo>=</mo><mi>t</mi></math>，</span>第 1 列是 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mn>2</mn><mi>t</mi><mo>=</mo><mn>5</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>5</mn><mo>−</mo><mn>2</mn><mi>t</mi></math>。</span></p><p>第 2 列是 <span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>−</mo><mi>t</mi><mo>=</mo><mn>3</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>3</mn><mo>+</mo><mi>t</mi></math>。</span></p>"
 },
 "mx-09": {
  "kind": "single",
  "q": "<p>方程組有無限多組解，求 <span class=\"nb\"><math displaystyle=\"true\"><mi>k</mi></math>。</span></p><p><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">{</mo><mtable class=\"sys\"><mtr><mtd><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mi>z</mi><mo>=</mo><mn>1</mn></mtd></mtr><mtr><mtd><mi>x</mi><mo>+</mo><mn>2</mn><mi>y</mi><mo>+</mo><mn>3</mn><mi>z</mi><mo>=</mo><mn>4</mn></mtd></mtr><mtr><mtd><mn>2</mn><mi>x</mi><mo>+</mo><mn>3</mn><mi>y</mi><mo>+</mo><mn>4</mn><mi>z</mi><mo>=</mo><mi>k</mi></mtd></mtr></mtable></mrow></math></p>",
  "op": [
   "3",
   "4",
   "5",
   "8"
  ],
  "a": "C",
  "sol": "<p>第三式的左邊剛好是前兩式的左邊相加。</p><p>所以常數也要相等，<math displaystyle=\"true\"><mi>k</mi><mo>=</mo><mn>1</mn><mo>+</mo><mn>4</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>5</mn></math>。</span>如果不是 5 就無解。</p>"
 },
 "mx-10": {
  "kind": "single",
  "q": "<p>二次函數 <math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mi>a</mi><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mi>b</mi><mi>x</mi><mo>+</mo><mi>c</mi></math> 的圖形通過 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>6</mn><mo stretchy=\"false\">)</mo></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi></math>。</span></p>",
  "op": [
   "1",
   "2",
   "3",
   "5"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>0</mn></math> 得到 <span class=\"nb\"><math displaystyle=\"true\"><mi>c</mi><mo>=</mo><mn>1</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>+</mo><mi>b</mi><mo>=</mo><mn>1</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>−</mo><mi>b</mi><mo>=</mo><mn>5</mn></math>，</span>相加得 <span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mi>a</mi><mo>=</mo><mn>6</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>=</mo><mn>3</mn></math>。</span></p>"
 },
 "mx-11": {
  "kind": "single",
  "q": "<p>某園遊會有三種票。買全票 1 張、學生票 1 張、兒童票 1 張共 240 元；全票 2 張、學生票 1 張共 320 元；全票 1 張、兒童票 3 張共 240 元。全票一張多少元？</p>",
  "op": [
   "40 元",
   "80 元",
   "120 元",
   "160 元"
  ],
  "a": "C",
  "sol": "<p>設三種票價是 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>z</mi></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mi>z</mi><mo>=</mo><mn>240</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mi>x</mi><mo>+</mo><mi>y</mi><mo>=</mo><mn>320</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mn>3</mn><mi>z</mi><mo>=</mo><mn>240</mn></math>。</span></p><p>由第二式 <span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>320</mn><mo>−</mo><mn>2</mn><mi>x</mi></math>，</span>代入第一式：<span class=\"nb\"><math displaystyle=\"true\"><mi>z</mi><mo>=</mo><mi>x</mi><mo>−</mo><mn>80</mn></math>。</span></p><p>代入第三式：<span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mn>3</mn><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>80</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>240</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>120</mn></math>。</span></p>"
 },
 "mx-12": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>c</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>4</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>5</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mi>x</mi><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>+</mo><mi>y</mi><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>+</mo><mi>z</mi><mover accent=\"true\"><mrow><mi>c</mi></mrow><mo stretchy=\"false\">→</mo></mover></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi></math>。</span></p>",
  "op": [
   "1",
   "2",
   "3",
   "6"
  ],
  "a": "C",
  "sol": "<p>三個坐標：<span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mi>y</mi><mo>=</mo><mn>4</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>+</mo><mi>z</mi><mo>=</mo><mn>3</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mi>z</mi><mo>=</mo><mn>5</mn></math>。</span></p><p>相加除以 2：<span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mi>z</mi><mo>=</mo><mn>6</mn></math>，</span>所以 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>6</mn><mo>−</mo><mn>3</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>3</mn></math>。</span></p>"
 },
 "mx-13": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mn>3</mn><mo>×</mo><mn>2</mn></math> 階矩陣 <math displaystyle=\"true\"><mi>A</mi></math> 的元是 <span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>a</mi></mrow><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mi>i</mi><mo>−</mo><mn>2</mn><mi>j</mi></math>，</span><math displaystyle=\"true\"><msub><mrow><mi>a</mi></mrow><mrow><mn>32</mn></mrow></msub></math> 是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>4</mn></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math>",
   "1",
   "4"
  ],
  "a": "B",
  "sol": "<p>第 3 列、第 2 行，<span class=\"nb\"><math displaystyle=\"true\"><mi>i</mi><mo>=</mo><mn>3</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>j</mi><mo>=</mo><mn>2</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mo>−</mo><mn>4</mn><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math>。</span></p>"
 },
 "mx-14": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>3</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mi>A</mi><mo>−</mo><mi>B</mi></math>。</span></p>",
  "op": [
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>3</mn></mtd><mtd><mn>3</mn></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></mtd><mtd><mn>6</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>3</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></mtd><mtd><mn>6</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>5</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mn>6</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></mtd><mtd><mn>3</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mi>A</mi><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>4</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>6</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span>再減去 <math displaystyle=\"true\"><mi>B</mi></math> 的相同位置。</p><p>右上角是 <span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mo>−</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>3</mn></math>。</span></p>"
 },
 "mx-15": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>3</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>7</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd><mn>6</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mi>X</mi><mo>−</mo><mi>A</mi><mo>=</mo><mi>B</mi></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mi>X</mi></math>。</span></p>",
  "op": [
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>2</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>8</mn></mtd><mtd><mn>3</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>6</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mfrac><mrow><mn>8</mn></mrow><mrow><mn>3</mn></mrow></mfrac></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></mtd><mtd><mn>2</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>6</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn></mtd><mtd><mn>6</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mn>3</mn><mi>X</mi><mo>=</mo><mi>A</mi><mo>+</mo><mi>B</mi></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>8</mn></mtd><mtd><mn>3</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>6</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span>每個元都除以 3。</p>"
 },
 "mx-16": {
  "kind": "multi",
  "q": "<p><math displaystyle=\"true\"><mi>A</mi></math> 是 <math displaystyle=\"true\"><mn>2</mn><mo>×</mo><mn>3</mn></math> 階，<math displaystyle=\"true\"><mi>B</mi></math> 是 <math displaystyle=\"true\"><mn>3</mn><mo>×</mo><mn>4</mn></math> 階，<math displaystyle=\"true\"><mi>C</mi></math> 是 <math displaystyle=\"true\"><mn>4</mn><mo>×</mo><mn>2</mn></math> 階。下列哪些可以相乘？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math>",
   "<math displaystyle=\"true\"><mi>B</mi><mi>A</mi></math>",
   "<math displaystyle=\"true\"><mi>B</mi><mi>C</mi></math>",
   "<math displaystyle=\"true\"><mi>C</mi><mi>A</mi></math>",
   "<math displaystyle=\"true\"><mi>A</mi><mi>C</mi></math>"
  ],
  "a": "ACD",
  "sol": "<p>左邊的行數要等於右邊的列數。</p><p><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mi>A</mi></math>：</span>4 和 2 不同。<span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>C</mi></math>：</span>3 和 4 不同。</p>"
 },
 "mx-17": {
  "kind": "single",
  "q": "<p>計算 <span class=\"nb\"><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mn>3</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>4</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>。</span></p>",
  "op": [
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>3</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></mtd></mtr><mtr><mtd><mn>11</mn></mtd><mtd><mn>6</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>4</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mn>6</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>4</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>4</mn></mtd></mtr><mtr><mtd><mn>5</mn></mtd><mtd><mn>5</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>5</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>9</mn></mtd><mtd><mn>6</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>"
  ],
  "a": "A",
  "sol": "<p>第 1 列：<span class=\"nb\"><math displaystyle=\"true\"><mn>4</mn><mo>−</mo><mn>1</mn><mo>=</mo><mn>3</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>0</mn><mo>−</mo><mn>2</mn><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></math>。</span></p><p>第 2 列：<span class=\"nb\"><math displaystyle=\"true\"><mn>8</mn><mo>+</mo><mn>3</mn><mo>=</mo><mn>11</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>0</mn><mo>+</mo><mn>6</mn><mo>=</mo><mn>6</mn></math>。</span></p>"
 },
 "mx-18": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>2</mn></mtd><mtd><mi>a</mi></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>3</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>3</mn></mtd></mtr><mtr><mtd><mi>b</mi></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>10</mn></mtd></mtr><mtr><mtd><mn>9</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>+</mo><mi>b</mi></math>。</span></p>",
  "op": [
   "2",
   "4",
   "5",
   "6"
  ],
  "a": "B",
  "sol": "<p>第 2 列：<span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mo>+</mo><mn>3</mn><mi>b</mi><mo>=</mo><mn>9</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>b</mi><mo>=</mo><mn>2</mn></math>。</span></p><p>第 1 列：<span class=\"nb\"><math displaystyle=\"true\"><mn>6</mn><mo>+</mo><mn>2</mn><mi>a</mi><mo>=</mo><mn>10</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>=</mo><mn>2</mn></math>，</span>總和是 4。</p>"
 },
 "mx-19": {
  "kind": "multi",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi></math>、</span><math displaystyle=\"true\"><mi>C</mi></math> 都是二階方陣，<math displaystyle=\"true\"><mi>O</mi></math> 是零矩陣，<math displaystyle=\"true\"><mi>I</mi></math> 是單位方陣。下列哪些一定成立？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mo>=</mo><mi>B</mi><mi>A</mi></math>",
   "<math displaystyle=\"true\"><mi>A</mi><mo stretchy=\"false\">(</mo><mi>B</mi><mo>+</mo><mi>C</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>A</mi><mi>B</mi><mo>+</mo><mi>A</mi><mi>C</mi></math>",
   "如果 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mo>=</mo><mi>O</mi></math>，</span>則 <math displaystyle=\"true\"><mi>A</mi><mo>=</mo><mi>O</mi></math> 或 <math displaystyle=\"true\"><mi>B</mi><mo>=</mo><mi>O</mi></math>",
   "<math displaystyle=\"true\"><mi>A</mi><mi>I</mi><mo>=</mo><mi>I</mi><mi>A</mi></math><wbr><math displaystyle=\"true\"><mo>=</mo><mi>A</mi></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mi>A</mi><mo>+</mo><mi>B</mi><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><msup><mrow><mi>A</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>2</mn><mi>A</mi><mi>B</mi><mo>+</mo><msup><mrow><mi>B</mi></mrow><mrow><mn>2</mn></mrow></msup></math>"
  ],
  "a": "BD",
  "sol": "<p>A 錯：矩陣乘法不一定能交換順序。</p><p>C 錯：兩個都不是零矩陣，相乘也可能是零矩陣。</p><p>E 錯：<math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math> 和 <math displaystyle=\"true\"><mi>B</mi><mi>A</mi></math> 不一定相等，不能合併。</p>"
 },
 "mx-20": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>3</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>A</mi></mrow><mrow><mn>20</mn></mrow></msup></math>。</span></p>",
  "op": [
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>60</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>23</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>20</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>60</mn></mtd><mtd><mn>20</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>3</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>A</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>6</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span>每多乘一次，左下角增加 3。</p><p>20 次就是 <span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mo>×</mo><mn>20</mn><mo>=</mo><mn>60</mn></math>。</span></p>"
 },
 "mx-21": {
  "kind": "multi",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>2</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>3</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span>下列敘述哪些正確？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>3</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mi>B</mi><mi>A</mi><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0</mn></mtd><mtd><mn>3</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mo>=</mo><mi>B</mi><mi>A</mi></math>",
   "<math displaystyle=\"true\"><msup><mrow><mi>B</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><mi>I</mi></math>",
   "<math displaystyle=\"true\"><msup><mrow><mi>A</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>4</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>9</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>"
  ],
  "a": "ABDE",
  "sol": "<p>直接計算就能判斷。<math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math> 和 <math displaystyle=\"true\"><mi>B</mi><mi>A</mi></math> 不相等，所以 C 錯。</p>"
 },
 "mx-22": {
  "kind": "single",
  "q": "<p>求 <math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>4</mn></mtd><mtd><mn>3</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mn>2</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math> 的乘法反方陣。</p>",
  "op": [
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>2</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></mtd><mtd><mn>4</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mfrac><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>2</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>"
  ],
  "a": "A",
  "sol": "<p>行列式是 <span class=\"nb\"><math displaystyle=\"true\"><mn>8</mn><mo>−</mo><mn>6</mn><mo>=</mo><mn>2</mn></math>。</span></p><p>交換、變號得到 <span class=\"nb\"><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>2</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></mtd><mtd><mn>4</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span>再除以 2。</p>"
 },
 "mx-23": {
  "kind": "multi",
  "q": "<p><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mi>k</mi></mtd><mtd><mn>4</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mi>k</mi></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math> 沒有乘法反方陣，<math displaystyle=\"true\"><mi>k</mi></math> 可能是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>4</mn></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></math>",
   "0",
   "2",
   "4"
  ],
  "a": "BD",
  "sol": "<p>行列式 <span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>k</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>4</mn><mo>=</mo><mn>0</mn></math>，</span>所以 <span class=\"nb\"><math displaystyle=\"true\"><mi>k</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">±</mo><mn>2</mn></math>。</span></p>"
 },
 "mx-24": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>3</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>4</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>5</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>X</mi><mo>=</mo><mi>B</mi></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mi>X</mi></math>。</span></p>",
  "op": [
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>11</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>7</mn></mtd></mtr><mtr><mtd><mn>14</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>9</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>14</mn></mtd><mtd><mn>3</mn></mtd></mtr><mtr><mtd><mn>19</mn></mtd><mtd><mn>4</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>4</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>A</mi></mrow><mrow><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mrow></msup><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>3</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span>乘在 <math displaystyle=\"true\"><mi>B</mi></math> 的左邊。</p><p><math displaystyle=\"true\"><mi>X</mi><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>3</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math> <math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>4</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>5</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math> <span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>。</span></p>"
 },
 "mx-25": {
  "kind": "multi",
  "q": "<p>下列哪些可以是轉移矩陣？每一行代表現在的狀態。</p>",
  "op": [
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0.3</mn></mtd><mtd><mn>0.6</mn></mtd></mtr><mtr><mtd><mn>0.7</mn></mtd><mtd><mn>0.4</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0.3</mn></mtd><mtd><mn>0.7</mn></mtd></mtr><mtr><mtd><mn>0.6</mn></mtd><mtd><mn>0.4</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>0.5</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0.5</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1.2</mn></mtd><mtd><mn>0.1</mn></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>0.2</mn></mtd><mtd><mn>0.9</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0.5</mn></mtd><mtd><mn>0.5</mn></mtd></mtr><mtr><mtd><mn>0.5</mn></mtd><mtd><mn>0.5</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>"
  ],
  "a": "ACE",
  "sol": "<p>每個元都不能是負數，而且每一行的和是 1。</p><p>B 是橫的一列相加等於 1，直的一行是 0.9 和 1.1。D 有負數。</p>"
 },
 "mx-26": {
  "kind": "single",
  "q": "<p>某生早餐只吃飯糰或麵包。今天吃飯糰，明天吃飯糰的機率是 0.4；今天吃麵包，明天吃飯糰的機率是 0.7。今天吃麵包，求後天吃飯糰的機率。</p>",
  "op": [
   "0.28",
   "0.49",
   "0.7",
   "0.82"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><msub><mrow><mi>X</mi></mrow><mrow><mn>1</mn></mrow></msub><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0.4</mn></mtd><mtd><mn>0.7</mn></mtd></mtr><mtr><mtd><mn>0.6</mn></mtd><mtd><mn>0.3</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math> <span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0.7</mn></mtd></mtr><mtr><mtd><mn>0.3</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>。</span></p><p>後天吃飯糰：<math displaystyle=\"true\"><mn>0.4</mn><mo>×</mo><mn>0.7</mn><mo>+</mo><mn>0.7</mn><mo>×</mo><mn>0.3</mn></math> <math displaystyle=\"true\"><mo>=</mo><mn>0.28</mn><mo>+</mo><mn>0.21</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>0.49</mn></math>。</span></p>"
 },
 "mx-27": {
  "kind": "single",
  "q": "<p>承上題，長期下來，這位學生吃飯糰的機率會接近多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>7</mn></mrow><mrow><mn>13</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>6</mn></mrow><mrow><mn>13</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>7</mn></mrow><mrow><mn>10</mn></mrow></mfrac></math>"
  ],
  "a": "B",
  "sol": "<p>穩定時，<span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>0.4</mn><mi>x</mi><mo>+</mo><mn>0.7</mn><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>x</mi><mo stretchy=\"false\">)</mo></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mn>1.3</mn><mi>x</mi><mo>=</mo><mn>0.7</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mfrac><mrow><mn>7</mn></mrow><mrow><mn>13</mn></mrow></mfrac></math>。</span></p>"
 },
 "mx-28": {
  "kind": "single",
  "q": "<p>線性變換 <math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd><mn>3</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math> 把點 <math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 變到哪裡？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>5</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>9</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>6</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mo>+</mo><mn>2</mn><mo>=</mo><mn>5</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo>+</mo><mn>3</mn><mo>=</mo><mn>0</mn></math>。</span></p>"
 },
 "mx-29": {
  "kind": "single",
  "q": "<p>線性變換把 <math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math> 變到 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>，</span>把 <math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 變到 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>，</span>求這個矩陣。</p>",
  "op": [
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>5</mn></mtd><mtd><mn>3</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>2</mn></mtd><mtd><mn>5</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>3</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>5</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>3</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>3</mn></mtd><mtd><mn>5</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>"
  ],
  "a": "A",
  "sol": "<p><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math> 變到的位置是第 1 行，<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 變到的位置是第 2 行。</p>"
 },
 "mx-30": {
  "kind": "single",
  "q": "<p>線性變換 <math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math> 把點 <math displaystyle=\"true\"><mi>P</mi></math> 變到 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>7</mn><mo>,</mo><mn>4</mn><mo stretchy=\"false\">)</mo></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi></math>。</span></p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>18</mn><mo>,</mo><mn>11</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>4</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mi>x</mi><mo>+</mo><mi>y</mi><mo>=</mo><mn>7</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mi>y</mi><mo>=</mo><mn>4</mn></math>，</span>相減得 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>3</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>1</mn></math>。</span></p>"
 },
 "mx-31": {
  "kind": "single",
  "q": "<p>點 <math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 以原點為中心，逆時針旋轉 90°，會到哪裡？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>3</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd></mtr><mtr><mtd><mn>3</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>。</span></p><p><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math> 是順時針旋轉 90° 的結果。</p>"
 },
 "mx-32": {
  "kind": "multi",
  "q": "<p>下列哪些矩陣是鏡射矩陣？</p>",
  "op": [
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mfrac><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></mfrac></mtd><mtd><mfrac><mrow><mn>4</mn></mrow><mrow><mn>5</mn></mrow></mfrac></mtd></mtr><mtr><mtd><mfrac><mrow><mn>4</mn></mrow><mrow><mn>5</mn></mrow></mfrac></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></mfrac></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>"
  ],
  "a": "ACE",
  "sol": "<p>鏡射矩陣的左上和右下互為相反數，另外兩個數相等，行列式是 <span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math>。</span></p><p>B 是旋轉 90°，D 是推移。</p>"
 },
 "mx-33": {
  "kind": "single",
  "q": "<p>點 <math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math> 沿 <math displaystyle=\"true\"><mi>x</mi></math> 軸方向推移 <math displaystyle=\"true\"><mi>y</mi></math> 坐標的 2 倍，新的坐標是哪一個？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>7</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>8</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>4</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>5</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>3</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>8</mn></mtd></mtr><mtr><mtd><mn>3</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>，</span><math displaystyle=\"true\"><mi>y</mi></math> 坐標不變。</p>"
 },
 "mx-34": {
  "kind": "single",
  "q": "<p>面積是 4 的三角形，經過 <math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>3</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math> 變換，新的面積是多少？</p>",
  "op": [
   "7",
   "20",
   "28",
   "196"
  ],
  "a": "C",
  "sol": "<p>行列式是 <span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>−</mo><mn>6</mn><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>7</mn></math>，</span>面積變成 7 倍。</p><p><span class=\"nb\"><math displaystyle=\"true\"><mn>4</mn><mo>×</mo><mn>7</mn><mo>=</mo><mn>28</mn></math>。</span>面積要用絕對值。</p>"
 },
 "mx-35": {
  "kind": "single",
  "q": "<p>先對 <math displaystyle=\"true\"><mi>y</mi></math> 軸鏡射，再以原點為中心逆時針旋轉 90°，合成的矩陣是哪一個？</p>",
  "op": [
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>"
  ],
  "a": "A",
  "sol": "<p>先做的寫在右邊：</p><p><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math> <span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mtable class=\"mat\"><mtr><mtd><mn>0</mn></mtd><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd></mtr><mtr><mtd><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">]</mo></mrow></math>。</span></p>"
 },
 "mx-36": {
  "kind": "multi",
  "q": "<p><math displaystyle=\"true\"><mi>A</mi></math> 是以原點為中心逆時針旋轉 30° 的矩陣，下列哪些正確？</p>",
  "op": [
   "<math displaystyle=\"true\"><msup><mrow><mi>A</mi></mrow><mrow><mn>3</mn></mrow></msup></math> 是旋轉 90°",
   "<math displaystyle=\"true\"><msup><mrow><mi>A</mi></mrow><mrow><mn>6</mn></mrow></msup><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mi>I</mi></math>",
   "<math displaystyle=\"true\"><msup><mrow><mi>A</mi></mrow><mrow><mn>12</mn></mrow></msup><mo>=</mo><mi>I</mi></math>",
   "<math displaystyle=\"true\"><msup><mrow><mi>A</mi></mrow><mrow><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mrow></msup></math> 是順時針旋轉 30°",
   "<math displaystyle=\"true\"><mi>A</mi></math> 的行列式是 <math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math>"
  ],
  "a": "ABCD",
  "sol": "<p>每多乘一次，就多轉 30°。旋轉 180° 是 <span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mi>I</mi></math>，</span>旋轉 360° 回到原處。</p><p>E 錯：旋轉矩陣的行列式是 1。</p>"
 }
};
