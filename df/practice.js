const PRACTICE={
 "df-01": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>4</mn><mi>x</mi></math>，</span><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "7",
   "21",
   "10",
   "6"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>4</mn><mi>x</mi><mo>−</mo><mn>21</mn></mrow><mrow><mi>x</mi><mo>−</mo><mn>3</mn></mrow></mfrac><mo>=</mo><mi>x</mi><mo>+</mo><mn>7</mn></math>，</span><math displaystyle=\"true\"><mi>x</mi></math> 靠近 3，極限是 10。</p>"
 },
 "df-02": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>6</mn></math>，</span><math displaystyle=\"true\"><munder><mi mathvariant=\"normal\">lim</mi><mrow><mi>h</mi><mo>→</mo><mn>0</mn></mrow></munder><mspace width=\".17em\"></mspace><mfrac><mrow><mi>f</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo>+</mo><mi>h</mi><mo stretchy=\"false\">)</mo><mo>−</mo><mi>f</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo>−</mo><mi>h</mi><mo stretchy=\"false\">)</mo></mrow><mrow><mi>h</mi></mrow></mfrac></math> 是多少？</p>",
  "op": [
   "12",
   "6",
   "3",
   "0"
  ],
  "a": "A",
  "sol": "<p>分成 <math displaystyle=\"true\"><mfrac><mrow><mi>f</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo>+</mo><mi>h</mi><mo stretchy=\"false\">)</mo><mo>−</mo><mi>f</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo></mrow><mrow><mi>h</mi></mrow></mfrac></math> 和 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mi>f</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>−</mo><mi>f</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo>−</mo><mi>h</mi><mo stretchy=\"false\">)</mo></mrow><mrow><mi>h</mi></mrow></mfrac></math>，</span>極限都是 6，相加是 12。</p>"
 },
 "df-03": {
  "kind": "multi",
  "q": "<p>哪些函數在 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>0</mn></math> 可微分？</p>",
  "op": [
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">|</mo><mrow><mi>x</mi></mrow><mo stretchy=\"true\" fence=\"true\">|</mo></mrow></math>",
   "<math displaystyle=\"true\"><mi>x</mi><mrow><mo stretchy=\"true\" fence=\"true\">|</mo><mrow><mi>x</mi></mrow><mo stretchy=\"true\" fence=\"true\">|</mo></mrow></math>",
   "<math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math>",
   "<math displaystyle=\"true\"><mo>[</mo><mi>x</mi><mo>]</mo></math>",
   "<math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">|</mo><mrow><mi>x</mi><mo>−</mo><mn>1</mn></mrow><mo stretchy=\"true\" fence=\"true\">|</mo></mrow></math>"
  ],
  "a": "BCE",
  "sol": "<p>A 有尖點，D 是高斯函數，在 0 斷開。</p><p>B 在 0 的左右斜率都靠近 0。E 的尖點在 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>1</mn></math>，</span>不在 0。</p>"
 },
 "df-04": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>5</mn></mrow></msup><mo>−</mo><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>4</mn></math>，</span><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "−1",
   "11",
   "5",
   "−11"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>5</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>4</mn></mrow></msup><mo>−</mo><mn>6</mn><mi>x</mi></math>，</span><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>5</mn><mo>+</mo><mn>6</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>11</mn></math>。</span></p>"
 },
 "df-05": {
  "kind": "single",
  "q": "<p>多項式 <math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo></math> 的導函數是 <span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>2</mn><mi>x</mi></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></math>，</span><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "12",
   "16",
   "8",
   "10"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mi>c</mi></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>c</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></math>，</span><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>8</mn><mo>+</mo><mn>4</mn><mo>−</mo><mn>2</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>10</mn></math>。</span></p>"
 },
 "df-06": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>a</mi><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mi>b</mi><mi>x</mi></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>5</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>7</mn></math>，</span><math displaystyle=\"true\"><mi>a</mi></math> 是多少？</p>",
  "op": [
   "2",
   "3",
   "5",
   "7"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>+</mo><mi>b</mi><mo>=</mo><mn>5</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mi>a</mi><mo>+</mo><mi>b</mi><mo>=</mo><mn>7</mn></math>，</span>相減得 <span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>=</mo><mn>2</mn></math>。</span></p>"
 },
 "df-07": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mo stretchy=\"false\">(</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>，</span><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "6",
   "−1",
   "1",
   "7"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>2</mn><mi>x</mi><mo stretchy=\"false\">(</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mo stretchy=\"false\">(</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>×</mo><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math>，</span><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>4</mn><mo>−</mo><mn>3</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>1</mn></math>。</span></p>"
 },
 "df-08": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow><mrow><mi>x</mi><mo>−</mo><mn>1</mn></mrow></mfrac></math>，</span><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "6",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>15</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>2</mn><mi>x</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow><mrow><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>1</mn><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></math>，</span><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>12</mn><mo>−</mo><mn>9</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>。</span></p>"
 },
 "df-09": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mo stretchy=\"false\">(</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>3</mn><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>4</mn></mrow></msup></math>，</span><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math> 是多少？</p>",
  "op": [
   "4",
   "16",
   "8",
   "32"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>4</mn><mo stretchy=\"false\">(</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>3</mn><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>3</mn></mrow></msup><mo>×</mo><mn>2</mn><mi>x</mi></math>，</span><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>4</mn><mo>×</mo><mn>1</mn><mo>×</mo><mn>4</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>16</mn></math>。</span></p>"
 },
 "df-10": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mi>x</mi></math> 在 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>2</mn></math> 的切線，和 <math displaystyle=\"true\"><mi>y</mi></math> 軸的交點的 <math displaystyle=\"true\"><mi>y</mi></math> 坐標是多少？</p>",
  "op": [
   "6",
   "11",
   "−22",
   "−16"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mi>′</mi><mo>=</mo><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>1</mn></math>，</span>斜率 11，切點 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>6</mn><mo stretchy=\"false\">)</mo></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>11</mn><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mn>6</mn></math>，</span><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>0</mn></math> 時 <span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>16</mn></math>。</span></p>"
 },
 "df-11": {
  "kind": "single",
  "q": "<p>用 <math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup></math> 在 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>2</mn></math> 的一次估計，求 <math displaystyle=\"true\"><msup><mrow><mn>2.01</mn></mrow><mrow><mn>3</mn></mrow></msup></math> 的近似值。</p>",
  "op": [
   "8.12",
   "8.06",
   "8.01",
   "8.3"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>12</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>8</mn><mo>+</mo><mn>12</mn><mo>×</mo><mn>0.01</mn><mo>=</mo><mn>8.12</mn></math>。</span></p>"
 },
 "df-12": {
  "kind": "multi",
  "q": "<p>一個點在直線上運動，位置 <span class=\"nb\"><math displaystyle=\"true\"><mi>s</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mrow><mi>t</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mn>6</mn><msup><mrow><mi>t</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>9</mn><mi>t</mi></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>t</mi><mo>≥</mo><mn>0</mn></math>。</span>哪些正確？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>t</mi><mo>=</mo><mn>1</mn></math> 時速度是 0",
   "<math displaystyle=\"true\"><mi>t</mi><mo>=</mo><mn>2</mn></math> 時正在往負的方向走",
   "<math displaystyle=\"true\"><mi>t</mi><mo>=</mo><mn>2</mn></math> 時加速度是 0",
   "<math displaystyle=\"true\"><mi>t</mi><mo>=</mo><mn>3</mn></math> 時回到起點",
   "<math displaystyle=\"true\"><mi>t</mi><mo>=</mo><mn>0</mn></math> 時速度是 0"
  ],
  "a": "ABCD",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>v</mi><mo>=</mo><mn>3</mn><mo stretchy=\"false\">(</mo><mi>t</mi><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>t</mi><mo>−</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>=</mo><mn>6</mn><mi>t</mi><mo>−</mo><mn>12</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mi>v</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>s</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>v</mi><mo stretchy=\"false\">(</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>9</mn></math>。</span></p>"
 },
 "df-13": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>9</mn><mi>x</mi></math> 在哪一段遞增？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>x</mi><mo>≥</mo><mn>3</mn></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo>≤</mo><mi>x</mi><mo>≤</mo><mn>1</mn></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>≤</mo><mi>x</mi><mo>≤</mo><mn>3</mn></math>",
   "<math displaystyle=\"true\"><mi>x</mi><mo>≤</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math>"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>，</span>在 −1 和 3 之間是正的。</p>"
 },
 "df-14": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mn>12</mn><mi>x</mi><mo>+</mo><mn>5</mn></math> 在 <math displaystyle=\"true\"><mo>[</mo><mn>0</mn><mo>,</mo><mn>3</mn><mo>]</mo></math> 的最小值是多少？</p>",
  "op": [
   "−11",
   "−4",
   "5",
   "−16"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>3</mn><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>，</span>範圍裡只有 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>2</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>5</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>11</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>4</mn></math>。</span></p>"
 },
 "df-15": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><mi>a</mi><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mi>b</mi><mi>x</mi></math> 在 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>1</mn></math> 有極大值，在 <math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>5</mn></math> 有極小值，<math displaystyle=\"true\"><mi>a</mi><mo>+</mo><mi>b</mi></math> 是多少？</p>",
  "op": [
   "24",
   "6",
   "−6",
   "15"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>3</mn><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>18</mn><mi>x</mi><mo>+</mo><mn>15</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mi>a</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>18</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>9</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>b</mi><mo>=</mo><mn>15</mn></math>，</span>相加是 6。</p>"
 },
 "df-16": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>4</mn></math> 的反曲點是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>4</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>6</mn><mi>x</mi><mo>+</mo><mn>6</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math>，</span><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>+</mo><mn>3</mn><mo>−</mo><mn>4</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></math>。</span></p>"
 },
 "df-17": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>4</mn></mrow></msup><mo>−</mo><mn>6</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></math> 在哪一段凹向下？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>x</mi><mo>≥</mo><mn>1</mn></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>≤</mo><mi>x</mi><mo>≤</mo><mn>1</mn></math>",
   "<math displaystyle=\"true\"><mi>x</mi><mo>≤</mo><mn>0</mn></math>",
   "全部"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>12</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>12</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>12</mn><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>，</span>在 −1 和 1 之間是負的。</p>"
 },
 "df-18": {
  "kind": "multi",
  "q": "<p>哪些敘述一定正確？（<math displaystyle=\"true\"><mi>f</mi></math> 是多項式函數）</p>",
  "op": [
   "<span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>c</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></math>，</span>則 <math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>c</mi><mo stretchy=\"false\">)</mo></math> 是極值",
   "<span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>c</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>c</mi><mo stretchy=\"false\">)</mo><mo>></mo><mn>0</mn></math>，</span>則 <math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>c</mi><mo stretchy=\"false\">)</mo></math> 是極小值",
   "<span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>c</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></math>，</span>則 <math displaystyle=\"true\"><mi>c</mi></math> 是反曲點的位置",
   "<math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mi>c</mi><mo stretchy=\"false\">)</mo></math> 是極值，則 <math displaystyle=\"true\"><mi>f</mi><mi>′</mi><mo stretchy=\"false\">(</mo><mi>c</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></math>"
  ],
  "a": "BD",
  "sol": "<p>A 的反例是 <span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup></math>，</span>C 的反例是 <span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>4</mn></mrow></msup></math>。</span></p><p>多項式每一點都可微分，所以 D 正確。</p>"
 },
 "df-19": {
  "kind": "multi",
  "q": "<p>哪些三次函數沒有極值？</p>",
  "op": [
   "<math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><mn>2</mn><mi>x</mi></math>",
   "<math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>3</mn><mi>x</mi></math>",
   "<math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mi>x</mi></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mi>x</mi><mo>+</mo><mn>1</mn></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><mn>6</mn><mi>x</mi></math>"
  ],
  "a": "ABD",
  "sol": "<p>看導函數有沒有兩個相異實根。</p><p>A 是 <span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>2</mn></math>，</span>B 是 <span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>1</mn><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup></math>，</span>D 是 <span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>1</mn></math>，</span>都沒有變號。</p>"
 },
 "df-20": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mn>12</mn><mi>x</mi><mo>=</mo><mi>k</mi></math> 有三個相異實根，<math displaystyle=\"true\"><mi>k</mi></math> 的範圍是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>12</mn><mo><</mo><mi>k</mi><mo><</mo><mn>12</mn></math>",
   "<math displaystyle=\"true\"><mn>0</mn><mo><</mo><mi>k</mi><mo><</mo><mn>16</mn></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>16</mn><mo><</mo><mi>k</mi><mo><</mo><mn>16</mn></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>16</mn><mo>≤</mo><mi>k</mi><mo>≤</mo><mn>16</mn></math>"
  ],
  "a": "C",
  "sol": "<p>極大值 <span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>16</mn></math>，</span>極小值 <span class=\"nb\"><math displaystyle=\"true\"><mi>f</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>16</mn></math>，</span><math displaystyle=\"true\"><mi>k</mi></math> 要在兩個中間。</p>"
 },
 "df-21": {
  "kind": "single",
  "q": "<p>三次函數 <math displaystyle=\"true\"><mi>y</mi><mo>=</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mn>9</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>20</mn><mi>x</mi></math> 的圖形對稱於哪一點？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>6</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>6</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>9</mn><mo>,</mo><mn>180</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "A",
  "sol": "<p>對稱於反曲點。<span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mi>′</mi><mi>′</mi><mo>=</mo><mn>6</mn><mi>x</mi><mo>−</mo><mn>18</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>3</mn></math>，</span><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>27</mn><mo>−</mo><mn>81</mn><mo>+</mo><mn>60</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>6</mn></math>。</span></p>"
 },
 "df-22": {
  "kind": "single",
  "q": "<p>長 24 公分的鐵絲圍成長方形，最大面積是多少平方公分？</p>",
  "op": [
   "24",
   "32",
   "35",
   "36"
  ],
  "a": "D",
  "sol": "<p>設一邊是 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mo>=</mo><mi>x</mi><mo stretchy=\"false\">(</mo><mn>12</mn><mo>−</mo><mi>x</mi><mo stretchy=\"false\">)</mo></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>′</mi><mo>=</mo><mn>12</mn><mo>−</mo><mn>2</mn><mi>x</mi></math>，</span><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>6</mn></math> 時最大，是 36。</p>"
 },
 "df-23": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mn>8</mn><mo>×</mo><mn>5</mn></math> 公分的紙，四個角各剪掉邊長 <math displaystyle=\"true\"><mi>x</mi></math> 公分的正方形，摺成無蓋盒子。<math displaystyle=\"true\"><mi>x</mi></math> 是多少時體積最大？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>10</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>",
   "1",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>5</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>",
   "2"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><mi>V</mi><mo>=</mo><mi>x</mi><mo stretchy=\"false\">(</mo><mn>8</mn><mo>−</mo><mn>2</mn><mi>x</mi><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mn>5</mn><mo>−</mo><mn>2</mn><mi>x</mi><mo stretchy=\"false\">)</mo></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>4</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mn>26</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>40</mn><mi>x</mi></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>V</mi><mi>′</mi><mo>=</mo><mn>4</mn><mo stretchy=\"false\">(</mo><mn>3</mn><mi>x</mi><mo>−</mo><mn>10</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mn>0</mn><mo><</mo><mi>x</mi><mo><</mo><mn>2.5</mn></math>，</span>所以 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>1</mn></math>，</span>體積是 18。</p>"
 },
 "df-24": {
  "kind": "single",
  "q": "<p>兩個正數 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi></math>、</span><math displaystyle=\"true\"><mi>y</mi></math> 的和是 9，<math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mi>y</mi></math> 的最大值是多少？</p>",
  "op": [
   "81",
   "96",
   "108",
   "100"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo stretchy=\"false\">(</mo><mn>9</mn><mo>−</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>9</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup></math>，</span>微分是 <span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mi>x</mi><mo stretchy=\"false\">(</mo><mn>6</mn><mo>−</mo><mi>x</mi><mo stretchy=\"false\">)</mo></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>6</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>36</mn><mo>×</mo><mn>3</mn><mo>=</mo><mn>108</mn></math>。</span></p>"
 }
};
