---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q709
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q709.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

Assuming that each equation in Problems 1-12 defines a differentiable function of $x$, find $D_x y$ by implicit differentiation.

9. $\sqrt{5xy} + 2y = y^2 + xy^3$

## Hint

Differentiate the square root with the Chain Rule, then clear the radical by multiplying both sides by $2\sqrt{5xy}$ before collecting $y'$.

## Solution

By the Chain Rule,

$$\frac{d}{dx}\left(\sqrt{5xy}\right) = \frac{5(y + xy')}{2\sqrt{5xy}},$$

so differentiating both sides gives

$$\frac{5(y + xy')}{2\sqrt{5xy}} + 2y' = 2yy' + y^3 + 3xy^2y'.$$

Multiply both sides by $2\sqrt{5xy}$:

$$5(y + xy') + 4\sqrt{5xy}\,y' = 4y\sqrt{5xy}\,y' + 2y^3\sqrt{5xy} + 6xy^2\sqrt{5xy}\,y'.$$

Collect the $y'$ terms:

$$5y - 2y^3\sqrt{5xy} = y'\left(4y\sqrt{5xy} + 6xy^2\sqrt{5xy} - 5x - 4\sqrt{5xy}\right).$$

Hence

$$y' = \frac{y\left(2y^2\sqrt{5xy} - 5\right)}{5x - \left(4y + 6xy^2 - 4\right)\sqrt{5xy}}.$$
