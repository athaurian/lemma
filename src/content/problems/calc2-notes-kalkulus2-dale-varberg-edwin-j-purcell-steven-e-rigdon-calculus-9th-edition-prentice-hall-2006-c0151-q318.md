---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q318
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q318.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

A powerhouse is located on one bank of a straight river that is $w$ feet wide. A factory is situated on the opposite bank of the river, $L$ feet downstream from the point $A$ directly opposite the powerhouse. What is the most economical path for a cable connecting the powerhouse to the factory if it costs $a$ dollars per foot to lay the cable under water and $b$ dollars per foot on land ($a > b$)?

## Hint

Let the cable come ashore $x$ feet downstream from $A$, then minimize $a\sqrt{w^{2} + x^{2}} + b(L - x)$.

## Solution

Let the cable run under water from the powerhouse to a point $x$ feet downstream from $A$ on the far bank, and then underground along the bank to the factory. Its cost is

$$C(x) = a\sqrt{w^{2} + x^{2}} + b(L - x), \qquad 0 \le x \le L.$$

$$C'(x) = \frac{ax}{\sqrt{w^{2} + x^{2}}} - b = 0 \implies ax = b\sqrt{w^{2} + x^{2}} \implies (a^{2} - b^{2})x^{2} = b^{2}w^{2}.$$

So $x = \frac{bw}{\sqrt{a^{2} - b^{2}}}$. Since $C''(x) = \frac{aw^{2}}{(w^{2} + x^{2})^{3/2}} > 0$, this is the minimum, provided $\frac{bw}{\sqrt{a^{2} - b^{2}}} \le L$. The minimum cost is

$$C = a\frac{wa}{\sqrt{a^{2} - b^{2}}} + bL - b\frac{wb}{\sqrt{a^{2} - b^{2}}} = bL + w\sqrt{a^{2} - b^{2}}.$$

So

$$\boxed{x = \frac{bw}{\sqrt{a^{2} - b^{2}}} \text{ feet downstream from } A}$$

(if $L$ is smaller than this, run the cable straight to the factory, $x = L$).
