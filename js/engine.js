
// ============================================
// RUBY MATHS LEARNING CENTRE
// REUSABLE GAME ENGINE + RUBY MASCOT
// ============================================

const Engine = (() => {

    // ========================================
    // BASIC HELPERS
    // ========================================

    const $ = (tag, cls, html) => {
        const el = document.createElement(tag);

        if (cls) el.className = cls;
        if (html != null) el.innerHTML = html;

        return el;
    };

    const shuffle = arr => {
        arr = [...arr];

        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }

        return arr;
    };

    const sample = (arr, n) => shuffle(arr).slice(0, n);

    // ========================================
    // ENCOURAGEMENT MESSAGES
    // ========================================

    const encourage = p =>
        p === 100
            ? 'Perfect! Brilliant work!'
            : p >= 70
                ? 'Well done! Almost there.'
                : p >= 40
                    ? 'Good effort! Practise again and you will improve.'
                    : 'Keep trying. Every try makes you stronger!';

    // ========================================
    // RUBY THE FOX — MASCOT REACTIONS
    // ========================================

    function react(type) {
        const mascot = window.RubyMascot;

        if (
            mascot &&
            typeof mascot[type] === 'function'
        ) {
            mascot[type]();
        }
    }

    // ========================================
    // REACTION AFTER ANSWER CHECKING
    // ========================================

    function reactToScore(correct, total) {
        if (total <= 0) return;

        if (correct === total) {
            react('correct');
        } else if (correct > 0) {
            react('correct');
        } else {
            react('encourage');
        }
    }

    // ========================================
    // FILL-IN-THE-ANSWER GAME
    // ========================================

    function fillIn(box, items) {

        box.innerHTML = '';

        const rows = items.map(it => {

            const row = $('div', 'row');

            const id = 'f' + Math.random()
                .toString(36)
                .slice(2);

            row.innerHTML = `
                <label for="${id}">
                    ${it.q}${it.noeq ? '' : ' ='}
                </label>

                <input
                    class="ans"
                    id="${id}"
                    inputmode="${it.dec ? 'decimal' : 'numeric'}"
                    autocomplete="off"
                >

                <span class="mark" aria-live="polite"></span>
            `;

            box.append(row);

            return {
                r: row,
                it,
                inp: row.querySelector('input'),
                m: row.querySelector('.mark')
            };
        });

        const out = $('div', 'score');

        out.setAttribute('aria-live', 'polite');

        const chk = $('button', 'btn', 'Check my answers');
        const again = $('button', 'btn alt', 'Try again');

        box.append(chk, again, out);

        // CHECK ANSWERS

        chk.onclick = () => {

            let correct = 0;

            rows.forEach(x => {

                const value = x.inp.value.trim() === ''
                    ? NaN
                    : Number(x.inp.value);

                const good = value === Number(x.it.a);

                if (good) correct++;

                x.r.className = 'row ' + (good ? 'ok' : 'bad');

                x.inp.disabled = true;

                x.m.textContent = good
                    ? '✓ Correct'
                    : `✗ Correct answer: ${x.it.a}`;

                if (x.it.steps) {

                    const details = document.createElement('div');

                    details.textContent = 'Solution: ' + x.it.steps;

                    x.m.append(details);
                }
            });

            const percent = Math.round(
                correct / rows.length * 100
            );

            out.innerHTML = `
                Score: ${correct} / ${rows.length}
                · Correct: ${correct}
                · Incorrect: ${rows.length - correct}
                <br>
                ${encourage(percent)}
            `;

            // RUBY REACTS AFTER CHECKING
            reactToScore(correct, rows.length);

            chk.disabled = true;
        };

        // RESTART

        again.onclick = () => {
            fillIn(box, items);
            react('thinking');
        };
    }

    // ========================================
    // MATCHING GAME
    // ========================================

    function match(box, items) {

        box.innerHTML = '';

        let selected = null;
        let right = 0;
        let tries = 0;

        const questions = $('div');
        const chips = $('div', 'chips');
        const msg = $('div', 'msg');
        const score = $('div', 'score');

        const restart = $('button', 'btn alt', 'Restart game');

        msg.setAttribute('aria-live', 'polite');

        box.append(
            $('p', '', 'Drag an answer to its question, or tap an answer and then tap a box.'),
            questions,
            chips,
            msg,
            score,
            restart
        );

        const updateScore = () => {
            score.textContent =
                `Matched: ${right} / ${items.length} · Attempts: ${tries}`;
        };

        // PLACE AN ANSWER

        function place(slot, chip) {

            if (slot.classList.contains('done') || !chip) return;

            tries++;

            if (chip.dataset.v === String(slot.dataset.a)) {

                slot.textContent = chip.dataset.v;
                slot.classList.add('done');

                chip.remove();

                right++;

                msg.textContent = '✓ Correct match!';

                // RUBY CELEBRATES A CORRECT MATCH
                react('correct');

                if (right === items.length) {

                    msg.textContent =
                        `✓ All matched in ${tries} attempts. ${
                            tries === items.length
                                ? 'Perfect!'
                                : 'Well done!'
                        }`;

                    // RUBY CELEBRATES GAME COMPLETION
                    react('correct');
                }

            } else {

                msg.textContent = '✗ Not that one. Try another answer.';

                // RUBY ENCOURAGES THE STUDENT
                react('encourage');
            }

            if (selected) {
                selected.classList.remove('sel');
                selected = null;
            }

            updateScore();
        }

        // CREATE QUESTION SLOTS

        items.forEach(it => {

            const row = $('div', 'row');

            const slot = $('span', 'slot', '?');

            slot.dataset.a = it.a;

            slot.tabIndex = 0;

            slot.setAttribute('role', 'button');

            slot.setAttribute(
                'aria-label',
                'Answer box for ' + it.q
            );

            slot.onclick = () => place(slot, selected);

            slot.onkeydown = e => {

                if (e.key === 'Enter' || e.key === ' ') {

                    e.preventDefault();

                    place(slot, selected);
                }
            };

            // DRAG AND DROP

            slot.ondragover = e => {
                e.preventDefault();
                slot.classList.add('over');
            };

            slot.ondragleave = () => {
                slot.classList.remove('over');
            };

            slot.ondrop = e => {

                e.preventDefault();

                slot.classList.remove('over');

                const value = e.dataTransfer.getData('text');

                const chip = [...chips.children]
                    .find(c => c.dataset.v === value);

                place(slot, chip);
            };

            row.append(
                document.createTextNode(it.q + ' = '),
                slot
            );

            questions.append(row);
        });

        // CREATE ANSWER CHIPS

        shuffle(items.map(i => i.a)).forEach(value => {

            const chip = $('button', 'chip', value);

            chip.dataset.v = value;

            chip.draggable = true;

            chip.ondragstart = e => {
                e.dataTransfer.setData('text', value);
            };

            chip.onclick = () => {

                if (selected) {
                    selected.classList.remove('sel');
                }

                selected = chip;

                chip.classList.add('sel');
            };

            chips.append(chip);
        });

        // RESTART GAME

        restart.onclick = () => {
            match(box, items);
            react('thinking');
        };

        updateScore();
    }

    // ========================================
    // MULTIPLE-CHOICE GAME
    // ========================================

    function choiceRound(box, questions, title, onDone) {

        let index = 0;
        let score = 0;

        box.innerHTML = '';

        function show() {

            box.innerHTML = '';

            // GAME COMPLETED

            if (index >= questions.length) {

                const percent = Math.round(
                    score / questions.length * 100
                );

                box.append(
                    $('div', 'score', `
                        ${title} finished!
                        Score: ${score} / ${questions.length}
                        <br>
                        ${encourage(percent)}
                        ${onDone ? '<br>' + onDone(score) : ''}
                    `)
                );

                // RUBY REACTS TO FINAL SCORE
                reactToScore(score, questions.length);

                const playAgain = $('button', 'btn', 'Play again');

                playAgain.onclick = () => {

                    index = 0;
                    score = 0;

                    show();

                    react('thinking');
                };

                box.append(playAgain);

                return;
            }

            const question = questions[index];

            box.append(
                $('div', 'score',
                    `Question ${index + 1} of ${questions.length} · Score ${score}`
                ),

                $('div', 'big-q', question.q)
            );

            const options = $('div', 'opts');

            const feedback = $('div', 'msg');

            feedback.setAttribute('aria-live', 'polite');

            // CREATE ANSWER OPTIONS

            question.options.forEach(value => {

                const button = $('button', 'tile', value);

                button.onclick = () => {

                    // PREVENT MULTIPLE ANSWERS
                    if (button.disabled) return;

                    [...options.children].forEach(
                        el => el.disabled = true
                    );

                    const good = String(value) === String(question.a);

                    if (good) {

                        score++;

                        feedback.textContent =
                            '✓ Correct! ' + (question.why || '');

                        // RUBY CELEBRATES
                        react('correct');

                    } else {

                        feedback.textContent =
                            `✗ The answer is ${question.a}. ` +
                            (question.why || '');

                        // RUBY ENCOURAGES
                        react('encourage');
                    }

                    const next = $('button', 'btn', 'Next');

                    next.onclick = () => {

                        index++;

                        show();
                    };

                    box.append(next);
                };

                options.append(button);
            });

            box.append(options, feedback);
        }

        show();
    }

    // ========================================
    // NUMBER OPTION GENERATOR
    // ========================================

    const numOpts = (correct, candidates = []) => {

        const set = new Set([correct]);

        candidates.forEach(value => {

            if (set.size < 4 && value >= 0) {
                set.add(value);
            }
        });

        for (let k = 1; set.size < 4; k++) {

            set.add(correct + k);

            if (set.size < 4 && correct - k >= 0) {
                set.add(correct - k);
            }
        }

        return shuffle([...set]);
    };

    // ========================================
    // PUBLIC ENGINE METHODS
    // ========================================

    return {
        $,
        shuffle,
        sample,
        fillIn,
        match,
        choiceRound,
        numOpts,
        encourage,
        react
    };

})();
