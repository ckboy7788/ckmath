const PRACTICE={
 "ig-01": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math>，</span>把 <math displaystyle=\"true\"><mo>[</mo><mn>0</mn><mo>,</mo><mn>4</mn><mo>]</mo></math> 分成 4 等份，上和是多少？</p>",
  "op": [
   "14",
   "30",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>64</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>",
   "22"
  ],
  "a": "B",
  "sol": "<p>寬是 1，用右邊的高度，<span class=\"nb\"><math displaystyle=\"true\"><mn>1</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>9</mn><mo>+</mo><mn>16</mn><mo>=</mo><mn>30</mn></math>。</span></p>"
 },
 "ig-02": {
  "kind": "multi",
  "q": "<p><math displaystyle=\"true\"><mi>f</mi></math> 在 <math displaystyle=\"true\"><mo>[</mo><mn>0</mn><mo>,</mo><mn>2</mn><mo>]</mo></math> 遞減，分成 <math displaystyle=\"true\"><mi>n</mi></math> 等份。哪些正確？</p>",
  "op": [
   "下和用每份右邊的高度",
   "上和用每份右邊的高度",
   "面積大於或等於下和",
   "上和減下和是 <math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mi>n</mi></mrow></mfrac><mo stretchy=\"false\">(</mo><mi>f</mi><mo stretchy=\"false\">(</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>−</mo><mi>f</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mi>n</mi></math> 越大，上和減下和越大"
  ],
  "a": "ACD",
  "sol": "<p>遞減時右邊比較矮，所以下和用右邊。</p><p>相減後只剩第一條的高度和最後一條的高度，<math displaystyle=\"true\"><mi>n</mi></math> 越大差越小。</p>"
 },
 "ig-03": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><munder><mi mathvariant=\"normal\">lim</mi><mrow><mi>n</mi><mo>→</mo><mi>∞</mi></mrow></munder><mspace width=\".17em\"></mspace><mfrac><mrow><mn>1</mn></mrow><mrow><msup><mrow><mi>n</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mfrac><mo stretchy=\"false\">(</mo><msup><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>2</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msup><mrow><mi>n</mi></mrow><mrow><mn>2</mn></mrow></msup><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "1",
   "0",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>"
  ],
  "a": "D",
  "sol": "<p><math displaystyle=\"true\"><mfrac><mrow><mi>n</mi><mo stretchy=\"false\">(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mi>n</mi><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo></mrow><mrow><mn>6</mn><msup><mrow><mi>n</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mfrac></math> 的極限是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>6</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>，</span>也就是 <math displaystyle=\"true\"><mi>y</mi><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math> 在 0 到 1 下方的面積。</p>"
 },
 "ig-04": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>0</mn></mrow><mrow><mn>4</mn></mrow></msubsup><mo stretchy=\"false\">(</mo><mn>3</mn><mo>−</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi></math> 是多少？</p>",
  "op": [
   "4",
   "5",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>9</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "−4"
  ],
  "a": "A",
  "sol": "<p>上方的三角形面積 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>9</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>，</span>下方是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>，</span>相減是 4。</p>"
 },
 "ig-05": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></msubsup><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi><mo>=</mo><mn>6</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></msubsup><mi>g</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></math>，</span><math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>4</mn></mrow><mrow><mn>1</mn></mrow></msubsup><mo stretchy=\"false\">(</mo><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>−</mo><mn>3</mn><mi>g</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">)</mo><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi></math> 是多少？</p>",
  "op": [
   "12",
   "0",
   "−12",
   "−8"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>6</mn><mo>−</mo><mn>3</mn><mo>×</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>12</mn></math>，</span>上下限對調要變號，是 −12。</p>"
 },
 "ig-06": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></mrow><mrow><mn>2</mn></mrow></msubsup><mo stretchy=\"false\">(</mo><msqrt><mrow><mn>4</mn><mo>−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt><mo>+</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo stretchy=\"false\">)</mo><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi></math> 是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mn>4</mn><mi>π</mi></math>",
   "<math displaystyle=\"true\"><mn>2</mn><mi>π</mi></math>",
   "<math displaystyle=\"true\"><mn>2</mn><mi>π</mi><mo>+</mo><mn>8</mn></math>",
   "0"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup></math> 是奇函數，積分是 0。剩下半徑 2 的半圓，面積 <span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mi>π</mi></math>。</span></p>"
 },
 "ig-07": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo><mo stretchy=\"false\">(</mo><mn>8</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mn>6</mn><mi>x</mi><mo>+</mo><mn>5</mn><mo stretchy=\"false\">)</mo><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi></math> 是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mn>24</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>6</mn><mo>+</mo><mi>C</mi></math>",
   "<math displaystyle=\"true\"><mn>8</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>4</mn></mrow></msup><mo>−</mo><mn>6</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>5</mn><mi>x</mi><mo>+</mo><mi>C</mi></math>",
   "<math displaystyle=\"true\"><mn>2</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>4</mn></mrow></msup><mo>−</mo><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mi>C</mi></math>",
   "<math displaystyle=\"true\"><mn>2</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>4</mn></mrow></msup><mo>−</mo><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>5</mn><mi>x</mi><mo>+</mo><mi>C</mi></math>"
  ],
  "a": "D",
  "sol": "<p>次方加 1，再除以新的次方。微分回去可以檢查。</p>"
 },
 "ig-08": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>4</mn><mi>x</mi><mo>−</mo><mn>3</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>2</mn></math>，</span><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "12",
   "9",
   "8",
   "10"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>2</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>3</mn><mi>x</mi><mo>+</mo><mi>C</mi></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mo>−</mo><mn>3</mn><mo>+</mo><mi>C</mi><mo>=</mo><mn>2</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>C</mi><mo>=</mo><mn>3</mn></math>，</span><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>18</mn><mo>−</mo><mn>9</mn><mo>+</mo><mn>3</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>12</mn></math>。</span></p>"
 },
 "ig-09": {
  "kind": "multi",
  "q": "<p>哪些是 <math displaystyle=\"true\"><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math> 的反導函數？</p>",
  "op": [
   "<math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup></math>",
   "<math displaystyle=\"true\"><mn>6</mn><mi>x</mi></math>",
   "<math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mn>100</mn></math>",
   "<math displaystyle=\"true\"><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup></math>",
   "<math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><mi>x</mi></math>"
  ],
  "a": "AC",
  "sol": "<p>微分後要剛好是 <span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math>，</span>所以是 <math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup></math> 加上任意常數。</p>"
 },
 "ig-10": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>0</mn></mrow><mrow><mn>2</mn></mrow></msubsup><mo stretchy=\"false\">(</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>4</mn><mo stretchy=\"false\">)</mo><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi></math> 是多少？</p>",
  "op": [
   "0",
   "2",
   "4",
   "8"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><msubsup><mrow><mo stretchy=\"true\" fence=\"true\">[</mo><mrow><mfrac><mrow><msup><mrow><mi>x</mi></mrow><mrow><mn>4</mn></mrow></msup></mrow><mrow><mn>4</mn></mrow></mfrac><mo>−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><mn>4</mn><mi>x</mi></mrow><mo stretchy=\"true\" fence=\"true\">]</mo></mrow><mrow><mn>0</mn></mrow><mrow><mn>2</mn></mrow></msubsup><mo>=</mo><mn>4</mn><mo>−</mo><mn>8</mn><mo>+</mo><mn>8</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>4</mn></math>。</span></p>"
 },
 "ig-11": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>F</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>0</mn></mrow><mrow><mi>x</mi></mrow></msubsup><mo stretchy=\"false\">(</mo><msup><mrow><mi>t</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>4</mn><mi>t</mi><mo stretchy=\"false\">)</mo><mspace width=\".45em\"></mspace><mi>d</mi><mi>t</mi></math>，</span><math displaystyle=\"true\"><mi>x</mi><mo>></mo><mn>0</mn></math> 時，<math displaystyle=\"true\"><mi>F</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo></math> 在哪裡有最小值？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>2</mn></math>",
   "<math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>4</mn></math>",
   "<math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>6</mn></math>",
   "沒有最小值"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><mi>F</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>4</mn><mi>x</mi></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mi>x</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>4</mn><mo stretchy=\"false\">)</mo></math>，</span><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>4</mn></math> 時由負變正。</p>"
 },
 "ig-12": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>0</mn></mrow><mrow><mn>3</mn></mrow></msubsup><mrow><mo stretchy=\"true\" fence=\"true\">|</mo><mrow><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>1</mn></mrow><mo stretchy=\"true\" fence=\"true\">|</mo></mrow><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi></math> 是多少？</p>",
  "op": [
   "6",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>20</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>16</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>22</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>"
  ],
  "a": "D",
  "sol": "<p>在 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>1</mn></math> 切開。</p><p>0 到 1 是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>，</span>1 到 3 是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>26</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>−</mo><mn>2</mn><mo>=</mo><mfrac><mrow><mn>20</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>，</span>相加是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>22</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>。</span></p>"
 },
 "ig-13": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>9</mn><mo>−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math> 和 <math displaystyle=\"true\"><mi>x</mi></math> 軸圍成的面積是多少？</p>",
  "op": [
   "36",
   "18",
   "27",
   "9"
  ],
  "a": "A",
  "sol": "<p>交點是 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">±</mo><mn>3</mn></math>，</span><math displaystyle=\"true\"><mn>2</mn><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>0</mn></mrow><mrow><mn>3</mn></mrow></msubsup><mo stretchy=\"false\">(</mo><mn>9</mn><mo>−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo stretchy=\"false\">)</mo><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi><mo>=</mo><mn>2</mn><mo stretchy=\"false\">(</mo><mn>27</mn><mo>−</mo><mn>9</mn><mo stretchy=\"false\">)</mo></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>36</mn></math>。</span></p>"
 },
 "ig-14": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math> 和 <math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>2</mn><mi>x</mi></math> 圍成的面積是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>8</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>",
   "4",
   "2",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>"
  ],
  "a": "D",
  "sol": "<p>交點是 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>0</mn></math>、</span>2，<math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>0</mn></mrow><mrow><mn>2</mn></mrow></msubsup><mo stretchy=\"false\">(</mo><mn>2</mn><mi>x</mi><mo>−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo stretchy=\"false\">)</mo><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi><mo>=</mo><mn>4</mn><mo>−</mo><mfrac><mrow><mn>8</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>4</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>。</span></p>"
 },
 "ig-15": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mi>x</mi></math> 和 <math displaystyle=\"true\"><mi>x</mi></math> 軸圍成的總面積是多少？</p>",
  "op": [
   "0",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "1"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math>、</span>0、1 是交點，左右兩塊一樣大。</p><p><math displaystyle=\"true\"><mn>2</mn><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>0</mn></mrow><mrow><mn>1</mn></mrow></msubsup><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo stretchy=\"false\">)</mo><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi><mo>=</mo><mn>2</mn><mo>×</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>。</span></p>"
 },
 "ig-16": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup></math> 在 <math displaystyle=\"true\"><mo>[</mo><mn>0</mn><mo>,</mo><mn>2</mn><mo>]</mo></math> 的平均值是多少？</p>",
  "op": [
   "4",
   "2",
   "8",
   "1"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>0</mn></mrow><mrow><mn>2</mn></mrow></msubsup><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi><mo>=</mo><mn>4</mn></math>，</span>除以長度 2，是 2。</p>"
 },
 "ig-17": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>6</mn><mi>x</mi><mo>−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math> 在 <math displaystyle=\"true\"><mo>[</mo><mn>0</mn><mo>,</mo><mi>k</mi><mo>]</mo></math> 的平均值是 0，<span class=\"nb\"><math displaystyle=\"true\"><mi>k</mi><mo>></mo><mn>0</mn></math>，</span><math displaystyle=\"true\"><mi>k</mi></math> 是多少？</p>",
  "op": [
   "6",
   "3",
   "9",
   "12"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><msup><mrow><mi>k</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mfrac><mrow><msup><mrow><mi>k</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow><mrow><mn>3</mn></mrow></mfrac><mo>=</mo><mn>0</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>k</mi><mo>=</mo><mn>9</mn></math>。</span></p>"
 },
 "ig-18": {
  "kind": "multi",
  "q": "<p>圓環的內半徑是 2，外半徑是 5，面積可以寫成哪些式子？</p>",
  "op": [
   "<math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>2</mn></mrow><mrow><mn>5</mn></mrow></msubsup><mn>2</mn><mi>π</mi><mi>r</mi><mspace width=\".45em\"></mspace><mi>d</mi><mi>r</mi></math>",
   "<math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>0</mn></mrow><mrow><mn>3</mn></mrow></msubsup><mn>2</mn><mi>π</mi><mi>r</mi><mspace width=\".45em\"></mspace><mi>d</mi><mi>r</mi></math>",
   "<math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>2</mn></mrow><mrow><mn>5</mn></mrow></msubsup><mi>π</mi><msup><mrow><mi>r</mi></mrow><mrow><mn>2</mn></mrow></msup><mspace width=\".45em\"></mspace><mi>d</mi><mi>r</mi></math>",
   "<math displaystyle=\"true\"><mn>25</mn><mi>π</mi><mo>−</mo><mn>4</mn><mi>π</mi></math>"
  ],
  "a": "AD",
  "sol": "<p>A 是 <span class=\"nb\"><math displaystyle=\"true\"><mn>25</mn><mi>π</mi><mo>−</mo><mn>4</mn><mi>π</mi><mo>=</mo><mn>21</mn><mi>π</mi></math>。</span></p><p>B 是 <span class=\"nb\"><math displaystyle=\"true\"><mn>9</mn><mi>π</mi></math>，</span>C 是 <span class=\"nb\"><math displaystyle=\"true\"><mn>39</mn><mi>π</mi></math>，</span>都不對。</p>"
 },
 "ig-19": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>2</mn><mi>x</mi></math>、</span><math displaystyle=\"true\"><mi>x</mi></math> 軸和 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>3</mn></math> 圍成的區域，繞 <math displaystyle=\"true\"><mi>x</mi></math> 軸旋轉一圈，體積是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mn>18</mn><mi>π</mi></math>",
   "<math displaystyle=\"true\"><mn>36</mn><mi>π</mi></math>",
   "<math displaystyle=\"true\"><mn>12</mn><mi>π</mi></math>",
   "<math displaystyle=\"true\"><mn>9</mn><mi>π</mi></math>"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>π</mi><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>0</mn></mrow><mrow><mn>3</mn></mrow></msubsup><mn>4</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi><mo>=</mo><mn>36</mn><mi>π</mi></math>。</span>這是半徑 6、高 3 的圓錐，<span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>×</mo><mn>36</mn><mi>π</mi><mo>×</mo><mn>3</mn><mo>=</mo><mn>36</mn><mi>π</mi></math>。</span></p>"
 },
 "ig-20": {
  "kind": "single",
  "q": "<p>立體的切面都是正方形，位置 <math displaystyle=\"true\"><mi>x</mi></math> 的邊長是 <span class=\"nb\"><math displaystyle=\"true\"><mn>4</mn><mo>−</mo><mi>x</mi></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>0</mn><mo>≤</mo><mi>x</mi><mo>≤</mo><mn>4</mn></math>，</span>體積是多少？</p>",
  "op": [
   "8",
   "16",
   "32",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>64</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>0</mn></mrow><mrow><mn>4</mn></mrow></msubsup><mo stretchy=\"false\">(</mo><mn>4</mn><mo>−</mo><mi>x</mi><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi><mo>=</mo><mfrac><mrow><mn>64</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>。</span></p>"
 },
 "ig-21": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>2</mn><mi>x</mi></math> 和 <math displaystyle=\"true\"><mi>y</mi><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math> 圍成的區域，繞 <math displaystyle=\"true\"><mi>x</mi></math> 軸旋轉一圈，體積是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>64</mn><mi>π</mi></mrow><mrow><mn>15</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>16</mn><mi>π</mi></mrow><mrow><mn>15</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>4</mn><mi>π</mi></mrow><mrow><mn>3</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>32</mn><mi>π</mi></mrow><mrow><mn>5</mn></mrow></mfrac></math>"
  ],
  "a": "A",
  "sol": "<p><math displaystyle=\"true\"><mi>π</mi><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>0</mn></mrow><mrow><mn>2</mn></mrow></msubsup><mo stretchy=\"false\">(</mo><mn>4</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>4</mn></mrow></msup><mo stretchy=\"false\">)</mo><mspace width=\".45em\"></mspace><mi>d</mi><mi>x</mi><mo>=</mo><mi>π</mi><mo stretchy=\"false\">(</mo><mfrac><mrow><mn>32</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>−</mo><mfrac><mrow><mn>32</mn></mrow><mrow><mn>5</mn></mrow></mfrac><mo stretchy=\"false\">)</mo></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>64</mn><mi>π</mi></mrow><mrow><mn>15</mn></mrow></mfrac></math>。</span></p><p><math displaystyle=\"true\"><mfrac><mrow><mn>16</mn><mi>π</mi></mrow><mrow><mn>15</mn></mrow></mfrac></math> 是先相減再平方的錯誤結果。</p>"
 },
 "ig-22": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>v</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>4</mn><mo>−</mo><mn>2</mn><mi>t</mi></math>（公尺／秒），0 到 5 秒的路程是多少公尺？</p>",
  "op": [
   "5",
   "9",
   "13",
   "4"
  ],
  "a": "C",
  "sol": "<p>2 秒時轉向。前 2 秒走 4 公尺，後 3 秒往回走 9 公尺，共 13 公尺。</p>"
 },
 "ig-23": {
  "kind": "single",
  "q": "<p>從靜止開始，加速度 <math displaystyle=\"true\"><mi>a</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>6</mn><mi>t</mi></math>（公尺／秒²），前 2 秒的位移是多少公尺？</p>",
  "op": [
   "12",
   "8",
   "24",
   "16"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>v</mi><mo>=</mo><mn>3</mn><msup><mrow><mi>t</mi></mrow><mrow><mn>2</mn></mrow></msup></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>0</mn></mrow><mrow><mn>2</mn></mrow></msubsup><mn>3</mn><msup><mrow><mi>t</mi></mrow><mrow><mn>2</mn></mrow></msup><mspace width=\".45em\"></mspace><mi>d</mi><mi>t</mi><mo>=</mo><mn>8</mn></math>。</span></p>"
 },
 "ig-24": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>t</mi></math> 分鐘時，水以每分鐘 <math displaystyle=\"true\"><mn>10</mn><mo>−</mo><mn>2</mn><mi>t</mi></math> 公升流進水桶，<span class=\"nb\"><math displaystyle=\"true\"><mn>0</mn><mo>≤</mo><mi>t</mi><mo>≤</mo><mn>5</mn></math>。</span>原來有 4 公升，5 分鐘後有多少公升？</p>",
  "op": [
   "25",
   "50",
   "54",
   "29"
  ],
  "a": "D",
  "sol": "<p>流進 <math displaystyle=\"true\"><msubsup><mrow><mo largeop=\"false\" stretchy=\"false\" lspace=\"0\" rspace=\"0\" style=\"font-size:1.55em\">∫</mo></mrow><mrow><mn>0</mn></mrow><mrow><mn>5</mn></mrow></msubsup><mo stretchy=\"false\">(</mo><mn>10</mn><mo>−</mo><mn>2</mn><mi>t</mi><mo stretchy=\"false\">)</mo><mspace width=\".45em\"></mspace><mi>d</mi><mi>t</mi><mo>=</mo><mn>50</mn><mo>−</mo><mn>25</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>25</mn></math>，</span>加上 4 是 29。</p>"
 }
};
