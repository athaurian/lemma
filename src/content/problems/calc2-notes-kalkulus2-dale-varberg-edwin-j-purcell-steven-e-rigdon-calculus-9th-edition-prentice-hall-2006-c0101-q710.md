---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q710
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 10
question_label: '10'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q710.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

Assuming that each equation in Problems 1-12 defines a differentiable function of $x$, find $D_x y$ by implicit differentiation.

10. $x\sqrt{y + 1} = xy + 1$

## Hint

Use the Product Rule on the left side, then clear the denominator of the $y'$ terms.

## Solution

Differentiating both sides with respect to $x$:

$$\sqrt{y + 1} + \frac{x\,y'}{2\sqrt{y + 1}} = y + x\,y'.$$

Collect the $y'$ terms:

$$\frac{x\,y'}{2\sqrt{y + 1}} - x\,y' = y - \sqrt{y + 1},$$

$$x\,y'\left(\frac{1}{2\sqrt{y + 1}} - 1\right) = y - \sqrt{y + 1}.$$

Hence

$$y' = \frac{y - \sqrt{y + 1}}{x\left(\dfrac{1}{2\sqrt{y + 1}} - 1\right)} = \frac{2\sqrt{y + 1}\left(y - \sqrt{y + 1}\right)}{x\left(1 - 2\sqrt{y + 1}\right)}.$$
