const PRACTICE={
 "sv-01": {
  "kind": "single",
  "q": "<p>下列哪一個條件，<strong>不一定</strong>能決定唯一的平面？</p>",
  "op": [
   "一直線和線外一點",
   "兩條平行且不重合的直線",
   "交於一點的兩條相異直線",
   "任意三個相異的點"
  ],
  "a": "D",
  "sol": "<p>三個點如果共線，通過它們的平面有無限多個。其他三種條件都找得到不共線的三點。</p>"
 },
 "sv-02": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mi>C</mi><mi>D</mi></math> 是平行四邊形，<math displaystyle=\"true\"><mi>P</mi></math> 點不在平面 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mi>C</mi><mi>D</mi></math> 上。從這五個點任取不共線的三點決定平面，一共有幾個不同的平面？</p>",
  "op": [
   "5 個",
   "6 個",
   "7 個",
   "10 個"
  ],
  "a": "C",
  "sol": "<p>不含 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi></math>：</span><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>C</mi></math>、</span><math displaystyle=\"true\"><mi>D</mi></math> 在同一個平面上，只有 1 個。</p><p>含 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi></math>：</span>再從四點取兩點，有 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mi>C</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>C</mi><mi>D</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>D</mi><mi>A</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>C</mi></math>、</span><math displaystyle=\"true\"><mi>B</mi><mi>D</mi></math> 共 6 種，得到 6 個不同的平面。</p><p>一共 <math displaystyle=\"true\"><mn>1</mn><mo>+</mo><mn>6</mn><mo>=</mo><mn>7</mn></math> 個。最容易漏掉的是 <math displaystyle=\"true\"><mi>P</mi><mi>A</mi><mi>C</mi></math> 和 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mi>B</mi><mi>D</mi></math>。</span></p>"
 },
 "sv-03": {
  "kind": "multi",
  "q": "<p>下列敘述哪些正確？</p>",
  "op": [
   "直線上有兩個相異的點在平面 <math displaystyle=\"true\"><mi>E</mi></math> 上，整條直線就在 <math displaystyle=\"true\"><mi>E</mi></math> 上",
   "兩個相異平面如果有一個共同的點，就有一條共同的直線",
   "通過一條直線的平面恰有一個",
   "三條直線兩兩相交，三個交點相異，這三條直線就在同一個平面上",
   "空間中任意四點，如果任三點都不共線，這四點就共平面"
  ],
  "a": "ABD",
  "sol": "<p>A、B 正確，這是平面的基本性質。</p><p>C 錯：像門板繞著鉸鏈轉動，有無限多個。</p><p>D 正確：三個交點不共線，決定一個平面，每條直線都有兩個點在這個平面上。</p><p>E 錯：四面體的四個頂點就是反例。</p>"
 },
 "sv-04": {
  "kind": "multi",
  "q": "<p>正立方體 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mi>C</mi><mi>D</mi></math>－<math displaystyle=\"true\"><mi>E</mi><mi>F</mi><mi>G</mi><mi>H</mi></math> 中，<span class=\"nb\"><math displaystyle=\"true\"><mi>E</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>F</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>G</mi></math>、</span><math displaystyle=\"true\"><mi>H</mi></math> 分別在 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>C</mi></math>、</span><math displaystyle=\"true\"><mi>D</mi></math> 的正上方。下列哪些直線和直線 <math displaystyle=\"true\"><mi>A</mi><mi>G</mi></math> 歪斜？</p><div class=\"sim plain\" data-sim=\"qcube\"></div>",
  "op": [
   "<math displaystyle=\"true\"><mi>B</mi><mi>C</mi></math>",
   "<math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math>",
   "<math displaystyle=\"true\"><mi>D</mi><mi>H</mi></math>",
   "<math displaystyle=\"true\"><mi>E</mi><mi>F</mi></math>",
   "<math displaystyle=\"true\"><mi>C</mi><mi>G</mi></math>"
  ],
  "a": "ACD",
  "sol": "<p><math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math> 和 <math displaystyle=\"true\"><mi>A</mi><mi>G</mi></math> 相交於 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi></math>，</span><math displaystyle=\"true\"><mi>C</mi><mi>G</mi></math> 和 <math displaystyle=\"true\"><mi>A</mi><mi>G</mi></math> 相交於 <span class=\"nb\"><math displaystyle=\"true\"><mi>G</mi></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mi>C</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>D</mi><mi>H</mi></math>、</span><math displaystyle=\"true\"><mi>E</mi><mi>F</mi></math> 和 <math displaystyle=\"true\"><mi>A</mi><mi>G</mi></math> 沒有交點，方向也不同，都是歪斜。</p>"
 },
 "sv-05": {
  "kind": "single",
  "q": "<p>正六角錐 <math displaystyle=\"true\"><mi>P</mi></math>－<math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mi>C</mi><mi>D</mi><mi>E</mi><mi>F</mi></math> 有 12 條稜。和底面的稜 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math> 歪斜的一共有幾條？</p>",
  "op": [
   "2 條",
   "3 條",
   "4 條",
   "6 條"
  ],
  "a": "C",
  "sol": "<p>底面的其他 5 條稜都和 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math> 在同一個平面上，不會歪斜。</p><p>側稜 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mi>A</mi></math>、</span><math displaystyle=\"true\"><mi>P</mi><mi>B</mi></math> 和 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math> 相交。剩下的 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mi>C</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mi>D</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mi>E</mi></math>、</span><math displaystyle=\"true\"><mi>P</mi><mi>F</mi></math> 共 4 條，都和 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math> 歪斜。</p>"
 },
 "sv-06": {
  "kind": "multi",
  "q": "<p>在空間中，下列敘述哪些正確？</p>",
  "op": [
   "沒有交點的兩條直線一定平行",
   "分別在兩個不同平面上的兩條直線一定歪斜",
   "平行於同一直線的兩條相異直線互相平行",
   "和同一直線都垂直的兩條相異直線互相平行",
   "兩條歪斜線不可能在同一個平面上"
  ],
  "a": "CE",
  "sol": "<p>A 錯：也可能歪斜。</p><p>B 錯：可能平行，也可能相交於兩平面的交線上。</p><p>D 錯：正立方體中 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math>、</span><math displaystyle=\"true\"><mi>A</mi><mi>D</mi></math> 都垂直 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>E</mi></math>，</span>但是它們相交於 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi></math>。</span></p><p>C、E 正確。</p>"
 },
 "sv-07": {
  "kind": "multi",
  "q": "<p>正立方體 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mi>C</mi><mi>D</mi></math>－<math displaystyle=\"true\"><mi>E</mi><mi>F</mi><mi>G</mi><mi>H</mi></math> 中，<span class=\"nb\"><math displaystyle=\"true\"><mi>E</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>F</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>G</mi></math>、</span><math displaystyle=\"true\"><mi>H</mi></math> 分別在 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>C</mi></math>、</span><math displaystyle=\"true\"><mi>D</mi></math> 的正上方。下列哪些直線和平面 <math displaystyle=\"true\"><mi>B</mi><mi>C</mi><mi>G</mi><mi>F</mi></math> 平行？</p><div class=\"sim plain\" data-sim=\"qcube\"></div>",
  "op": [
   "<math displaystyle=\"true\"><mi>A</mi><mi>E</mi></math>",
   "<math displaystyle=\"true\"><mi>A</mi><mi>H</mi></math>",
   "<math displaystyle=\"true\"><mi>A</mi><mi>C</mi></math>",
   "<math displaystyle=\"true\"><mi>D</mi><mi>E</mi></math>",
   "<math displaystyle=\"true\"><mi>C</mi><mi>D</mi></math>"
  ],
  "a": "ABD",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>E</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>H</mi></math>、</span><math displaystyle=\"true\"><mi>D</mi><mi>E</mi></math> 都在對面的平面 <math displaystyle=\"true\"><mi>A</mi><mi>D</mi><mi>H</mi><mi>E</mi></math> 上，和平面 <math displaystyle=\"true\"><mi>B</mi><mi>C</mi><mi>G</mi><mi>F</mi></math> 不會相交，所以平行。</p><p><math displaystyle=\"true\"><mi>A</mi><mi>C</mi></math> 和平面 <math displaystyle=\"true\"><mi>B</mi><mi>C</mi><mi>G</mi><mi>F</mi></math> 交於 <span class=\"nb\"><math displaystyle=\"true\"><mi>C</mi></math>。</span><math displaystyle=\"true\"><mi>C</mi><mi>D</mi></math> 和平面 <math displaystyle=\"true\"><mi>B</mi><mi>C</mi><mi>G</mi><mi>F</mi></math> 也交於 <span class=\"nb\"><math displaystyle=\"true\"><mi>C</mi></math>，</span>而且垂直。</p>"
 },
 "sv-08": {
  "kind": "single",
  "q": "<p>要確認一根筆直的旗桿垂直平坦的地面，用三角板貼著旗桿底部測量，<strong>至少</strong>要在幾個不同的方向量到 90°？兩個方向不可以在同一直線上。</p>",
  "op": [
   "1 個",
   "2 個",
   "4 個",
   "每個方向都要量"
  ],
  "a": "B",
  "sol": "<p>直線和平面上兩條相交的直線都垂直，就垂直這個平面。所以 2 個方向就夠了。</p><p>只量 1 個方向時，旗桿仍然可能往另一個方向傾斜。</p>"
 },
 "sv-09": {
  "kind": "single",
  "q": "<p>長方體 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mi>C</mi><mi>D</mi></math>－<math displaystyle=\"true\"><mi>E</mi><mi>F</mi><mi>G</mi><mi>H</mi></math> 中，<math displaystyle=\"true\"><mi>E</mi></math> 在 <math displaystyle=\"true\"><mi>A</mi></math> 的正上方。<math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mo>=</mo><mi>B</mi><mi>C</mi></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>4</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>E</mi><mo>=</mo><mn>7</mn></math>，</span>求 <math displaystyle=\"true\"><mi>C</mi><mi>E</mi></math> 的長。</p>",
  "op": [
   "<math displaystyle=\"true\"><msqrt><mrow><mn>65</mn></mrow></msqrt></math>",
   "8",
   "9",
   "11"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mi>A</mi><mi>E</mi></math> 垂直底面，所以 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>E</mi><mo>⊥</mo><mi>A</mi><mi>C</mi></math>。</span></p><p><math displaystyle=\"true\"><mi>A</mi><msup><mrow><mi>C</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><msup><mrow><mn>4</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>4</mn></mrow><mrow><mn>2</mn></mrow></msup></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>32</mn></math>，</span><math displaystyle=\"true\"><mi>C</mi><mi>E</mi><mo>=</mo><msqrt><mrow><mn>32</mn><mo>+</mo><msup><mrow><mn>7</mn></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt></math><wbr><math displaystyle=\"true\"><mo>=</mo><msqrt><mrow><mn>81</mn></mrow></msqrt></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>9</mn></math>。</span></p>"
 },
 "sv-10": {
  "kind": "single",
  "q": "<p>正立方體 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mi>C</mi><mi>D</mi></math>－<math displaystyle=\"true\"><mi>E</mi><mi>F</mi><mi>G</mi><mi>H</mi></math> 中，<span class=\"nb\"><math displaystyle=\"true\"><mi>E</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>F</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>G</mi></math>、</span><math displaystyle=\"true\"><mi>H</mi></math> 分別在 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>C</mi></math>、</span><math displaystyle=\"true\"><mi>D</mi></math> 的正上方。平面 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mi>G</mi><mi>H</mi></math> 和底面 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mi>C</mi><mi>D</mi></math> 所夾的銳角是幾度？</p><div class=\"sim plain\" data-sim=\"qcube\"></div>",
  "op": [
   "30°",
   "45°",
   "60°",
   "90°"
  ],
  "a": "B",
  "sol": "<p>交線是 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math>。</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mi>C</mi><mo>⊥</mo><mi>A</mi><mi>B</mi></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mi>G</mi><mo>⊥</mo><mi>A</mi><mi>B</mi></math>，</span>所以兩面角是 <span class=\"nb\"><math displaystyle=\"true\"><mi>∠</mi><mi>G</mi><mi>B</mi><mi>C</mi></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mi>C</mi><mo>=</mo><mi>C</mi><mi>G</mi></math>，</span><math displaystyle=\"true\"><mi>△</mi><mi>B</mi><mi>C</mi><mi>G</mi></math> 是等腰直角三角形，角度是 45°。</p>"
 },
 "sv-11": {
  "kind": "single",
  "q": "<p>筆電的螢幕和鍵盤面都是長方形，從轉軸到外緣的寬度都是 20 公分。打開到兩面角是 120° 時，螢幕上緣和鍵盤前緣相距幾公分？</p>",
  "op": [
   "20",
   "<math displaystyle=\"true\"><mn>20</mn><msqrt><mrow><mn>2</mn></mrow></msqrt></math>",
   "<math displaystyle=\"true\"><mn>20</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></math>",
   "40"
  ],
  "a": "C",
  "sol": "<p>沿著轉軸看過去，會看到兩邊都是 20、夾角 120° 的三角形。</p><p>距離的平方是 <math displaystyle=\"true\"><msup><mrow><mn>20</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>20</mn></mrow><mrow><mn>2</mn></mrow></msup></math> <span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>×</mo><mn>20</mn><mo>×</mo><mn>20</mn><mo>×</mo><mi mathvariant=\"normal\">cos</mi><mspace width=\".17em\"></mspace><mn>120</mn><mo>°</mo><mo>=</mo><mn>1200</mn></math>，</span>距離 <math displaystyle=\"true\"><mo>=</mo><msqrt><mrow><mn>1200</mn></mrow></msqrt></math><wbr><math displaystyle=\"true\"><mo>=</mo><mn>20</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></math> 公分。</p>"
 },
 "sv-12": {
  "kind": "multi",
  "q": "<p>在空間中，下列敘述哪些正確？</p>",
  "op": [
   "平行於同一平面的兩個相異平面互相平行",
   "垂直於同一平面的兩個相異平面互相平行",
   "垂直於同一直線的兩個相異平面互相平行",
   "平行於同一直線的兩個相異平面互相平行",
   "兩個相異平面可以剛好只有一個共同的點"
  ],
  "a": "AC",
  "sol": "<p>B 錯：教室裡相鄰的兩面牆都垂直地面，但是它們相交。</p><p>D 錯：相鄰的兩面牆，都可以平行一根立在教室中間的柱子。</p><p>E 錯：只要有一個共同的點，就有一整條交線。</p><p>A、C 正確。</p>"
 },
 "sv-13": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>P</mi><mi>A</mi></math> 垂直平面 <math displaystyle=\"true\"><mi>E</mi></math> 於 <math displaystyle=\"true\"><mi>A</mi></math> 點，直線 <math displaystyle=\"true\"><mi>L</mi></math> 在平面 <math displaystyle=\"true\"><mi>E</mi></math> 上，<math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math> 垂直 <math displaystyle=\"true\"><mi>L</mi></math> 於 <math displaystyle=\"true\"><mi>B</mi></math> 點。<math displaystyle=\"true\"><mi>Q</mi></math> 在 <math displaystyle=\"true\"><mi>L</mi></math> 上，<span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mi>A</mi><mo>=</mo><mn>8</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mo>=</mo><mn>6</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mi>Q</mi><mo>=</mo><mn>24</mn></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mi>Q</mi></math>。</span></p><div class=\"sim plain\" data-sim=\"qth\"></div>",
  "op": [
   "24",
   "25",
   "26",
   "28"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mi>P</mi><mi>B</mi><mo>=</mo><msqrt><mrow><msup><mrow><mn>8</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>6</mn></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>10</mn></math>。</span></p><p>由三垂線定理，<span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mi>B</mi><mo>⊥</mo><mi>L</mi></math>，</span>所以 <math displaystyle=\"true\"><mi>P</mi><mi>Q</mi><mo>=</mo><msqrt><mrow><msup><mrow><mn>10</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>24</mn></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>26</mn></math>。</span></p>"
 },
 "sv-14": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mi>C</mi><mi>D</mi></math> 是正方形，<math displaystyle=\"true\"><mi>P</mi><mi>A</mi></math> 垂直平面 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mi>C</mi><mi>D</mi></math> 於 <math displaystyle=\"true\"><mi>A</mi></math> 點，而且 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mi>A</mi><mo>=</mo><mi>A</mi><mi>B</mi></math>。</span>下列哪一個<strong>不是</strong>直角三角形？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>△</mi><mi>P</mi><mi>A</mi><mi>C</mi></math>",
   "<math displaystyle=\"true\"><mi>△</mi><mi>P</mi><mi>B</mi><mi>C</mi></math>",
   "<math displaystyle=\"true\"><mi>△</mi><mi>P</mi><mi>C</mi><mi>D</mi></math>",
   "<math displaystyle=\"true\"><mi>△</mi><mi>P</mi><mi>B</mi><mi>D</mi></math>"
  ],
  "a": "D",
  "sol": "<p><math displaystyle=\"true\"><mi>P</mi><mi>A</mi></math> 垂直底面，所以 <math displaystyle=\"true\"><mi>△</mi><mi>P</mi><mi>A</mi><mi>C</mi></math> 的直角在 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mo>⊥</mo><mi>B</mi><mi>C</mi></math>，</span>由三垂線定理得 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mi>B</mi><mo>⊥</mo><mi>B</mi><mi>C</mi></math>。</span>同理 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>D</mi><mo>⊥</mo><mi>C</mi><mi>D</mi></math>，</span>得 <span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mi>D</mi><mo>⊥</mo><mi>C</mi><mi>D</mi></math>。</span>所以 <span class=\"nb\"><math displaystyle=\"true\"><mi>△</mi><mi>P</mi><mi>B</mi><mi>C</mi></math>、</span><math displaystyle=\"true\"><mi>△</mi><mi>P</mi><mi>C</mi><mi>D</mi></math> 都是直角三角形。</p><p><math displaystyle=\"true\"><mi>P</mi><mi>B</mi><mo>=</mo><mi>P</mi><mi>D</mi></math><wbr><math displaystyle=\"true\"><mo>=</mo><mi>B</mi><mi>D</mi></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><msqrt><mrow><mn>2</mn></mrow></msqrt><mi>A</mi><mi>B</mi></math>，</span><math displaystyle=\"true\"><mi>△</mi><mi>P</mi><mi>B</mi><mi>D</mi></math> 是正三角形。</p>"
 },
 "sv-15": {
  "kind": "single",
  "q": "<p>兩平面 <span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>E</mi></mrow><mrow><mn>1</mn></mrow></msub></math>、</span><math displaystyle=\"true\"><msub><mrow><mi>E</mi></mrow><mrow><mn>2</mn></mrow></msub></math> 相交於直線 <span class=\"nb\"><math displaystyle=\"true\"><mi>L</mi></math>。</span><math displaystyle=\"true\"><mi>A</mi></math> 點在 <math displaystyle=\"true\"><msub><mrow><mi>E</mi></mrow><mrow><mn>1</mn></mrow></msub></math> 上，<math displaystyle=\"true\"><mi>A</mi><mi>H</mi></math> 垂直 <math displaystyle=\"true\"><msub><mrow><mi>E</mi></mrow><mrow><mn>2</mn></mrow></msub></math> 於 <math displaystyle=\"true\"><mi>H</mi></math> 點，<span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>H</mi><mo>=</mo><mn>3</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></math>，</span><math displaystyle=\"true\"><mi>H</mi></math> 點到 <math displaystyle=\"true\"><mi>L</mi></math> 的距離是 3。<span class=\"nb\"><math displaystyle=\"true\"><msub><mrow><mi>E</mi></mrow><mrow><mn>1</mn></mrow></msub></math>、</span><math displaystyle=\"true\"><msub><mrow><mi>E</mi></mrow><mrow><mn>2</mn></mrow></msub></math> 所夾的銳角是幾度？</p>",
  "op": [
   "30°",
   "45°",
   "60°",
   "75°"
  ],
  "a": "C",
  "sol": "<p>從 <math displaystyle=\"true\"><mi>H</mi></math> 點向 <math displaystyle=\"true\"><mi>L</mi></math> 畫垂線，垂足是 <span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>H</mi><mi>B</mi><mo>=</mo><mn>3</mn></math>。</span>由三垂線定理得 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mo>⊥</mo><mi>L</mi></math>，</span>所以 <math displaystyle=\"true\"><mi>∠</mi><mi>A</mi><mi>B</mi><mi>H</mi></math> 是兩面角。</p><p><math displaystyle=\"true\"><mi mathvariant=\"normal\">tan</mi><mspace width=\".17em\"></mspace><mi>∠</mi><mi>A</mi><mi>B</mi><mi>H</mi><mo>=</mo><mfrac><mrow><mn>3</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow><mrow><mn>3</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><msqrt><mrow><mn>3</mn></mrow></msqrt></math>，</span>銳角是 60°。</p>"
 },
 "sv-16": {
  "kind": "single",
  "q": "<p>邊長是 2 的正四面體，高是多少？</p>",
  "op": [
   "<math displaystyle=\"true\"><msqrt><mrow><mn>3</mn></mrow></msqrt></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>2</mn><msqrt><mrow><mn>6</mn></mrow></msqrt></mrow><mrow><mn>3</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><msqrt><mrow><mn>6</mn></mrow></msqrt></mrow><mrow><mn>3</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>2</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow><mrow><mn>3</mn></mrow></mfrac></math>"
  ],
  "a": "B",
  "sol": "<p>側面的高是 <span class=\"nb\"><math displaystyle=\"true\"><msqrt><mrow><mn>3</mn></mrow></msqrt></math>，</span>底面重心到底邊的距離是 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow><mrow><mn>3</mn></mrow></mfrac></math>。</span></p><p>正四面體的高 <math displaystyle=\"true\"><mo>=</mo><msqrt><mrow><mn>3</mn><mo>−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></mrow></msqrt></math><wbr><math displaystyle=\"true\"><mo>=</mo><msqrt><mrow><mfrac><mrow><mn>8</mn></mrow><mrow><mn>3</mn></mrow></mfrac></mrow></msqrt></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>2</mn><msqrt><mrow><mn>6</mn></mrow></msqrt></mrow><mrow><mn>3</mn></mrow></mfrac></math>。</span></p><p><math displaystyle=\"true\"><mfrac><mrow><mn>2</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow><mrow><mn>3</mn></mrow></mfrac></math> 是底面重心到頂點的距離，不是高。</p>"
 },
 "sv-17": {
  "kind": "single",
  "q": "<p>菱形紙片 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mi>C</mi><mi>D</mi></math> 的邊長是 2，<span class=\"nb\"><math displaystyle=\"true\"><mi>∠</mi><mi>A</mi><mo>=</mo><mn>60</mn><mo>°</mo></math>。</span>沿著對角線 <math displaystyle=\"true\"><mi>B</mi><mi>D</mi></math> 折起，使兩側的半平面互相垂直，求折起以後 <math displaystyle=\"true\"><mi>A</mi><mi>C</mi></math> 的長。</p>",
  "op": [
   "<math displaystyle=\"true\"><msqrt><mrow><mn>3</mn></mrow></msqrt></math>",
   "<math displaystyle=\"true\"><msqrt><mrow><mn>6</mn></mrow></msqrt></math>",
   "<math displaystyle=\"true\"><mn>2</mn><msqrt><mrow><mn>2</mn></mrow></msqrt></math>",
   "<math displaystyle=\"true\"><mn>2</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></math>"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>△</mi><mi>A</mi><mi>B</mi><mi>D</mi></math>、</span><math displaystyle=\"true\"><mi>△</mi><mi>C</mi><mi>B</mi><mi>D</mi></math> 都是邊長 2 的正三角形。設 <math displaystyle=\"true\"><mi>M</mi></math> 是 <math displaystyle=\"true\"><mi>B</mi><mi>D</mi></math> 的中點，<math displaystyle=\"true\"><mi>A</mi><mi>M</mi><mo>=</mo><mi>C</mi><mi>M</mi></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><msqrt><mrow><mn>3</mn></mrow></msqrt></math>，</span>而且都垂直 <span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mi>D</mi></math>。</span></p><div class=\"sim plain\" data-sim=\"qrh\"></div><p>兩面角是 90°，所以 <span class=\"nb\"><math displaystyle=\"true\"><mi>∠</mi><mi>A</mi><mi>M</mi><mi>C</mi><mo>=</mo><mn>90</mn><mo>°</mo></math>，</span><math displaystyle=\"true\"><mi>A</mi><mi>C</mi><mo>=</mo><msqrt><mrow><mn>3</mn><mo>+</mo><mn>3</mn></mrow></msqrt></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><msqrt><mrow><mn>6</mn></mrow></msqrt></math>。</span></p>"
 },
 "sv-18": {
  "kind": "single",
  "q": "<p>正四角錐的底面是邊長 6 的正方形，高是 3。側面和底面所夾的兩面角是幾度？</p>",
  "op": [
   "30°",
   "45°",
   "60°",
   "75°"
  ],
  "a": "B",
  "sol": "<p>設底面中心是 <span class=\"nb\"><math displaystyle=\"true\"><mi>H</mi></math>，</span><math displaystyle=\"true\"><mi>N</mi></math> 是一條底邊的中點，<span class=\"nb\"><math displaystyle=\"true\"><mi>H</mi><mi>N</mi><mo>=</mo><mn>3</mn></math>，</span><math displaystyle=\"true\"><mi>H</mi><mi>N</mi></math> 垂直這條底邊。</p><p>頂點 <math displaystyle=\"true\"><mi>P</mi></math> 到 <math displaystyle=\"true\"><mi>N</mi></math> 的連線也垂直底邊（三垂線定理），所以兩面角是 <span class=\"nb\"><math displaystyle=\"true\"><mi>∠</mi><mi>P</mi><mi>N</mi><mi>H</mi></math>。</span></p><p><math displaystyle=\"true\"><mi mathvariant=\"normal\">tan</mi><mspace width=\".17em\"></mspace><mi>∠</mi><mi>P</mi><mi>N</mi><mi>H</mi><mo>=</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>1</mn></math>，</span>角度是 45°。</p>"
 },
 "sv-19": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>0</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math> 在哪一個坐標平面上？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>x</mi><mi>y</mi></math> 平面",
   "<math displaystyle=\"true\"><mi>y</mi><mi>z</mi></math> 平面",
   "<math displaystyle=\"true\"><mi>x</mi><mi>z</mi></math> 平面",
   "不在任何一個坐標平面上"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mi>y</mi></math> 坐標是 0，所以 <math displaystyle=\"true\"><mi>P</mi></math> 點在 <math displaystyle=\"true\"><mi>x</mi><mi>z</mi></math> 平面上。</p>"
 },
 "sv-20": {
  "kind": "multi",
  "q": "<p>下列敘述哪些正確？</p>",
  "op": [
   "<math displaystyle=\"true\"><mi>z</mi></math> 軸上的點，<math displaystyle=\"true\"><mi>x</mi></math> 坐標和 <math displaystyle=\"true\"><mi>y</mi></math> 坐標都是 0",
   "<math displaystyle=\"true\"><mi>x</mi><mi>y</mi></math> 平面上的點，<math displaystyle=\"true\"><mi>z</mi></math> 坐標都是 0",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math> 在第一卦限",
   "<math displaystyle=\"true\"><mi>x</mi></math> 坐標是 0 的所有點，合起來是 <math displaystyle=\"true\"><mi>y</mi><mi>z</mi></math> 平面",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math> 在 <math displaystyle=\"true\"><mi>y</mi><mi>z</mi></math> 平面上"
  ],
  "a": "ABD",
  "sol": "<p>C 錯：第一卦限的三個坐標都要是正的。</p><p>E 錯：<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math> 在 <math displaystyle=\"true\"><mi>x</mi></math> 軸上，<math displaystyle=\"true\"><mi>x</mi></math> 坐標不是 0，不在 <math displaystyle=\"true\"><mi>y</mi><mi>z</mi></math> 平面上。</p>"
 },
 "sv-21": {
  "kind": "single",
  "q": "<p>求 <math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math> 對 <math displaystyle=\"true\"><mi>x</mi><mi>y</mi></math> 平面的對稱點。</p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo>,</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "D",
  "sol": "<p>對 <math displaystyle=\"true\"><mi>x</mi><mi>y</mi></math> 平面對稱，<span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi></math>、</span><math displaystyle=\"true\"><mi>y</mi></math> 坐標不變，<math displaystyle=\"true\"><mi>z</mi></math> 坐標變號，得到 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>。</span></p><p><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math> 是投影點，不是對稱點。</p>"
 },
 "sv-22": {
  "kind": "single",
  "q": "<p>求 <math displaystyle=\"true\"><mi>A</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>4</mn><mo stretchy=\"false\">)</mo></math> 和 <math displaystyle=\"true\"><mi>B</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math> 的距離。</p>",
  "op": [
   "7",
   "<math displaystyle=\"true\"><msqrt><mrow><mn>17</mn></mrow></msqrt></math>",
   "11",
   "49"
  ],
  "a": "A",
  "sol": "<p>三個坐標的差是 2、3、−6。</p><p>距離 <math displaystyle=\"true\"><mo>=</mo><msqrt><mrow><msup><mrow><mn>2</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>6</mn><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt></math><wbr><math displaystyle=\"true\"><mo>=</mo><msqrt><mrow><mn>49</mn></mrow></msqrt></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>7</mn></math>。</span></p>"
 },
 "sv-23": {
  "kind": "single",
  "q": "<p>求 <math displaystyle=\"true\"><mi>P</mi><mo stretchy=\"false\">(</mo><mn>6</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>8</mn><mo>,</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math> 到 <math displaystyle=\"true\"><mi>z</mi></math> 軸的距離。</p>",
  "op": [
   "5",
   "<math displaystyle=\"true\"><msqrt><mrow><mn>61</mn></mrow></msqrt></math>",
   "10",
   "<math displaystyle=\"true\"><msqrt><mrow><mn>125</mn></mrow></msqrt></math>"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mi>P</mi></math> 點在 <math displaystyle=\"true\"><mi>z</mi></math> 軸的投影點是 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>。</span></p><p>距離 <math displaystyle=\"true\"><mo>=</mo><msqrt><mrow><msup><mrow><mn>6</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>8</mn><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>10</mn></math>。</span><math displaystyle=\"true\"><msqrt><mrow><mn>125</mn></mrow></msqrt></math> 是到原點的距離。</p>"
 },
 "sv-24": {
  "kind": "single",
  "q": "<p>已知 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mo stretchy=\"false\">(</mo><mn>5</mn><mo>,</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>A</mi><mi>B</mi></mrow><mo stretchy=\"true\">→</mo></mover></math>。</span></p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>7</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>0</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "B",
  "sol": "<p>終點減始點：<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>5</mn><mo>−</mo><mn>2</mn><mo>,</mo><mn>1</mn><mo>−</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>−</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math> <span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>。</span></p>"
 },
 "sv-25": {
  "kind": "multi",
  "q": "<p>下列哪些是和 <math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math> 平行的<strong>單位向量</strong>？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>,</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>,</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>,</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>,</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "AB",
  "sol": "<p><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math> 的長度是 <span class=\"nb\"><math displaystyle=\"true\"><msqrt><mrow><mn>4</mn><mo>+</mo><mn>1</mn><mo>+</mo><mn>4</mn></mrow></msqrt><mo>=</mo><mn>3</mn></math>，</span>除以 3 就得到單位向量。</p><p>同方向和反方向各有一個，所以 A、B 都對。D 的長度是 1，但是分量不成比例。</p>"
 },
 "sv-26": {
  "kind": "single",
  "q": "<p>向量 <math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mi>p</mi><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>6</mn><mo stretchy=\"false\">)</mo></math> 和 <math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mi>q</mi><mo stretchy=\"false\">)</mo></math> 平行，求 <span class=\"nb\"><math displaystyle=\"true\"><mi>p</mi><mo>+</mo><mi>q</mi></math>。</span></p>",
  "op": [
   "−8",
   "−4",
   "4",
   "8"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><mi>x</mi></math> 分量是 <math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn></math> 倍，所以 <math displaystyle=\"true\"><mi>p</mi><mo>=</mo><mn>2</mn><mo>×</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>6</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>6</mn><mo>=</mo><mi>q</mi><mo>×</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>，</span>得 <span class=\"nb\"><math displaystyle=\"true\"><mi>q</mi><mo>=</mo><mn>2</mn></math>。</span><span class=\"nb\"><math displaystyle=\"true\"><mi>p</mi><mo>+</mo><mi>q</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>4</mn></math>。</span></p>"
 },
 "sv-27": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mo stretchy=\"false\">(</mo><mn>4</mn><mo>,</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>4</mn><mo>,</mo><mn>6</mn><mo stretchy=\"false\">)</mo></math>，</span><math displaystyle=\"true\"><mi>P</mi></math> 點在線段 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math> 上，而且 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>P</mi><mo>:</mo><mi>P</mi><mi>B</mi><mo>=</mo><mn>1</mn><mo>:</mo><mn>2</mn></math>，</span>求 <math displaystyle=\"true\"><mi>P</mi></math> 點坐標。</p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mfrac><mrow><mn>5</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo>,</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>6</mn><mo>,</mo><mn>6</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mi>P</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>A</mi><mo>+</mo><mi>B</mi></mrow><mrow><mn>3</mn></mrow></mfrac></math>，</span>靠近 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi></math>，</span>所以 <math displaystyle=\"true\"><mi>A</mi></math> 的係數比較大。</p><p>坐標是 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mfrac><mrow><mn>8</mn><mo>−</mo><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>,</mo><mfrac><mrow><mn>2</mn><mo>+</mo><mn>4</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>,</mo><mfrac><mrow><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>6</mn><mo>+</mo><mn>6</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo stretchy=\"false\">)</mo><mo>=</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>。</span><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math> 是把 1 和 2 放反的結果。</p>"
 },
 "sv-28": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>△</mi><mi>A</mi><mi>B</mi><mi>C</mi></math> 的頂點是 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mo stretchy=\"false\">(</mo><mn>4</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>C</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>，</span>求重心的坐標。</p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>6</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>6</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mfrac><mrow><mn>7</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "A",
  "sol": "<p>三個頂點的坐標相加再除以 3：<span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mfrac><mrow><mn>6</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>,</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>,</mo><mfrac><mrow><mn>6</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo stretchy=\"false\">)</mo><mo>=</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>。</span></p>"
 },
 "sv-29": {
  "kind": "single",
  "q": "<p>正立方體 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mi>C</mi><mi>D</mi></math>－<math displaystyle=\"true\"><mi>E</mi><mi>F</mi><mi>G</mi><mi>H</mi></math> 中，<math displaystyle=\"true\"><mi>P</mi></math> 點是上面 <math displaystyle=\"true\"><mi>E</mi><mi>F</mi><mi>G</mi><mi>H</mi></math> 的中心。如果 <span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>A</mi><mi>P</mi></mrow><mo stretchy=\"true\">→</mo></mover><mo>=</mo><mi>x</mi><mover accent=\"true\"><mrow><mi>A</mi><mi>B</mi></mrow><mo stretchy=\"true\">→</mo></mover><mo>+</mo><mi>y</mi><mover accent=\"true\"><mrow><mi>A</mi><mi>D</mi></mrow><mo stretchy=\"true\">→</mo></mover><mo>+</mo><mi>z</mi><mover accent=\"true\"><mrow><mi>A</mi><mi>E</mi></mrow><mo stretchy=\"true\">→</mo></mover></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mi>z</mi></math>。</span></p><div class=\"sim plain\" data-sim=\"qcube\"></div>",
  "op": [
   "1",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "2",
   "3"
  ],
  "a": "C",
  "sol": "<p>從 <math displaystyle=\"true\"><mi>A</mi></math> 出發，沿 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi></math> 走一半，沿 <math displaystyle=\"true\"><mi>A</mi><mi>D</mi></math> 走一半，再往上走完整的 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mi>E</mi></math>。</span></p><p><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mi>y</mi></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>z</mi><mo>=</mo><mn>1</mn></math>，</span>相加是 2。</p>"
 },
 "sv-30": {
  "kind": "single",
  "q": "<p>已知 <span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>4</mn><mo>,</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>•</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover></math>。</span></p>",
  "op": [
   "−1",
   "1",
   "3",
   "9"
  ],
  "a": "A",
  "sol": "<p>對應的分量相乘再相加：<span class=\"nb\"><math displaystyle=\"true\"><mn>1</mn><mo>×</mo><mn>4</mn><mo>+</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>×</mo><mn>1</mn><mo>+</mo><mn>3</mn><mo>×</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math>。</span></p>"
 },
 "sv-31": {
  "kind": "single",
  "q": "<p>求 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 和 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math> 的夾角。</p>",
  "op": [
   "45°",
   "60°",
   "90°",
   "120°"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>•</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math>，</span>兩個向量的長度都是 <span class=\"nb\"><math displaystyle=\"true\"><msqrt><mrow><mn>2</mn></mrow></msqrt></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">cos</mi><mspace width=\".17em\"></mspace><mi>θ</mi><mo>=</mo><mfrac><mrow><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>θ</mi><mo>=</mo><mn>120</mn><mo>°</mo></math>。</span></p>"
 },
 "sv-32": {
  "kind": "single",
  "q": "<p>已知 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>=</mo><mn>2</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>=</mo><mn>3</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>•</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>+</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo></math>。</span></p>",
  "op": [
   "1",
   "3",
   "<math displaystyle=\"true\"><msqrt><mrow><mn>13</mn></mrow></msqrt></math>",
   "<math displaystyle=\"true\"><msqrt><mrow><mn>17</mn></mrow></msqrt></math>"
  ],
  "a": "B",
  "sol": "<p><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>+</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><msup><mrow><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><msup><mrow><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mn>2</mn><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>•</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>+</mo><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><msup><mrow><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo></mrow><mrow><mn>2</mn></mrow></msup></math><wbr><math displaystyle=\"true\"><mo>=</mo><mn>4</mn><mo>−</mo><mn>4</mn><mo>+</mo><mn>9</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>9</mn></math>，</span>長度是 3。</p>"
 },
 "sv-33": {
  "kind": "single",
  "q": "<p>向量 <math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mi>t</mi><mo>,</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 和 <math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>4</mn><mo>,</mo><mi>t</mi><mo stretchy=\"false\">)</mo></math> 垂直，求 <span class=\"nb\"><math displaystyle=\"true\"><mi>t</mi></math>。</span></p>",
  "op": [
   "2",
   "−4",
   "4",
   "8"
  ],
  "a": "C",
  "sol": "<p>內積是 0：<span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mi>t</mi><mo>−</mo><mn>8</mn><mo>−</mo><mi>t</mi><mo>=</mo><mn>0</mn></math>，</span>得 <span class=\"nb\"><math displaystyle=\"true\"><mi>t</mi><mo>=</mo><mn>4</mn></math>。</span></p>"
 },
 "sv-34": {
  "kind": "single",
  "q": "<p><math displaystyle=\"true\"><mi>△</mi><mi>A</mi><mi>B</mi><mi>C</mi></math> 的頂點是 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>C</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>。</span>求 <math displaystyle=\"true\"><mi>△</mi><mi>A</mi><mi>B</mi><mi>C</mi></math> 的面積。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>3</mn><msqrt><mrow><mn>2</mn></mrow></msqrt></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>9</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "9",
   "<math displaystyle=\"true\"><mfrac><mrow><mn>9</mn><msqrt><mrow><mn>2</mn></mrow></msqrt></mrow><mrow><mn>2</mn></mrow></mfrac></math>"
  ],
  "a": "B",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>A</mi><mi>B</mi></mrow><mo stretchy=\"true\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>A</mi><mi>C</mi></mrow><mo stretchy=\"true\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>，</span>內積是 <span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mo>+</mo><mn>2</mn><mo>−</mo><mn>4</mn><mo>=</mo><mn>0</mn></math>，</span>所以 <span class=\"nb\"><math displaystyle=\"true\"><mi>∠</mi><mi>A</mi><mo>=</mo><mn>90</mn><mo>°</mo></math>。</span></p><p>兩股都是 3，面積 <math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo>×</mo><mn>3</mn><mo>×</mo><mn>3</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>9</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>。</span></p>"
 },
 "sv-35": {
  "kind": "multi",
  "q": "<p>正立方體 <math displaystyle=\"true\"><mi>A</mi><mi>B</mi><mi>C</mi><mi>D</mi></math>－<math displaystyle=\"true\"><mi>E</mi><mi>F</mi><mi>G</mi><mi>H</mi></math> 中，下列哪些內積是 0？</p><div class=\"sim plain\" data-sim=\"qcube\"></div>",
  "op": [
   "<math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>A</mi><mi>B</mi></mrow><mo stretchy=\"true\">→</mo></mover><mo>•</mo><mover accent=\"true\"><mrow><mi>C</mi><mi>G</mi></mrow><mo stretchy=\"true\">→</mo></mover></math>",
   "<math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>A</mi><mi>C</mi></mrow><mo stretchy=\"true\">→</mo></mover><mo>•</mo><mover accent=\"true\"><mrow><mi>B</mi><mi>D</mi></mrow><mo stretchy=\"true\">→</mo></mover></math>",
   "<math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>A</mi><mi>C</mi></mrow><mo stretchy=\"true\">→</mo></mover><mo>•</mo><mover accent=\"true\"><mrow><mi>A</mi><mi>F</mi></mrow><mo stretchy=\"true\">→</mo></mover></math>",
   "<math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>A</mi><mi>G</mi></mrow><mo stretchy=\"true\">→</mo></mover><mo>•</mo><mover accent=\"true\"><mrow><mi>B</mi><mi>D</mi></mrow><mo stretchy=\"true\">→</mo></mover></math>",
   "<math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>A</mi><mi>G</mi></mrow><mo stretchy=\"true\">→</mo></mover><mo>•</mo><mover accent=\"true\"><mrow><mi>B</mi><mi>C</mi></mrow><mo stretchy=\"true\">→</mo></mover></math>"
  ],
  "a": "ABD",
  "sol": "<p>令 <math displaystyle=\"true\"><mi>A</mi></math> 是原點，邊長是 1，<span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>A</mi><mi>B</mi></mrow><mo stretchy=\"true\">→</mo></mover></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>A</mi><mi>D</mi></mrow><mo stretchy=\"true\">→</mo></mover></math>、</span><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>A</mi><mi>E</mi></mrow><mo stretchy=\"true\">→</mo></mover></math> 分別是三個坐標軸的方向。</p><p>A：<span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>•</mo><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></math>。</span>B：<span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>•</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></math>。</span>D：<span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>•</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></math>。</span></p><p>C：<span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>•</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>1</mn></math>。</span>E：<span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>•</mo><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>1</mn></math>。</span></p>"
 },
 "sv-36": {
  "kind": "single",
  "q": "<p>求 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>5</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math> 在 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 上的正射影。</p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>6</mn><mo>,</mo><mn>6</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>4</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "D",
  "sol": "<p><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>•</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mn>2</mn><mo>+</mo><mn>10</mn><mo>−</mo><mn>3</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>9</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><msup><mrow><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><mn>9</mn></math>。</span></p><p>正射影 <math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>9</mn></mrow><mrow><mn>9</mn></mrow></mfrac><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>。</span><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>4</mn><mo stretchy=\"false\">)</mo></math> 是垂直的部分。</p>"
 },
 "sv-37": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>=</mo><mn>6</mn></math>，</span><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 和 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 的夾角是 120°。<math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 在 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 上的正射影，長度和方向是哪一個？</p>",
  "op": [
   "長 3，和 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 同方向",
   "長 3，和 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 反方向",
   "長 <span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></math>，</span>和 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 同方向",
   "長 <span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></math>，</span>和 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 反方向"
  ],
  "a": "B",
  "sol": "<p>長度 <math displaystyle=\"true\"><mo>=</mo><mn>6</mn><mo>×</mo><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi mathvariant=\"normal\">cos</mi><mspace width=\".17em\"></mspace><mn>120</mn><mo>°</mo><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>3</mn></math>。</span></p><p>夾角是鈍角，正射影和 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 反方向。</p>"
 },
 "sv-38": {
  "kind": "single",
  "q": "<p>把 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>4</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math> 分解成平行 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 和垂直 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 的兩個向量，求垂直的那一個。</p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "C",
  "sol": "<p>平行的部分是 <math displaystyle=\"true\"><mfrac><mrow><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>•</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover></mrow><mrow><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><msup><mrow><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mfrac><mrow><mn>6</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>。</span></p><p>垂直的部分是 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>4</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo><mo>−</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>，</span>和 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 的內積是 0。</p>"
 },
 "sv-39": {
  "kind": "single",
  "q": "<p>實數 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi></math>、</span><math displaystyle=\"true\"><mi>z</mi></math> 滿足 <span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mi>x</mi><mo>−</mo><mi>y</mi><mo>+</mo><mn>2</mn><mi>z</mi><mo>=</mo><mn>12</mn></math>，</span>求 <math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mi>y</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mi>z</mi></mrow><mrow><mn>2</mn></mrow></msup></math> 的最小值。</p>",
  "op": [
   "4",
   "9",
   "16",
   "144"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mi>y</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mi>z</mi></mrow><mrow><mn>2</mn></mrow></msup><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><msup><mrow><mn>2</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>2</mn></mrow><mrow><mn>2</mn></mrow></msup><mo stretchy=\"false\">)</mo></math> <span class=\"nb\"><math displaystyle=\"true\"><mo>≥</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mi>x</mi><mo>−</mo><mi>y</mi><mo>+</mo><mn>2</mn><mi>z</mi><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><mn>144</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mi>y</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mi>z</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>≥</mo><mfrac><mrow><mn>144</mn></mrow><mrow><mn>9</mn></mrow></mfrac><mo>=</mo><mn>16</mn></math>。</span></p><p><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mi>x</mi><mo>,</mo><mi>y</mi><mo>,</mo><mi>z</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>4</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math> 時等號成立，所以最小值是 16。</p>"
 },
 "sv-40": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>n</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>u</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>=</mo><mn>5</mn></math>，</span>求 <math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>u</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>•</mo><mover accent=\"true\"><mrow><mi>n</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 的最大值。</p>",
  "op": [
   "5",
   "8",
   "15",
   "45"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>n</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>=</mo><msqrt><mrow><mn>1</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>4</mn></mrow></msqrt></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>3</mn></math>。</span></p><p>兩個向量同方向時內積最大，最大值是 <span class=\"nb\"><math displaystyle=\"true\"><mn>5</mn><mo>×</mo><mn>3</mn><mo>=</mo><mn>15</mn></math>。</span></p>"
 },
 "sv-41": {
  "kind": "single",
  "q": "<p>實數 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>y</mi></math>、</span><math displaystyle=\"true\"><mi>z</mi></math> 滿足 <span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>x</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mi>y</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mi>z</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><mn>14</mn></math>。</span><math displaystyle=\"true\"><mi>x</mi><mo>+</mo><mn>2</mn><mi>y</mi><mo>+</mo><mn>3</mn><mi>z</mi></math> 有最大值時，<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mi>x</mi><mo>,</mo><mi>y</mi><mo>,</mo><mi>z</mi><mo stretchy=\"false\">)</mo></math> 是哪一個？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mfrac><mrow><mn>14</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>,</mo><mfrac><mrow><mn>14</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>,</mo><mfrac><mrow><mn>14</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "C",
  "sol": "<p>等號成立時，<span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mi>x</mi><mo>,</mo><mi>y</mi><mo>,</mo><mi>z</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>t</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><msup><mrow><mi>t</mi></mrow><mrow><mn>2</mn></mrow></msup><mo stretchy=\"false\">(</mo><mn>1</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>9</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>14</mn></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mi>t</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">±</mo><mn>1</mn></math>。</span>取 <math displaystyle=\"true\"><mi>t</mi><mo>=</mo><mn>1</mn></math> 得到最大值 14，<math displaystyle=\"true\"><mi>t</mi><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn></math> 則是最小值 <span class=\"nb\"><math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>14</mn></math>。</span></p>"
 },
 "sv-42": {
  "kind": "single",
  "q": "<p>求 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>×</mo><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>。</span></p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>6</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "B",
  "sol": "<p>第 1 個分量 <span class=\"nb\"><math displaystyle=\"true\"><mn>0</mn><mo>×</mo><mn>3</mn><mo>−</mo><mn>2</mn><mo>×</mo><mn>1</mn><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn></math>。</span></p><p>第 2 個分量 <span class=\"nb\"><math displaystyle=\"true\"><mn>2</mn><mo>×</mo><mn>0</mn><mo>−</mo><mn>1</mn><mo>×</mo><mn>3</mn><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>3</mn></math>。</span></p><p>第 3 個分量 <span class=\"nb\"><math displaystyle=\"true\"><mn>1</mn><mo>×</mo><mn>1</mn><mo>−</mo><mn>0</mn><mo>×</mo><mn>0</mn><mo>=</mo><mn>1</mn></math>。</span>檢查：和兩個向量的內積都是 0。</p>"
 },
 "sv-43": {
  "kind": "multi",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover></math>、</span><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 是兩個不平行的空間向量，夾角是 <span class=\"nb\"><math displaystyle=\"true\"><mi>θ</mi></math>。</span>下列敘述哪些正確？</p>",
  "op": [
   "<math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>×</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mo stretchy=\"false\">(</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>×</mo><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>•</mo><mo stretchy=\"false\">(</mo><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>×</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></math>",
   "<math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>×</mo><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 是零向量",
   "<math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>×</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover></math> 是一個數",
   "<math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>×</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>=</mo><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi mathvariant=\"normal\">cos</mi><mspace width=\".17em\"></mspace><mi>θ</mi></math>"
  ],
  "a": "ABC",
  "sol": "<p>D 錯：外積是向量，內積才是一個數。</p><p>E 錯：外積的長度是 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mi mathvariant=\"normal\">sin</mi><mspace width=\".17em\"></mspace><mi>θ</mi></math>。</span></p>"
 },
 "sv-44": {
  "kind": "single",
  "q": "<p>下列哪一個向量，同時和 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>、</span><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 垂直？</p>",
  "op": [
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>",
   "<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>"
  ],
  "a": "D",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>×</mo><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>。</span></p><p>和它平行的向量都可以，<math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math> 是它的 2 倍。</p>"
 },
 "sv-45": {
  "kind": "single",
  "q": "<p>求 <span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>、</span><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>2</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 所張成的平行四邊形面積。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>9</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>",
   "6",
   "9",
   "81"
  ],
  "a": "C",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>×</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>6</mn><mo>,</mo><mn>3</mn><mo>,</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>6</mn><mo stretchy=\"false\">)</mo></math>，</span>長度是 <span class=\"nb\"><math displaystyle=\"true\"><msqrt><mrow><mn>36</mn><mo>+</mo><mn>9</mn><mo>+</mo><mn>36</mn></mrow></msqrt><mo>=</mo><mn>9</mn></math>。</span></p><p>也可以先發現內積是 0，圖形是邊長 3 的正方形，面積是 9。</p>"
 },
 "sv-46": {
  "kind": "single",
  "q": "<p>求以 <span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>、</span><math displaystyle=\"true\"><mi>C</mi><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math> 為頂點的三角形面積。</p>",
  "op": [
   "<math displaystyle=\"true\"><msqrt><mrow><mn>6</mn></mrow></msqrt></math>",
   "<math displaystyle=\"true\"><mn>2</mn><msqrt><mrow><mn>6</mn></mrow></msqrt></math>",
   "3",
   "<math displaystyle=\"true\"><msqrt><mrow><mn>5</mn></mrow></msqrt></math>"
  ],
  "a": "A",
  "sol": "<p><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>A</mi><mi>B</mi></mrow><mo stretchy=\"true\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>，</span><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>A</mi><mi>C</mi></mrow><mo stretchy=\"true\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>，</span>外積是 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>4</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math>。</span></p><p>外積的長度是 <span class=\"nb\"><math displaystyle=\"true\"><msqrt><mrow><mn>24</mn></mrow></msqrt><mo>=</mo><mn>2</mn><msqrt><mrow><mn>6</mn></mrow></msqrt></math>，</span>三角形面積是一半，等於 <span class=\"nb\"><math displaystyle=\"true\"><msqrt><mrow><mn>6</mn></mrow></msqrt></math>。</span></p>"
 },
 "sv-47": {
  "kind": "single",
  "q": "<p>已知 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>=</mo><mn>4</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>=</mo><mn>5</mn></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>•</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mn>12</mn></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>×</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo></math>。</span></p>",
  "op": [
   "8",
   "12",
   "16",
   "20"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mi mathvariant=\"normal\">cos</mi><mspace width=\".17em\"></mspace><mi>θ</mi><mo>=</mo><mfrac><mrow><mn>12</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>，</span>所以 <span class=\"nb\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">sin</mi><mspace width=\".17em\"></mspace><mi>θ</mi><mo>=</mo><mfrac><mrow><mn>4</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math>。</span></p><p><math displaystyle=\"true\"><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>×</mo><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo stretchy=\"false\" lspace=\"0\" rspace=\".06em\">|</mo><mo>=</mo><mn>4</mn><mo>×</mo><mn>5</mn><mo>×</mo><mfrac><mrow><mn>4</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>16</mn></math>。</span></p>"
 },
 "sv-48": {
  "kind": "single",
  "q": "<p>求行列式 <math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">|</mo><mtable><mtr><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>3</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>4</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">|</mo></mrow></math> 的值。</p>",
  "op": [
   "12",
   "16",
   "20",
   "24"
  ],
  "a": "B",
  "sol": "<p>依第一列展開：<math displaystyle=\"true\"><mn>2</mn><mo>×</mo><mo stretchy=\"false\">(</mo><mn>3</mn><mo>×</mo><mn>4</mn><mo>−</mo><mn>2</mn><mo>×</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> <math displaystyle=\"true\"><mo form=\"prefix\" lspace=\"0\" rspace=\"0\">−</mo><mn>1</mn><mo>×</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>×</mo><mn>4</mn><mo>−</mo><mn>2</mn><mo>×</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mn>0</mn><mo>=</mo><mn>20</mn><mo>−</mo><mn>4</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>16</mn></math>。</span></p>"
 },
 "sv-49": {
  "kind": "multi",
  "q": "<p>關於三階行列式，下列敘述哪些正確？</p>",
  "op": [
   "兩列對調，值會變號",
   "有兩列成比例，值是 0",
   "每一列都乘以 2，值變成 2 倍",
   "行和列互換，值不變",
   "有一列全部是 0，值是 0"
  ],
  "a": "ABDE",
  "sol": "<p>C 錯：每一列各提出一個 2，值變成 <math displaystyle=\"true\"><msup><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></msup><mo>=</mo><mn>8</mn></math> 倍。</p><p>用體積來想：三個稜長都變成 2 倍，體積會變成 8 倍。</p>"
 },
 "sv-50": {
  "kind": "single",
  "q": "<p>已知 <span class=\"nb\"><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">|</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mi>x</mi></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>3</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">|</mo></mrow><mo>=</mo><mn>0</mn></math>，</span>求 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi></math>。</span></p>",
  "op": [
   "−1",
   "0",
   "1",
   "2"
  ],
  "a": "C",
  "sol": "<p>依第一列展開：<math displaystyle=\"true\"><mn>1</mn><mo>×</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mn>3</mn><mo stretchy=\"false\">)</mo><mo>−</mo><mi>x</mi><mo stretchy=\"false\">(</mo><mn>0</mn><mo>−</mo><mn>6</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mn>2</mn><mo>×</mo><mo stretchy=\"false\">(</mo><mn>0</mn><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math> <span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>6</mn><mi>x</mi><mo>−</mo><mn>6</mn></math>。</span></p><p><span class=\"nb\"><math displaystyle=\"true\"><mn>6</mn><mi>x</mi><mo>−</mo><mn>6</mn><mo>=</mo><mn>0</mn></math>，</span>得 <span class=\"nb\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mn>1</mn></math>。</span></p>"
 },
 "sv-51": {
  "kind": "single",
  "q": "<p>求 <span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>a</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>b</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>3</mn><mo stretchy=\"false\">)</mo></math>、</span><math displaystyle=\"true\"><mover accent=\"true\"><mrow><mi>c</mi></mrow><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 所張成的平行六面體體積。</p>",
  "op": [
   "<math displaystyle=\"true\"><mfrac><mrow><mn>7</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math>",
   "5",
   "7",
   "14"
  ],
  "a": "C",
  "sol": "<p><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">|</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>3</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">|</mo></mrow></math> <math displaystyle=\"true\"><mo>=</mo><mn>1</mn><mo>×</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>−</mo><mn>2</mn><mo>×</mo><mo stretchy=\"false\">(</mo><mn>0</mn><mo>−</mo><mn>3</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mn>0</mn></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>7</mn></math>，</span>體積是 7。</p>"
 },
 "sv-52": {
  "kind": "single",
  "q": "<p>四面體的頂點是 <span class=\"nb\"><math displaystyle=\"true\"><mi>O</mi><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>A</mi><mo stretchy=\"false\">(</mo><mn>3</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>B</mi><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>4</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mi>C</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>5</mn><mo stretchy=\"false\">)</mo></math>，</span>求體積。</p>",
  "op": [
   "10",
   "20",
   "30",
   "60"
  ],
  "a": "A",
  "sol": "<p>三個向量的行列式值是 <span class=\"nb\"><math displaystyle=\"true\"><mn>3</mn><mo>×</mo><mn>4</mn><mo>×</mo><mn>5</mn><mo>=</mo><mn>60</mn></math>。</span></p><p>四面體是平行六面體的 <span class=\"nb\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math>，</span>體積是 10。</p>"
 },
 "sv-53": {
  "kind": "single",
  "q": "<p><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></math>、</span><span class=\"nb\"><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math>、</span><math displaystyle=\"true\"><mo stretchy=\"false\">(</mo><mn>2</mn><mo>,</mo><mi>k</mi><mo>,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></math> 三個向量的始點都在原點，而且在同一個平面上，求 <span class=\"nb\"><math displaystyle=\"true\"><mi>k</mi></math>。</span></p>",
  "op": [
   "1",
   "2",
   "−3",
   "3"
  ],
  "a": "D",
  "sol": "<p>共平面時，行列式的值是 0。</p><p><math displaystyle=\"true\"><mrow><mo stretchy=\"true\" fence=\"true\">|</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mi>k</mi></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo stretchy=\"true\" fence=\"true\">|</mo></mrow></math> <math displaystyle=\"true\"><mo>=</mo><mn>1</mn><mo>×</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>k</mi><mo stretchy=\"false\">)</mo><mo>−</mo><mn>1</mn><mo>×</mo><mo stretchy=\"false\">(</mo><mn>0</mn><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo></math><wbr><span class=\"nb\"><math displaystyle=\"true\"><mo>=</mo><mn>3</mn><mo>−</mo><mi>k</mi></math>，</span>得 <span class=\"nb\"><math displaystyle=\"true\"><mi>k</mi><mo>=</mo><mn>3</mn></math>。</span></p>"
 }
};
