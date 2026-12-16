
(function () {
   const { $, sample, shuffle, numOpts } = Engine;
   const { naira } = MtLib;

   const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

   const ITEMS = [
       ['Exercise book', 250, '📓'],
       ['Pencil', 50, '✏️'],
       ['Biscuits', 150, '🍪'],
       ['Bread', 700, '🍞'],
       ['Orange juice', 400, '🧃'],
       ['Football', 2500, '⚽'],
       ['Ruler', 100, '📏'],
       ['Eraser', 50, '🧽'],
       ['Rice (1 cup)', 300, '🍚'],
       ['Water', 200, '💧']
   ];

   const MONEY = [1000, 500, 200, 100, 50, 20, 10];
   const PAY = [100, 200, 500, 1000, 2000, 5000];
   const NAMES = ['Amina', 'Tunde', 'Chidi', 'Ngozi', 'Musa', 'Bola'];

   const pane = document.getElementById('pane');
   const bar = document.getElementById('tabs');

   const quiz = (b, q, t) => Engine.choiceRound(b, q, t);
   const fill = (b, i) => Engine.fillIn(b, i);

   const T = {
       Learn: learn,
       'Count money': count,
       'Shop and change': shop,
       Practice: practice
   };

   Object.entries(T).forEach(([k, f], i) => {
       const b = $('button', '', k);

       b.setAttribute('role', 'tab');

       b.onclick = () => {
           [...bar.children].forEach(x =>
               x.setAttribute('aria-selected', x === b)
           );

           pane.innerHTML = '';
           f(pane);
       };

       bar.append(b);

       if (!i) b.click();
   });


   /* =========================
      LEARN
   ========================= */

   function learn(p) {
       p.innerHTML = `
           <h2>Naira and kobo</h2>

           <p>
               Nigerian money is the <b>naira (₦)</b>.
               Small amounts are <b>kobo (k)</b>.
               <b>100 kobo = ₦1</b>.
           </p>

           <p>
               Amounts you will often meet: ₦10, ₦20, ₦50,
               ₦100, ₦200, ₦500 and ₦1,000.
               Note and coin designs can change over time,
               so ask your teacher to show you the ones in use today.
               The maths stays the same.
           </p>

           <h3>Key ideas</h3>

           <ul>
               <li>
                   <b>Total</b> (add): how much altogether.
               </li>

               <li>
                   <b>Change</b> (subtract): the amount paid minus the price.
                   Paid ₦1,000 for a ₦500 book:
                   ₦1,000 − ₦500 = ₦500 change.
               </li>

               <li>
                   <b>Cheaper</b> means the smaller price.
               </li>
           </ul>

           <h3>Check your understanding</h3>
           <div id="q"></div>
       `;

       quiz(
           p.querySelector('#q'),

           Array.from({ length: 5 }, () => {
               const n = R(1, 9) * 100;

               return {
                   q: `${n} kobo = ₦?`,
                   options: Engine.numOpts(
                       n / 100,
                       [n / 10, n * 10]
                   ).map(String),
                   a: String(n / 100),
                   why: 'Divide kobo by 100 to get naira.'
               };
           }),

           'Kobo and naira'
       );
   }


   /* =========================
      COUNT MONEY
   ========================= */

   function count(p) {
       p.innerHTML = `
           <h2>💰 Count the money</h2>
           <p>Add up the notes and coins to find the total.</p>
           <div id="count-questions"></div>
       `;

       const box = p.querySelector('#count-questions');

       fill(
           box,

           Array.from({ length: 5 }, () => {
               const c = Array.from(
                   { length: R(3, 5) },
                   () => sample(MONEY, 1)[0]
               ).sort((a, b) => b - a);

               return {
                   q: c.map(naira).join(' + '),
                   a: c.reduce((x, y) => x + y, 0)
               };
           })
       );
   }


   /* =========================
      SHOP AND CHANGE
   ========================= */

   function shop(p) {

       p.innerHTML = `
           <h2>🛍️ Welcome to My Shop!</h2>

           <p>
               Tap the items you want to buy.
               You can choose more than one of each item.
               Then select how much you want to pay.
           </p>

           <div class="grid" id="it"></div>

           <div class="panel shop-summary" id="o" aria-live="polite"></div>

           <h3>🧠 Shopping task</h3>

           <div id="t"></div>
       `;


       // SHOPPING ITEMS

       const quantities = {};
       const g = p.querySelector('#it');

       ITEMS.forEach((x, i) => {

           quantities[i] = 0;

           const b = $('div', 'tile');

           b.innerHTML = `
               <div class="item-name">
                   <span>${x[2]} ${x[0]}</span>
               </div>

               <small>${naira(x[1])} each</small>

               <div class="quantity-controls">

                   <button type="button"
                       class="qty-minus"
                       aria-label="Remove one ${x[0]}">
                       −
                   </button>

                   <span class="qty">0</span>

                   <button type="button"
                       class="qty-plus"
                       aria-label="Add one ${x[0]}">
                       +
                   </button>

               </div>
           `;

           b.querySelector('.qty-minus').onclick = () => {
               quantities[i] = Math.max(0, quantities[i] - 1);
               show();
           };

           b.querySelector('.qty-plus').onclick = () => {
               quantities[i]++;
               show();
           };

           g.append(b);
       });


       // SHOPPING SUMMARY

       const o = p.querySelector('#o');

       o.innerHTML = `
           <h3>🛒 Your Shopping Basket</h3>

           <div id="receipt">
               <p>Your basket is empty.</p>
           </div>

           <div class="shop-total" id="tt">
               Total: ₦0
           </div>

           <label for="pay">
               <b>How much will you pay?</b>
           </label>

           <select id="pay">
               ${PAY.map(v =>
                   `<option value="${v}">${naira(v)}</option>`
               ).join('')}
           </select>

           <div class="big-q" id="ch">
               Choose something to buy.
           </div>

           <button type="button" class="btn alt" id="clear">
               Clear basket
           </button>
       `;


       o.querySelector('#pay').onchange = show;


       // CLEAR BASKET

       o.querySelector('#clear').onclick = () => {
           ITEMS.forEach((x, i) => {
               quantities[i] = 0;
           });

           show();
       };


       // UPDATE SHOPPING BASKET

       function show() {

           const tot = ITEMS.reduce(
               (s, x, i) => s + quantities[i] * x[1],
               0
           );

           const pay = Number(o.querySelector('#pay').value);


           // UPDATE QUANTITY DISPLAYS

           [...g.children].forEach((b, i) => {

               b.querySelector('.qty').textContent = quantities[i];

               b.classList.toggle(
                   'on',
                   quantities[i] > 0
               );
           });


           // UPDATE RECEIPT

           const receipt = o.querySelector('#receipt');

           const selected = ITEMS
               .map((x, i) => ({
                   item: x,
                   quantity: quantities[i]
               }))
               .filter(x => x.quantity > 0);


           if (!selected.length) {

               receipt.innerHTML = '<p>Your basket is empty.</p>';

           } else {

               receipt.innerHTML = selected.map(x => `
                   <div class="receipt-item">

                       <span>
                           ${x.item[2]} ${x.item[0]}
                           × ${x.quantity}
                       </span>

                       <b>
                           ${naira(x.item[1] * x.quantity)}
                       </b>

                   </div>
               `).join('');
           }


           // UPDATE TOTAL

           o.querySelector('#tt').textContent =
               `Total: ${naira(tot)}`;


           // CALCULATE CHANGE

           const change = o.querySelector('#ch');

           if (!tot) {

               change.textContent = 'Choose something to buy.';

           } else if (pay < tot) {

               change.textContent =
                   `Not enough money! You need ${naira(tot - pay)} more.`;

           } else {

               change.textContent =
                   `Your change is ${naira(pay - tot)} 🎉`;
           }
       }


       show();


       /* =========================
          SHOPPING WORD PROBLEMS
       ========================= */

       const task = () => {

           const t = p.querySelector('#t');

           const w = sample(ITEMS, 2);

           const total = w[0][1] + w[1][1];

           const pay = PAY.find(
               v => v >= total && v - total <= 3000
           ) || PAY.find(v => v >= total);

           const n = sample(NAMES, 1)[0];


           t.innerHTML = `
               <div class="shopping-question">

                   <p>
                       ${n} buys ${w[0][2]} ${w[0][0]}
                       (${naira(w[0][1])}) and
                       ${w[1][2]} ${w[1][0]}
                       (${naira(w[1][1])}).

                       ${n} pays with ${naira(pay)}.
                   </p>

                   <div id="shopping-answers"></div>

               </div>

               <button type="button" class="btn alt" id="new-task">
                   🔄 New task
               </button>
           `;


           // GET THE EXACT ANSWER CONTAINER

           const answerBox = t.querySelector('#shopping-answers');


           // DISPLAY SHOPPING QUESTIONS

           fill(answerBox, [
               {
                   q: 'What is the total cost in naira?',
                   a: total,
                   noeq: false
               },

               {
                   q: 'How much change should be returned?',
                   a: pay - total,
                   noeq: false
               }
           ]);


           // GENERATE A NEW TASK

           t.querySelector('#new-task').onclick = task;
       };


       task();
   }


   /* =========================
      PRACTICE
   ========================= */

   function practice(p) {

       p.innerHTML = `
           <h2>✏️ Money Practice</h2>

           <p>Choose an activity to practise your money skills.</p>

           <button class="btn" data-g="a">Add money</button>
           <button class="btn" data-g="s">Subtract money</button>
           <button class="btn" data-g="c">Find the change</button>
           <button class="btn" data-g="k">Naira and kobo</button>
           <button class="btn" data-g="p">Which is cheaper?</button>
           <button class="btn" data-g="w">Word problems</button>

           <div class="panel" id="g">
               Choose an activity.
           </div>
       `;

       const g = p.querySelector('#g');

       const amt = () => R(2, 60) * 50;


       const run = {

           // ADD MONEY

           a: () => fill(
               g,

               Array.from({ length: 6 }, () => {
                   const x = amt();
                   const y = amt();

                   return {
                       q: `${naira(x)} + ${naira(y)}`,
                       a: x + y
                   };
               })
           ),


           // SUBTRACT MONEY

           s: () => fill(
               g,

               Array.from({ length: 6 }, () => {
                   const x = R(10, 80) * 50;
                   const y = R(2, x / 50 - 1) * 50;

                   return {
                       q: `${naira(x)} − ${naira(y)}`,
                       a: x - y
                   };
               })
           ),


           // FIND CHANGE

           c: () => fill(
               g,

               Array.from({ length: 6 }, () => {
                   const c = R(1, 40) * 50;

                   const paid = PAY.find(v => v > c);

                   return {
                       q: `Paid ${naira(paid)} for something costing ${naira(c)}. Change`,
                       a: paid - c
                   };
               })
           ),


           // NAIRA AND KOBO

           k: () => fill(
               g,

               Array.from({ length: 6 }, (_, j) => {

                   if (j % 2) {

                       const n = R(2, 9) * 100;

                       return {
                           q: `${n} kobo in naira`,
                           a: n / 100
                       };

                   } else {

                       const n = R(2, 9);

                       return {
                           q: `₦${n} in kobo`,
                           a: n * 100
                       };
                   }
               })
           ),


           // WHICH IS CHEAPER?

           p: () => quiz(
               g,

               Array.from({ length: 6 }, () => {

                   const a = sample(ITEMS, 2);

                   const x = a[0][1];
                   const y = a[1][1];

                   const cheap = x < y ? a[0] : a[1];

                   return {
                       q: `${a[0][2]} ${a[0][0]} costs ${naira(x)}. ${a[1][2]} ${a[1][0]} costs ${naira(y)}. Which is cheaper?`,

                       options: [a[0][0], a[1][0]],

                       a: cheap[0],

                       why: `${naira(Math.min(x, y))} is less than ${naira(Math.max(x, y))}.`
                   };
               }),

               'Compare prices'
           ),


           // WORD PROBLEMS

           w: () => fill(
               g,

               Array.from({ length: 5 }, (_, j) => {

                   const n = sample(NAMES, 1)[0];
                   const it = sample(ITEMS, 1)[0];
                   const k = R(2, 5);

                   if (j % 3 === 0) {

                       return {
                           q: `${n} buys ${k} ${it[0]} at ${naira(it[1])} each. How much does ${n} pay (in naira)?`,
                           a: k * it[1],
                           noeq: true
                       };
                   }


                   if (j % 3 === 1) {

                       const total = it[1] * k;

                       const paid = PAY.find(v => v > total);

                       return {
                           q: `${n} buys ${k} ${it[0]} at ${naira(it[1])} each and pays ${naira(paid)}. What is the change (in naira)?`,
                           a: paid - total,
                           noeq: true
                       };
                   }


                   const total = it[1] * k;

                   return {
                       q: `${k} ${it[0]} cost ${naira(total)} altogether. What is the price of one (in naira)?`,
                       a: it[1],
                       noeq: true
                   };
               })
           )
       };


       // ACTIVITY BUTTONS

       p.querySelectorAll('[data-g]').forEach(b => {

           b.onclick = () => {
               run[b.dataset.g]();
           };
       });
   }

})();
