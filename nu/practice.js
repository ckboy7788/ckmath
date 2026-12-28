const PRACTICE={
 "nu-01": {
  "kind": "multi",
  "q": "<p>下列哪些分數可以化成<strong>有限小數</strong>？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>7</mn></mrow><mrow><mn>40</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>5</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>21</mn></mrow><mrow><mn>35</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>9</mn></mrow><mrow><mn>75</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>33</mn></mrow></mfrac></math>"
  ],
  "a": "ACD",
  "sol": "<p>先約到最簡，再看分母是不是只有 2 和 5 的因數。</p><p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>21</mn></mrow><mrow><mn>35</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>9</mn></mrow><mrow><mn>75</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>25</mn></mrow></mfrac></math>，</span>都可以。</p><p>12 有因數 3，33 有因數 3 和 11，是循環小數。</p>"
 },
 "nu-02": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mn>0.4</mn><mover accent=\"true\"><mrow><mn>7</mn></mrow><mo stretchy=\"true\">‾</mo></mover></math> 化成最簡分數是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>47</mn></mrow><mrow><mn>99</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>43</mn></mrow><mrow><mn>90</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>47</mn></mrow><mrow><mn>90</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>43</mn></mrow><mrow><mn>99</mn></mrow></mfrac></math>"
  ],
  "a": "B",
  "sol": "<p>設 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>0.4</mn><mover accent=\"true\"><mrow><mn>7</mn></mrow><mo stretchy=\"true\">‾</mo></mover></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>10</mn><mi>x</mi><mo>=</mo><mn>4.</mn><mover accent=\"true\"><mrow><mn>7</mn></mrow><mo stretchy=\"true\">‾</mo></mover></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>100</mn><mi>x</mi><mo>=</mo><mn>47.</mn><mover accent=\"true\"><mrow><mn>7</mn></mrow><mo stretchy=\"true\">‾</mo></mover></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mn>90</mn><mi>x</mi><mo>=</mo><mn>43</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mfrac><mrow><mn>43</mn></mrow><mrow><mn>90</mn></mrow></mfrac></math>。</span></p>"
 },
 "nu-03": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi></math>、</span><math displaystyle=\"true\"><mi>y</mi></math> 是有理數，<span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo>+</mo><msqrt><mrow><mn>5</mn></mrow></msqrt><mo stretchy=\"false\">)</mo><mo>+</mo><mi>y</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><msqrt><mrow><mn>5</mn></mrow></msqrt><mo stretchy=\"false\">)</mo><mo>=</mo><mn>4</mn><mo>+</mo><mn>5</mn><msqrt><mrow><mn>5</mn></mrow></msqrt></math>，</span><math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mi>y</mi></math> 是多少？</p>",
  "op": [
   "1",
   "3",
   "5",
   "−1"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mi>x</mi><mo>+</mo><mi>y</mi><mo>=</mo><mn>4</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>−</mo><mi>y</mi><mo>=</mo><mn>5</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>3</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></math>，</span>相加是 1。</p>"
 },
 "nu-04": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>=</mo><msqrt><mrow><mn>6</mn></mrow></msqrt><mo>+</mo><msqrt><mrow><mn>11</mn></mrow></msqrt></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>b</mi><mo>=</mo><msqrt><mrow><mn>3</mn></mrow></msqrt><mo>+</mo><msqrt><mrow><mn>14</mn></mrow></msqrt></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>c</mi><mo>=</mo><msqrt><mrow><mn>8</mn></mrow></msqrt><mo>+</mo><mn>3</mn></math>，</span>由大到小的順序是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>a</mi><mo>></mo><mi>b</mi><mo>></mo><mi>c</mi></math>",
   "<math displaystyle=\"true\"><mi>c</mi><mo>></mo><mi>a</mi><mo>></mo><mi>b</mi></math>",
   "<math displaystyle=\"true\"><mi>b</mi><mo>></mo><mi>a</mi><mo>></mo><mi>c</mi></math>",
   "<math displaystyle=\"true\"><mi>c</mi><mo>></mo><mi>b</mi><mo>></mo><mi>a</mi></math>"
  ],
  "a": "B",
  "sol": "<p>三個平方以後都是 <span class=\"nb\"><math displaystyle=\"true\"><mn>17</mn><mo>+</mo><mn>2</mn><msqrt><mrow><mi>k</mi></mrow></msqrt></math>，</span><math displaystyle=\"true\"><mi>k</mi></math> 分別是 66、42、72。</p><p>所以 <span class=\"nb\"><math displaystyle=\"true\"><mi>c</mi><mo>></mo><mi>a</mi><mo>></mo><mi>b</mi></math>。</span></p>"
 },
 "nu-05": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>7</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mo stretchy=\"false\">(</mo><mn>8</mn><mo stretchy=\"false\">)</mo></math>，</span><math displaystyle=\"true\"><mi>P</mi></math> 在線段 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math> 上，<span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>P</mi><mo>:</mo><mi>P</mi><mi>B</mi><mo>=</mo><mn>1</mn><mo>:</mo><mn>4</mn></math>，</span><math displaystyle=\"true\"><mi>P</mi></math> 的坐標是？</p>",
  "op": [
   "−4",
   "5",
   "−3",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>"
  ],
  "a": "A",
  "sol": "<p><math displaystyle=\"true\"><mfrac><mrow><mn>4</mn><mo>×</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>7</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mn>1</mn><mo>×</mo><mn>8</mn></mrow><mrow><mn>5</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>20</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>4</mn></math>。</span></p>"
 },
 "nu-06": {
  "kind": "multi",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mo stretchy=\"false\">(</mo><mn>10</mn><mo stretchy=\"false\">)</mo></math>，</span><math displaystyle=\"true\"><mi>P</mi></math> 在直線 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math> 上，<span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mi>A</mi><mo>:</mo><mi>P</mi><mi>B</mi><mo>=</mo><mn>3</mn><mo>:</mo><mn>1</mn></math>，</span><math displaystyle=\"true\"><mi>P</mi></math> 的坐標可以是哪些？</p>",
  "op": [
   "8",
   "14",
   "−2",
   "4",
   "12"
  ],
  "a": "AB",
  "sol": "<p>在線段上：<span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn><mo>×</mo><mn>2</mn><mo>+</mo><mn>3</mn><mo>×</mo><mn>10</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>=</mo><mn>8</mn></math>。</span></p><p>在 <math displaystyle=\"true\"><mi>B</mi></math> 的外面：<math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mo>=</mo><mn>8</mn></math> 占 2 份，<span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mi>P</mi><mo>=</mo><mn>4</mn></math>，</span>坐標是 14。</p>"
 },
 "nu-07": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mn>3</mn><mi>x</mi><mo>−</mo><mn>6</mn><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>≤</mo><mn>9</mn></math> 的解是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>≤</mo><mi>x</mi><mo>≤</mo><mn>5</mn></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn><mo>≤</mo><mi>x</mi><mo>≤</mo><mn>1</mn></math>",
   "<math displaystyle=\"true\"><mi>x</mi><mo>≤</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math> 或 <math displaystyle=\"true\"><mi>x</mi><mo>≥</mo><mn>5</mn></math>",
   "<math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo>≤</mo><mi>x</mi><mo>≤</mo><mn>3</mn></math>"
  ],
  "a": "A",
  "sol": "<p>兩邊除以 3：<span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>x</mi><mo>−</mo><mn>2</mn><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>≤</mo><mn>3</mn></math>，</span>到 2 的距離不超過 3。</p><p><span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>≤</mo><mi>x</mi><mo>≤</mo><mn>5</mn></math>。</span></p>"
 },
 "nu-08": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>x</mi><mo>−</mo><mi>a</mi><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>≥</mo><mi>b</mi></math> 的解是 <math displaystyle=\"true\"><mi>x</mi><mo>≤</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></math> 或 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>≥</mo><mn>8</mn></math>，</span><math displaystyle=\"true\"><mi>a</mi><mo>+</mo><mi>b</mi></math> 是多少？</p>",
  "op": [
   "5",
   "6",
   "8",
   "10"
  ],
  "a": "C",
  "sol": "<p>中間 <math displaystyle=\"true\"><mi>a</mi><mo>=</mo><mfrac><mrow><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>+</mo><mn>8</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>3</mn></math>，</span>距離 <math displaystyle=\"true\"><mi>b</mi><mo>=</mo><mn>8</mn><mo>−</mo><mn>3</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>5</mn></math>，</span>相加是 8。</p>"
 },
 "nu-09": {
  "kind": "single",
  "q": "<p>滿足 <math displaystyle=\"true\"><mn>1</mn><mo><</mo><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>x</mi><mo>+</mo><mn>2</mn><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>≤</mo><mn>4</mn></math> 的整數 <math displaystyle=\"true\"><mi>x</mi></math> 有幾個？</p>",
  "op": [
   "5",
   "6",
   "7",
   "8"
  ],
  "a": "B",
  "sol": "<p>到 −2 的距離是 2、3、4，左右各有 3 個。</p><p>−6、−5、−4、0、1、2，共 6 個。</p>"
 },
 "nu-10": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>x</mi><mo>+</mo><mn>3</mn><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>+</mo><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>x</mi><mo>−</mo><mn>4</mn><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo></math> 的最小值是多少？</p>",
  "op": [
   "0",
   "1",
   "7",
   "12"
  ],
  "a": "C",
  "sol": "<p>到 −3 和 4 的距離和，在兩點中間最小，等於兩點的距離 7。</p>"
 },
 "nu-11": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>x</mi><mo>−</mo><mn>1</mn><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>+</mo><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>x</mi><mo>−</mo><mn>5</mn><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>=</mo><mn>10</mn></math> 的所有解相加是多少？</p>",
  "op": [
   "6",
   "8",
   "10",
   "0"
  ],
  "a": "A",
  "sol": "<p>兩點的距離是 4，多出 6，左右各往外走 3：<math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>8</mn></math> 或 −2。</p><p>相加是 6。</p>"
 },
 "nu-12": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi>x</mi><mo>−</mo><mn>3</mn><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>=</mo><mn>2</mn><mi>x</mi><mo>−</mo><mn>9</mn></math> 的解是？</p>",
  "op": [
   "只有 6",
   "只有 4",
   "4 和 6",
   "沒有解"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>−</mo><mn>3</mn><mo>=</mo><mn>2</mn><mi>x</mi><mo>−</mo><mn>9</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>6</mn></math>，</span>右邊是 3，合。</p><p><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>−</mo><mn>3</mn><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mi>x</mi><mo>+</mo><mn>9</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>4</mn></math>，</span>右邊是 −1，不合。</p>"
 },
 "nu-13": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>2</mn><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>3</mn></mrow></msup></math> 展開後，<math displaystyle=\"true\"><mi>x</mi></math> 的係數是多少？</p>",
  "op": [
   "−6",
   "−12",
   "6",
   "12"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mn>6</mn><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>12</mn><mi>x</mi><mo>−</mo><mn>8</mn></math>，</span><math displaystyle=\"true\"><mi>x</mi></math> 的係數是 12。</p>"
 },
 "nu-14": {
  "kind": "multi",
  "q": "<p>下列哪些是 <math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>6</mn></mrow></msup><mo>−</mo><mn>64</mn></math> 的因式？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>x</mi><mo>−</mo><mn>2</mn></math>",
   "<math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mn>2</mn></math>",
   "<math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>2</mn><mi>x</mi><mo>+</mo><mn>4</mn></math>",
   "<math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>2</mn><mi>x</mi><mo>+</mo><mn>4</mn></math>",
   "<math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>4</mn></math>"
  ],
  "a": "ABCD",
  "sol": "<p><math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>6</mn></mrow></msup><mo>−</mo><mn>64</mn><mo>=</mo><mo stretchy=\"false\">(</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><mn>8</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><mn>8</mn><mo stretchy=\"false\">)</mo></math></p><p>前面是 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>2</mn><mi>x</mi><mo>+</mo><mn>4</mn><mo stretchy=\"false\">)</mo></math>，</span>後面是 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>2</mn><mi>x</mi><mo>+</mo><mn>4</mn><mo stretchy=\"false\">)</mo></math>。</span></p><p><math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>4</mn></math> 不是。</p>"
 },
 "nu-15": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>−</mo><mi>b</mi><mo>=</mo><mn>3</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mi>b</mi><mo>=</mo><mn>5</mn></math>，</span><math displaystyle=\"true\"><msup><mrow><mi>a</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><msup><mrow><mi>b</mi></mrow><mrow><mn>3</mn></mrow></msup></math> 是多少？</p>",
  "op": [
   "27",
   "42",
   "72",
   "12"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><msup><mrow><mi>a</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>−</mo><msup><mrow><mi>b</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>=</mo><mo stretchy=\"false\">(</mo><mi>a</mi><mo>−</mo><mi>b</mi><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>3</mn></mrow></msup><mo>+</mo><mn>3</mn><mi>a</mi><mi>b</mi><mo stretchy=\"false\">(</mo><mi>a</mi><mo>−</mo><mi>b</mi><mo stretchy=\"false\">)</mo></math><wbr><math displaystyle=\"true\"><mo>=</mo><mn>27</mn><mo>+</mo><mn>45</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>72</mn></math>。</span></p>"
 },
 "nu-16": {
  "kind": "single",
  "q": "<p>化簡 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>2</mn><mi>x</mi><mo>−</mo><mn>8</mn></mrow><mrow><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>4</mn></mrow></mfrac></math>，</span>結果是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mi>x</mi><mo>+</mo><mn>4</mn></mrow><mrow><mi>x</mi><mo>+</mo><mn>2</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mi>x</mi><mo>−</mo><mn>4</mn></mrow><mrow><mi>x</mi><mo>−</mo><mn>2</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mi>x</mi><mo>+</mo><mn>4</mn></mrow><mrow><mi>x</mi><mo>−</mo><mn>2</mn></mrow></mfrac></math>",
   "2"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mo stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>4</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo></mrow><mrow><mo stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo></mrow></mfrac><mo>=</mo><mfrac><mrow><mi>x</mi><mo>+</mo><mn>4</mn></mrow><mrow><mi>x</mi><mo>+</mo><mn>2</mn></mrow></mfrac></math>。</span></p>"
 },
 "nu-17": {
  "kind": "single",
  "q": "<p>化簡 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mi>x</mi><mo>+</mo><mn>2</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>12</mn></mrow><mrow><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>4</mn></mrow></mfrac></math>，</span>結果是？</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mi>x</mi><mo>−</mo><mn>2</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mi>x</mi><mo>+</mo><mn>2</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>15</mn></mrow><mrow><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>4</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn><mi>x</mi><mo>+</mo><mn>12</mn></mrow><mrow><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>4</mn></mrow></mfrac></math>"
  ],
  "a": "A",
  "sol": "<p>通分：<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mn>12</mn></mrow><mrow><mo stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>3</mn><mi>x</mi><mo>+</mo><mn>6</mn></mrow><mrow><mo stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mi>x</mi><mo>−</mo><mn>2</mn></mrow></mfrac></math>。</span></p>"
 },
 "nu-18": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mi>x</mi></mrow></mfrac><mo>=</mo><mn>2</mn></math>，</span><math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></math> 是多少？</p>",
  "op": [
   "2",
   "4",
   "6",
   "8"
  ],
  "a": "C",
  "sol": "<p>兩邊平方：<span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><mn>2</mn><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac><mo>=</mo><mn>4</mn></math>，</span>所以是 6。</p>"
 },
 "nu-19": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mfrac><mrow><mn>4</mn></mrow><mrow><msqrt><mrow><mn>7</mn></mrow></msqrt><mo>−</mo><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow></mfrac></math> 等於哪一個？</p>",
  "op": [
   "<math displaystyle=\"true\"><msqrt><mrow><mn>7</mn></mrow></msqrt><mo>+</mo><msqrt><mrow><mn>3</mn></mrow></msqrt></math>",
   "<math displaystyle=\"true\"><msqrt><mrow><mn>7</mn></mrow></msqrt><mo>−</mo><msqrt><mrow><mn>3</mn></mrow></msqrt></math>",
   "<math displaystyle=\"true\"><mn>4</mn><msqrt><mrow><mn>7</mn></mrow></msqrt><mo>+</mo><mn>4</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></math>",
   "<math displaystyle=\"true\"><msqrt><mrow><mn>10</mn></mrow></msqrt></math>"
  ],
  "a": "A",
  "sol": "<p>同乘以 <span class=\"nb\"><math displaystyle=\"true\"><msqrt><mrow><mn>7</mn></mrow></msqrt><mo>+</mo><msqrt><mrow><mn>3</mn></mrow></msqrt></math>，</span>分母變成 <span class=\"nb\"><math displaystyle=\"true\"><mn>7</mn><mo>−</mo><mn>3</mn><mo>=</mo><mn>4</mn></math>，</span>剛好約掉。</p>"
 },
 "nu-20": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><msqrt><mrow><mn>12</mn><mo>−</mo><mn>6</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow></msqrt></math> 等於哪一個？</p>",
  "op": [
   "<math displaystyle=\"true\"><mn>3</mn><mo>−</mo><msqrt><mrow><mn>3</mn></mrow></msqrt></math>",
   "<math displaystyle=\"true\"><msqrt><mrow><mn>3</mn></mrow></msqrt><mo>−</mo><mn>3</mn></math>",
   "<math displaystyle=\"true\"><mn>3</mn><mo>+</mo><msqrt><mrow><mn>3</mn></mrow></msqrt></math>",
   "<math displaystyle=\"true\"><msqrt><mrow><mn>6</mn></mrow></msqrt><mo>−</mo><msqrt><mrow><mn>3</mn></mrow></msqrt></math>"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>6</mn><msqrt><mrow><mn>3</mn></mrow></msqrt><mo>=</mo><mn>2</mn><msqrt><mrow><mn>27</mn></mrow></msqrt></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>9</mn><mo>+</mo><mn>3</mn><mo>=</mo><mn>12</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>9</mn><mo>×</mo><mn>3</mn><mo>=</mo><mn>27</mn></math>。</span></p><p>等於 <span class=\"nb\"><math displaystyle=\"true\"><msqrt><mrow><mn>9</mn></mrow></msqrt><mo>−</mo><msqrt><mrow><mn>3</mn></mrow></msqrt><mo>=</mo><mn>3</mn><mo>−</mo><msqrt><mrow><mn>3</mn></mrow></msqrt></math>。</span></p>"
 },
 "nu-21": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><msqrt><mrow><mn>6</mn><mo>+</mo><mn>4</mn><msqrt><mrow><mn>2</mn></mrow></msqrt></mrow></msqrt></math> 的小數部分是 <span class=\"nb\"><math displaystyle=\"true\"><mi>b</mi></math>，</span><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mi>b</mi></mrow></mfrac></math> 等於多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>+</mo><mn>1</mn></math>",
   "<math displaystyle=\"true\"><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>−</mo><mn>1</mn></math>",
   "<math displaystyle=\"true\"><mn>2</mn><mo>+</mo><msqrt><mrow><mn>2</mn></mrow></msqrt></math>",
   "<math displaystyle=\"true\"><msqrt><mrow><mn>2</mn></mrow></msqrt></math>"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><msqrt><mrow><mn>6</mn><mo>+</mo><mn>2</mn><msqrt><mrow><mn>8</mn></mrow></msqrt></mrow></msqrt><mo>=</mo><mn>2</mn><mo>+</mo><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>≈</mo><mn>3.414</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>b</mi><mo>=</mo><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>−</mo><mn>1</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>−</mo><mn>1</mn></mrow></mfrac><mo>=</mo><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>+</mo><mn>1</mn></math>。</span></p>"
 },
 "nu-22": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi></math>、</span><math displaystyle=\"true\"><mi>b</mi></math> 是正數，<span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mo>+</mo><mi>b</mi><mo>=</mo><mn>14</mn></math>，</span><math displaystyle=\"true\"><mi>a</mi><mi>b</mi></math> 的最大值是多少？</p>",
  "op": [
   "14",
   "28",
   "49",
   "196"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mn>7</mn><mo>≥</mo><msqrt><mrow><mi>a</mi><mi>b</mi></mrow></msqrt></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>a</mi><mi>b</mi><mo>≤</mo><mn>49</mn></math>，</span><math displaystyle=\"true\"><mi>a</mi><mo>=</mo><mi>b</mi></math><wbr><math displaystyle=\"true\"><mo>=</mo><mn>7</mn></math> 時成立。</p>"
 },
 "nu-23": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>></mo><mn>0</mn></math>，</span><math displaystyle=\"true\"><mn>4</mn><mi>x</mi><mo>+</mo><mfrac><mrow><mn>25</mn></mrow><mrow><mi>x</mi></mrow></mfrac></math> 的最小值是多少？</p>",
  "op": [
   "10",
   "20",
   "29",
   "100"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><mn>2</mn><msqrt><mrow><mn>4</mn><mi>x</mi><mo>×</mo><mfrac><mrow><mn>25</mn></mrow><mrow><mi>x</mi></mrow></mfrac></mrow></msqrt><mo>=</mo><mn>2</mn><msqrt><mrow><mn>100</mn></mrow></msqrt></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>20</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mn>4</mn><mi>x</mi><mo>=</mo><mfrac><mrow><mn>25</mn></mrow><mrow><mi>x</mi></mrow></mfrac></math>，</span><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mfrac><mrow><mn>5</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math> 時成立。</p>"
 },
 "nu-24": {
  "kind": "single",
  "q": "<p>靠牆用 24 公尺的籬笆圍一個長方形，靠牆的一邊不用圍，面積最大是多少平方公尺？</p>",
  "op": [
   "36",
   "64",
   "72",
   "144"
  ],
  "a": "C",
  "sol": "<p>設垂直牆的兩邊各是 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi></math>，</span>平行牆的一邊是 <span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mi>x</mi><mo>+</mo><mi>y</mi><mo>=</mo><mn>24</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mn>12</mn><mo>≥</mo><msqrt><mrow><mn>2</mn><mi>x</mi><mi>y</mi></mrow></msqrt></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mi>y</mi><mo>≤</mo><mn>72</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>6</mn></math>、</span><math displaystyle=\"true\"><mi>y</mi><mo>=</mo><mn>12</mn></math> 時成立。</p>"
 }
};
