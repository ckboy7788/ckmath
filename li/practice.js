const PRACTICE={
 "li-01": {
  "kind": "multi",
  "q": "<p>下列哪些數列收斂？</p>",
  "op": [
   "<math displaystyle=\"true\"><msub><mrow><mi>a</mi></mrow><mrow><mi>n</mi></mrow></msub><mo>=</mo><mfrac><mrow><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mi>n</mi></mrow></msup></mrow><mrow><mi>n</mi></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><msub><mrow><mi>a</mi></mrow><mrow><mi>n</mi></mrow></msub><mo>=</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mi>n</mi></mrow></msup></math>",
   "<math displaystyle=\"true\"><msub><mrow><mi>a</mi></mrow><mrow><mi>n</mi></mrow></msub><mo>=</mo><mo stretchy=\"false\">(</mo><mfrac><mrow><mn>4</mn></mrow><mrow><mn>5</mn></mrow></mfrac><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mi>n</mi></mrow></msup></math>",
   "<math displaystyle=\"true\"><msub><mrow><mi>a</mi></mrow><mrow><mi>n</mi></mrow></msub><mo>=</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mfrac><mrow><mn>5</mn></mrow><mrow><mn>4</mn></mrow></mfrac><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mi>n</mi></mrow></msup></math>",
   "<math displaystyle=\"true\"><msub><mrow><mi>a</mi></mrow><mrow><mi>n</mi></mrow></msub><mo>=</mo><mn>7</mn></math>"
  ],
  "a": "ACE",
  "sol": "<p>A、C 都收斂到 0，E 每一項都是 7，收斂到 7。</p><p>B 一直跳，D 的大小越來越大，都發散。</p>"
 },
 "li-02": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mo>⟨</mo><mo stretchy=\"false\">(</mo><mfrac><mrow><mi>x</mi><mo>+</mo><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mi>n</mi></mrow></msup><mo>⟩</mo></math> 收斂，<math displaystyle=\"true\"><mi>x</mi></math> 的範圍是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn><mo><</mo><mi>x</mi><mo><</mo><mn>3</mn></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn><mo>≤</mo><mi>x</mi><mo>≤</mo><mn>3</mn></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn><mo>≤</mo><mi>x</mi><mo><</mo><mn>3</mn></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn><mo><</mo><mi>x</mi><mo>≤</mo><mn>3</mn></math>"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo><</mo><mfrac><mrow><mi>x</mi><mo>+</mo><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>≤</mo><mn>1</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>4</mn><mo><</mo><mi>x</mi><mo>+</mo><mn>1</mn><mo>≤</mo><mn>4</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn><mo><</mo><mi>x</mi><mo>≤</mo><mn>3</mn></math>。</span></p>"
 },
 "li-03": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mo>⟨</mo><msub><mrow><mi>a</mi></mrow><mrow><mi>n</mi></mrow></msub><mo>⟩</mo></math> 收斂到 3，<math displaystyle=\"true\"><mo>⟨</mo><msub><mrow><mi>b</mi></mrow><mrow><mi>n</mi></mrow></msub><mo>⟩</mo></math> 收斂到 −2，<math displaystyle=\"true\"><mn>2</mn><msub><mrow><mi>a</mi></mrow><mrow><mi>n</mi></mrow></msub><mo>+</mo><msubsup><mrow><mi>b</mi></mrow><mrow><mi>n</mi></mrow><mrow><mn>2</mn></mrow></msubsup></math> 的極限是多少？</p>",
  "op": [
   "2",
   "10",
   "8",
   "−2"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mo>×</mo><mn>3</mn><mo>+</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><mn>10</mn></math>。</span></p>"
 },
 "li-04": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><munder><mi mathvariant=\"normal\">lim</mi><mrow><mi>n</mi><mo>→</mo><mi>∞</mi></mrow></munder><mspace width=\".17em\"></mspace><mfrac><mrow><mn>5</mn><msup><mrow><mi>n</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>3</mn></mrow><mrow><mn>1</mn><mo>−</mo><mn>2</mn><msup><mrow><mi>n</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></math> 是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mfrac><mrow><mn>5</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "5",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>5</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "3"
  ],
  "a": "A",
  "sol": "<p>同除 <span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>n</mi></mrow><mrow><mn>2</mn></mrow></msup></math>，</span>係數的比是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>5</mn></mrow><mrow><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></mrow></mfrac></math>。</span></p>"
 },
 "li-05": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><munder><mi mathvariant=\"normal\">lim</mi><mrow><mi>n</mi><mo>→</mo><mi>∞</mi></mrow></munder><mspace width=\".17em\"></mspace><mfrac><mrow><msup><mrow><mn>4</mn></mrow><mrow><mi>n</mi></mrow></msup><mo>+</mo><msup><mrow><mn>3</mn></mrow><mrow><mi>n</mi></mrow></msup></mrow><mrow><msup><mrow><mn>4</mn></mrow><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></msup><mo>−</mo><msup><mrow><mn>3</mn></mrow><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></msup></mrow></mfrac></math> 是多少？</p>",
  "op": [
   "1",
   "4",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>"
  ],
  "a": "C",
  "sol": "<p>同除 <span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mn>4</mn></mrow><mrow><mi>n</mi></mrow></msup></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn><mo>+</mo><mn>0</mn></mrow><mrow><mn>4</mn><mo>−</mo><mn>0</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>。</span></p>"
 },
 "li-06": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><munder><mi mathvariant=\"normal\">lim</mi><mrow><mi>n</mi><mo>→</mo><mi>∞</mi></mrow></munder><mo stretchy=\"false\">(</mo><msqrt><mrow><msup><mrow><mi>n</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>6</mn><mi>n</mi></mrow></msqrt><mo>−</mo><mi>n</mi><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "0",
   "6",
   "發散",
   "3"
  ],
  "a": "D",
  "sol": "<p>有理化得 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>6</mn><mi>n</mi></mrow><mrow><msqrt><mrow><msup><mrow><mi>n</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>6</mn><mi>n</mi></mrow></msqrt><mo>+</mo><mi>n</mi></mrow></mfrac></math>，</span>同除 <span class=\"nb\"><math displaystyle=\"true\"><mi>n</mi></math>，</span>極限是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>6</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo>=</mo><mn>3</mn></math>。</span></p>"
 },
 "li-07": {
  "kind": "single",
  "q": "<p>對所有正整數 <span class=\"nb\"><math displaystyle=\"true\"><mi>n</mi></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>4</mn><msup><mrow><mi>n</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mi>n</mi><mo>≤</mo><msup><mrow><mi>n</mi></mrow><mrow><mn>2</mn></mrow></msup><msub><mrow><mi>a</mi></mrow><mrow><mi>n</mi></mrow></msub><mo>≤</mo><mn>4</mn><msup><mrow><mi>n</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>3</mn><mi>n</mi></math>，</span><math displaystyle=\"true\"><msub><mrow><mi>a</mi></mrow><mrow><mi>n</mi></mrow></msub></math> 的極限是多少？</p>",
  "op": [
   "−1",
   "4",
   "3",
   "無法判斷"
  ],
  "a": "B",
  "sol": "<p>同除 <span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>n</mi></mrow><mrow><mn>2</mn></mrow></msup></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>4</mn><mo>−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mi>n</mi></mrow></mfrac><mo>≤</mo><msub><mrow><mi>a</mi></mrow><mrow><mi>n</mi></mrow></msub><mo>≤</mo><mn>4</mn><mo>+</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mi>n</mi></mrow></mfrac></math>，</span>兩邊的極限都是 4。</p>"
 },
 "li-08": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><munder><mi mathvariant=\"normal\">lim</mi><mrow><mi>n</mi><mo>→</mo><mi>∞</mi></mrow></munder><mspace width=\".17em\"></mspace><mfrac><mrow><mn>2</mn><mi>n</mi><mo>+</mo><mi mathvariant=\"normal\">cos</mi><mspace width=\".17em\"></mspace><mi>n</mi></mrow><mrow><mi>n</mi></mrow></mfrac></math> 是多少？</p>",
  "op": [
   "2",
   "3",
   "1",
   "不存在"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mo>−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mi>n</mi></mrow></mfrac><mo>≤</mo><mfrac><mrow><mn>2</mn><mi>n</mi><mo>+</mo><mi mathvariant=\"normal\">cos</mi><mspace width=\".17em\"></mspace><mi>n</mi></mrow><mrow><mi>n</mi></mrow></mfrac><mo>≤</mo><mn>2</mn><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mi>n</mi></mrow></mfrac></math>，</span>極限是 2。</p>"
 },
 "li-09": {
  "kind": "single",
  "q": "<p>用數學歸納法證明 <span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mn>2</mn></mrow><mrow><mi>n</mi></mrow></msup><mo>></mo><msup><mrow><mi>n</mi></mrow><mrow><mn>2</mn></mrow></msup></math>，</span>要從哪一個 <math displaystyle=\"true\"><mi>n</mi></math> 開始，之後才會全部成立？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>n</mi><mo>=</mo><mn>1</mn></math>",
   "<math displaystyle=\"true\"><mi>n</mi><mo>=</mo><mn>3</mn></math>",
   "<math displaystyle=\"true\"><mi>n</mi><mo>=</mo><mn>5</mn></math>",
   "<math displaystyle=\"true\"><mi>n</mi><mo>=</mo><mn>4</mn></math>"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mi>n</mi><mo>=</mo><mn>1</mn></math> 成立，但 <span class=\"nb\"><math displaystyle=\"true\"><mi>n</mi><mo>=</mo><mn>2</mn></math>、</span>3、4 都不成立（<span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mn>2</mn></mrow><mrow><mn>4</mn></mrow></msup><mo>=</mo><msup><mrow><mn>4</mn></mrow><mrow><mn>2</mn></mrow></msup></math>）</span>。<math displaystyle=\"true\"><mi>n</mi><mo>=</mo><mn>5</mn></math> 時 <span class=\"nb\"><math displaystyle=\"true\"><mn>32</mn><mo>></mo><mn>25</mn></math>，</span>之後都成立。</p>"
 },
 "li-10": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><munderover class=\"sgm\"><mo largeop=\"false\" stretchy=\"false\">Σ</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mrow><mn>20</mn></mrow></munderover><mo stretchy=\"false\">(</mo><mn>3</mn><mi>k</mi><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "609",
   "610",
   "629",
   "630"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mo>×</mo><mn>210</mn><mo>−</mo><mn>20</mn><mo>=</mo><mn>610</mn></math>。</span></p>"
 },
 "li-11": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>1</mn><mo>×</mo><mn>2</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn><mo>×</mo><mn>3</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn><mo>×</mo><mn>4</mn></mrow></mfrac><mo>+</mo><mi>⋯</mi></math> 的和是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "2",
   "發散",
   "1"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>S</mi></mrow><mrow><mi>n</mi></mrow></msub><mo>=</mo><mn>1</mn><mo>−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></mfrac></math>，</span>極限是 1。</p>"
 },
 "li-12": {
  "kind": "multi",
  "q": "<p>下列哪些正確？</p>",
  "op": [
   "級數收斂時，<math displaystyle=\"true\"><msub><mrow><mi>a</mi></mrow><mrow><mi>n</mi></mrow></msub></math> 的極限一定是 0",
   "<math displaystyle=\"true\"><msub><mrow><mi>a</mi></mrow><mrow><mi>n</mi></mrow></msub></math> 的極限是 0 時，級數一定收斂",
   "<math displaystyle=\"true\"><msub><mrow><mi>a</mi></mrow><mrow><mi>n</mi></mrow></msub></math> 的極限是 1 時，級數一定發散",
   "<math displaystyle=\"true\"><msub><mrow><mi>S</mi></mrow><mrow><mi>n</mi></mrow></msub><mo>=</mo><mfrac><mrow><mn>2</mn><mi>n</mi></mrow><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></mfrac></math> 時，級數的和是 2",
   "<math displaystyle=\"true\"><mn>1</mn><mo>−</mo><mn>1</mn><mo>+</mo><mn>1</mn><mo>−</mo><mn>1</mn><mo>+</mo><mi>⋯</mi></math> 的和是 0"
  ],
  "a": "ACD",
  "sol": "<p>B：<math displaystyle=\"true\"><mn>1</mn><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>+</mo><mi>⋯</mi></math> 發散。E：部分和一直是 1、0 輪流，發散。</p>"
 },
 "li-13": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mn>9</mn><mo>+</mo><mn>3</mn><mo>+</mo><mn>1</mn><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>+</mo><mi>⋯</mi></math> 的和是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>27</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "14",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>27</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "發散"
  ],
  "a": "A",
  "sol": "<p>首項 9，公比 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>9</mn></mrow><mrow><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>27</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>。</span></p>"
 },
 "li-14": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mn>0.</mn><mover accent=\"true\"><mrow><mn>36</mn></mrow><mo stretchy=\"true\">‾</mo></mover></math> 化成最簡分數是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>9</mn></mrow><mrow><mn>25</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>18</mn></mrow><mrow><mn>55</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>11</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>9</mn></mrow><mrow><mn>11</mn></mrow></mfrac></math>"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mfrac><mrow><mn>0.36</mn></mrow><mrow><mn>1</mn><mo>−</mo><mn>0.01</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>36</mn></mrow><mrow><mn>99</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>4</mn></mrow><mrow><mn>11</mn></mrow></mfrac></math>。</span></p>"
 },
 "li-15": {
  "kind": "single",
  "q": "<p>一顆球從 10 公尺高落下，每次彈起的高度是前一次的 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>。</span>球停下來以前，總共走了多少公尺？</p>",
  "op": [
   "25",
   "40",
   "30",
   "50"
  ],
  "a": "B",
  "sol": "<p>第一次落下 10，之後每次都有上和下：<math displaystyle=\"true\"><mn>10</mn><mo>+</mo><mn>2</mn><mo>×</mo><mfrac><mrow><mn>6</mn></mrow><mrow><mn>1</mn><mo>−</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></mfrac></mrow></mfrac><mo>=</mo><mn>10</mn><mo>+</mo><mn>30</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>40</mn></math>。</span></p>"
 },
 "li-16": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><msqrt><mrow><mn>4</mn><mo>−</mo><mi>x</mi></mrow></msqrt></mrow></mfrac></math> 的定義域是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>x</mi><mo><</mo><mn>4</mn></math>",
   "<math displaystyle=\"true\"><mi>x</mi><mo>≤</mo><mn>4</mn></math>",
   "<math displaystyle=\"true\"><mi>x</mi><mo>></mo><mn>4</mn></math>",
   "<math displaystyle=\"true\"><mi>x</mi><mo>≠</mo><mn>4</mn></math>"
  ],
  "a": "A",
  "sol": "<p>根號裡要大於或等於 0，又在分母，不能是 0，所以 <span class=\"nb\"><math displaystyle=\"true\"><mn>4</mn><mo>−</mo><mi>x</mi><mo>></mo><mn>0</mn></math>。</span></p>"
 },
 "li-17": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>1</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>g</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>x</mi><mo>−</mo><mn>2</mn></math>，</span><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>g</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "8",
   "10",
   "5",
   "2"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>g</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>1</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>2</mn></math>。</span></p>"
 },
 "li-18": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>3</mn><mi>x</mi><mo>−</mo><mn>1</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>g</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">)</mo><mo>=</mo><mn>6</mn><mi>x</mi><mo>+</mo><mn>5</mn></math>，</span><math displaystyle=\"true\"><mi>g</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo></math> 是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mn>2</mn><mi>x</mi><mo>+</mo><mn>4</mn></math>",
   "<math displaystyle=\"true\"><mn>18</mn><mi>x</mi><mo>+</mo><mn>14</mn></math>",
   "<math displaystyle=\"true\"><mn>2</mn><mi>x</mi><mo>+</mo><mn>2</mn></math>",
   "<math displaystyle=\"true\"><mn>3</mn><mi>x</mi><mo>+</mo><mn>6</mn></math>"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mi>g</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>−</mo><mn>1</mn><mo>=</mo><mn>6</mn><mi>x</mi><mo>+</mo><mn>5</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>g</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>2</mn><mi>x</mi><mo>+</mo><mn>2</mn></math>。</span></p>"
 },
 "li-19": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mo>[</mo><mn>3.8</mn><mo>]</mo><mo>+</mo><mo>[</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2.4</mn><mo>]</mo></math> 是多少？（<math displaystyle=\"true\"><mo>[</mo><mi>x</mi><mo>]</mo></math> 是不超過 <math displaystyle=\"true\"><mi>x</mi></math> 的最大整數）</p>",
  "op": [
   "0",
   "1",
   "2",
   "−1"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mo>[</mo><mn>3.8</mn><mo>]</mo><mo>=</mo><mn>3</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mo>[</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2.4</mn><mo>]</mo><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn></math>，</span>相加是 0。</p>"
 },
 "li-20": {
  "kind": "multi",
  "q": "<p>下列哪些是偶函數？</p>",
  "op": [
   "<math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>4</mn></mrow></msup><mo>−</mo><mn>2</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math>",
   "<math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><mn>1</mn></math>",
   "<math displaystyle=\"true\"><mi mathvariant=\"normal\">cos</mi><mspace width=\".17em\"></mspace><mi>x</mi></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">|</mo><mrow><mi>x</mi></mrow><mo stretchy=\"true\" fence=\"true\">|</mo></mrow><mo>+</mo><mn>1</mn></math>",
   "<math displaystyle=\"true\"><mi>x</mi><mspace width=\".17em\"></mspace><mi mathvariant=\"normal\">sin</mi><mspace width=\".17em\"></mspace><mi>x</mi></math>"
  ],
  "a": "ACDE",
  "sol": "<p>B：<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><mn>1</mn></math> 和原來不同。E：<span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mi mathvariant=\"normal\">sin</mi><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>x</mi><mspace width=\".17em\"></mspace><mi mathvariant=\"normal\">sin</mi><mspace width=\".17em\"></mspace><mi>x</mi></math>。</span></p>"
 },
 "li-21": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mrow><mo stretchy=\"true\" fence=\"true\">|</mo><mrow><mi>x</mi><mo>−</mo><mn>2</mn></mrow><mo stretchy=\"true\" fence=\"true\">|</mo></mrow><mo>+</mo><mrow><mo stretchy=\"true\" fence=\"true\">|</mo><mrow><mi>x</mi><mo>−</mo><mn>5</mn></mrow><mo stretchy=\"true\" fence=\"true\">|</mo></mrow></math> 的最小值是多少？</p>",
  "op": [
   "2",
   "5",
   "3",
   "7"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mn>2</mn><mo>≤</mo><mi>x</mi><mo>≤</mo><mn>5</mn></math> 時，<math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mo stretchy=\"false\">(</mo><mn>5</mn><mo>−</mo><mi>x</mi><mo stretchy=\"false\">)</mo></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>3</mn></math>，</span>其他地方更大。</p>"
 },
 "li-22": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mi>x</mi><mo>−</mo><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math> 的反函數是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mi>x</mi><mo>−</mo><mn>1</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mn>2</mn><mi>x</mi><mo>+</mo><mn>1</mn></math>",
   "<math displaystyle=\"true\"><mn>2</mn><mi>x</mi><mo>−</mo><mn>1</mn></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mi>x</mi><mo>+</mo><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mfrac><mrow><mi>x</mi><mo>−</mo><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>2</mn><mi>y</mi><mo>+</mo><mn>1</mn></math>，</span>交換文字得 <span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mi>x</mi><mo>+</mo><mn>1</mn></math>。</span></p>"
 },
 "li-23": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><mn>2</mn><mi>x</mi><mo>−</mo><mn>1</mn></math>，</span><math displaystyle=\"true\"><msup><mrow><mi>f</mi></mrow><mrow><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mrow></msup><mo stretchy=\"false\">(</mo><mn>11</mn><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "2",
   "3",
   "1",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>11</mn></mrow></mfrac></math>"
  ],
  "a": "A",
  "sol": "<p><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>8</mn><mo>+</mo><mn>4</mn><mo>−</mo><mn>1</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>11</mn></math>，</span>所以 <span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>f</mi></mrow><mrow><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mrow></msup><mo stretchy=\"false\">(</mo><mn>11</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>2</mn></math>。</span></p>"
 },
 "li-24": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>a</mi><mi>x</mi><mo>+</mo><mi>b</mi></math> 的圖形通過 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>，</span>反函數的圖形通過 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>9</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>。</span><math displaystyle=\"true\"><mi>a</mi><mo>+</mo><mi>b</mi></math> 是多少？</p>",
  "op": [
   "3",
   "4",
   "7",
   "5"
  ],
  "a": "D",
  "sol": "<p>反函數通過 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>9</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>，</span>表示 <span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>9</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>+</mo><mi>b</mi><mo>=</mo><mn>5</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mi>a</mi><mo>+</mo><mi>b</mi><mo>=</mo><mn>9</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>=</mo><mn>2</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>b</mi><mo>=</mo><mn>3</mn></math>。</span></p>"
 },
 "li-25": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><munder><mi mathvariant=\"normal\">lim</mi><mrow><mi>x</mi><mo>→</mo><mn>3</mn></mrow></munder><mspace width=\".17em\"></mspace><mfrac><mrow><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mi>x</mi><mo>−</mo><mn>6</mn></mrow><mrow><mi>x</mi><mo>−</mo><mn>3</mn></mrow></mfrac></math> 是多少？</p>",
  "op": [
   "0",
   "不存在",
   "5",
   "6"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>3</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>2</mn><mo stretchy=\"false\">)</mo></mrow><mrow><mi>x</mi><mo>−</mo><mn>3</mn></mrow></mfrac><mo>=</mo><mi>x</mi><mo>+</mo><mn>2</mn></math>，</span>極限是 5。</p>"
 },
 "li-26": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><munder><mi mathvariant=\"normal\">lim</mi><mrow><mi>x</mi><mo>→</mo><mn>4</mn></mrow></munder><mspace width=\".17em\"></mspace><mfrac><mrow><mi>x</mi><mo>−</mo><mn>4</mn></mrow><mrow><msqrt><mrow><mi>x</mi></mrow></msqrt><mo>−</mo><mn>2</mn></mrow></mfrac></math> 是多少？</p>",
  "op": [
   "4",
   "2",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "0"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>−</mo><mn>4</mn><mo>=</mo><mo stretchy=\"false\">(</mo><msqrt><mrow><mi>x</mi></mrow></msqrt><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><msqrt><mrow><mi>x</mi></mrow></msqrt><mo>+</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>，</span>約分後極限是 4。</p>"
 },
 "li-27": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><munder><mi mathvariant=\"normal\">lim</mi><mrow><mi>x</mi><mo>→</mo><mn>2</mn></mrow></munder><mspace width=\".17em\"></mspace><mfrac><mrow><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mi>a</mi><mi>x</mi><mo>+</mo><mi>b</mi></mrow><mrow><mi>x</mi><mo>−</mo><mn>2</mn></mrow></mfrac><mo>=</mo><mn>7</mn></math>，</span><math displaystyle=\"true\"><mi>a</mi><mo>+</mo><mi>b</mi></math> 是多少？</p>",
  "op": [
   "−10",
   "−7",
   "3",
   "7"
  ],
  "a": "B",
  "sol": "<p>分子是 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>5</mn><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>3</mn><mi>x</mi><mo>−</mo><mn>10</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>=</mo><mn>3</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>b</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>10</mn></math>，</span>相加是 −7。</p>"
 },
 "li-28": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>2</mn><mi>x</mi><mo>−</mo><mn>3</mn></mrow><mrow><mi>x</mi><mo>−</mo><mn>1</mn></mrow></mfrac></math>（<span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>≠</mo><mn>1</mn></math>）</span>，<span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mi>k</mi></math>，</span><math displaystyle=\"true\"><mi>f</mi></math> 在 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>1</mn></math> 連續，<math displaystyle=\"true\"><mi>k</mi></math> 是多少？</p>",
  "op": [
   "0",
   "2",
   "3",
   "4"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>3</mn><mo stretchy=\"false\">)</mo></mrow><mrow><mi>x</mi><mo>−</mo><mn>1</mn></mrow></mfrac><mo>=</mo><mi>x</mi><mo>+</mo><mn>3</mn></math>，</span>極限是 4。</p>"
 },
 "li-29": {
  "kind": "multi",
  "q": "<p>關於 <span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mo>[</mo><mi>x</mi><mo>]</mo></math>，</span>下列哪些正確？</p>",
  "op": [
   "在 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>2</mn></math> 的左極限是 1",
   "在 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>2</mn></math> 的右極限是 2",
   "在 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>2</mn></math> 連續",
   "在 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>2.5</mn></math> 連續",
   "<math displaystyle=\"true\"><mi>x</mi></math> 靠近 2 時極限存在"
  ],
  "a": "ABD",
  "sol": "<p>左右極限不同，所以極限不存在，也不連續。<math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>2.5</mn></math> 附近的值都是 2。</p>"
 },
 "li-30": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>x</mi><mo>≤</mo><mn>1</mn></math> 時 <span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>3</mn><mi>x</mi><mo>+</mo><mi>a</mi></math>，</span><math displaystyle=\"true\"><mi>x</mi><mo>></mo><mn>1</mn></math> 時 <span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>a</mi><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>5</mn><mo>−</mo><mi>a</mi></math>。</span><math displaystyle=\"true\"><mi>f</mi></math> 在 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>1</mn></math> 連續，<math displaystyle=\"true\"><mi>a</mi></math> 是多少？</p>",
  "op": [
   "1",
   "2",
   "3",
   "5"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><mn>3</mn><mo>+</mo><mi>a</mi><mo>=</mo><mi>a</mi><mo>+</mo><mn>5</mn><mo>−</mo><mi>a</mi></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>5</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>=</mo><mn>2</mn></math>。</span></p>"
 },
 "li-31": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mn>3</mn><mi>x</mi><mo>−</mo><mn>5</mn><mo>=</mo><mn>0</mn></math> 的實根，在哪兩個整數之間？</p>",
  "op": [
   "1 和 2",
   "3 和 4",
   "2 和 3",
   "0 和 1"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>13</mn></math>，</span>一正一負。</p>"
 },
 "li-32": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>f</mi></math> 在 <math displaystyle=\"true\"><mo>[</mo><mn>1</mn><mo>,</mo><mn>4</mn><mo>]</mo></math> 連續，<span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>3</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>4</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math>，</span><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></math> 在 1 和 4 之間至少有幾個實根？</p>",
  "op": [
   "2",
   "1",
   "3",
   "0"
  ],
  "a": "A",
  "sol": "<p>1 和 2 之間正負改變，2 和 4 之間也改變，至少 2 個。</p>"
 },
 "li-33": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><munder><mi mathvariant=\"normal\">lim</mi><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><msup><mrow><mspace width=\".17em\"></mspace><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mspace width=\".17em\"></mspace><mi mathvariant=\"normal\">cos</mi><mspace width=\".17em\"></mspace><mfrac><mrow><mn>1</mn></mrow><mrow><mi>x</mi></mrow></mfrac></math> 是多少？</p>",
  "op": [
   "1",
   "不存在",
   "−1",
   "0"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>≤</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mspace width=\".17em\"></mspace><mi mathvariant=\"normal\">cos</mi><mspace width=\".17em\"></mspace><mfrac><mrow><mn>1</mn></mrow><mrow><mi>x</mi></mrow></mfrac><mo>≤</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math>，</span>兩邊的極限都是 0。</p>"
 }
};
