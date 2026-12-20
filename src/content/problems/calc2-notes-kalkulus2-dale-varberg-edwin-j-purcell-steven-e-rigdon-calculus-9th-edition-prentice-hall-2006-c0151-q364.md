---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q364
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 68
question_label: '68'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q364.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 187 / book p. 178)
has_diagram: false
---

## Problem

If the company of Problem 67 expands its facilities so that it can produce up to 450 units each month, its monthly cost function takes the form $C(x) = 800 + 3x - 0.01x^{2}$ for $300 < x \le 450$. Find the production level that maximizes monthly profit and evaluate this profit. Sketch the graph of the monthly profit function $P(x)$ on $0 \le x \le 450$.

## Hint

On $(300, 450]$ the profit is $0.009x^{2} + 7x - 800$, which is increasing. Compare with the value at $x = 300$ from Problem 67.

## Solution

For $300 < x \le 450$,

$$P(x) = x(10 - 0.001x) - (800 + 3x - 0.01x^{2}) = 0.009x^{2} + 7x - 800.$$

$$P'(x) = 0.018x + 7 > 0,$$

so this branch is increasing and its maximum on the interval is

$$P(450) = 0.009(202500) + 3150 - 800 = 1822.5 + 2350 = 4172.50\ \text{dollars}.$$

From Problem 67, $P(300) = 2410$ dollars on the first branch. Hence the maximum is

$$\boxed{P = 4172.50\ \text{dollars at } x = 450\ \text{units}}.$$

Sketch: on $[0,300]$ the graph is the parabola $0.009x^{2} + 6x - 200$, increasing from $-200$ to $2410$. At $x = 300$ the second branch starts at $0.009(90000) + 2100 - 800 = 2110$ (a downward jump), and on $(300, 450]$ it is the increasing parabola $0.009x^{2} + 7x - 800$, rising to $4172.5$.
