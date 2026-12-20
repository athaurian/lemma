---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q631
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 31
question_label: '31'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q631.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

Two objects move along a coordinate line. At the end of $t$ seconds their directed distances from the origin, in feet, are given by $s_1 = 4t - 3t^2$ and $s_2 = t^2 - 2t$, respectively.

(a) When do they have the same velocity?
(b) When do they have the same speed?
(c) When do they have the same position?

## Hint

Differentiate each position to get velocity. For speed, remember that $|v_1| = |v_2|$ allows $v_1 = v_2$ or $v_1 = -v_2$.

## Solution

$$v_1(t) = 4 - 6t, \qquad v_2(t) = 2t - 2$$

(a) $v_1 = v_2$ gives $4 - 6t = 2t - 2$, so $8t = 6$, that is $t = \dfrac{3}{4}$ second.

(b) The speeds agree when $|4 - 6t| = |2t - 2|$, which means $v_1 = v_2$ or $v_1 = -v_2$. The first case gives $t = \dfrac{3}{4}$. The second gives $4 - 6t = -2t + 2$, so $4t = 2$, that is $t = \dfrac{1}{2}$. Therefore the speeds are equal at $t = \dfrac{1}{2}$ and $t = \dfrac{3}{4}$ second.

(c) $s_1 = s_2$ gives $4t - 3t^2 = t^2 - 2t$, so $4t^2 - 6t = 0$, that is $2t(2t - 3) = 0$. Therefore the positions are equal at $t = 0$ and $t = \dfrac{3}{2}$ seconds.
