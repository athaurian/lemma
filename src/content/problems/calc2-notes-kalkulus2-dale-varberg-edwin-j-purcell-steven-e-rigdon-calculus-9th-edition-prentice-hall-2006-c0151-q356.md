---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q356
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 60
question_label: '60'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q356.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 186 / book p. 177)
has_diagram: false
---

## Problem

The total cost of producing and selling $100x$ units of a particular commodity per week is

$$C(x) = 1000 + 33x - 9x^{2} + x^{3}.$$

Find (a) the level of production at which the marginal cost is a minimum, and (b) the minimum marginal cost.

## Hint

Marginal cost is $C'(x)$. Minimize it by setting $C''(x) = 0$.

## Solution

The marginal cost is

$$C'(x) = 33 - 18x + 3x^{2}.$$

Minimize it:

$$\frac{d}{dx}C'(x) = C''(x) = -18 + 6x = 0 \implies x = 3,$$

and $C'''(x) = 6 > 0$, so this is the minimum.

(a) The production level is $\boxed{100 \cdot 3 = 300\ \text{units}}$.

(b) The minimum marginal cost is

$$\boxed{C'(3) = 33 - 54 + 27 = 6}.$$
