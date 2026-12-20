---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q533
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 33
question_label: '33'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q533.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 33-40, apply the Chain Rule more than once to find the indicated derivative.

$$D_x[\sin^{4}(x^{2} + 3x)]$$

## Hint

The outer function is a fourth power, then comes $\sin$, then the polynomial $x^{2} + 3x$.

## Solution

Apply the Chain Rule from the outside in. With $y = (\sin(x^{2} + 3x))^{4}$,

$$D_x y = 4\sin^{3}(x^{2} + 3x)\cdot D_x[\sin(x^{2} + 3x)].$$

Next,

$$D_x[\sin(x^{2} + 3x)] = \cos(x^{2} + 3x)\cdot (2x + 3).$$

Therefore

$$D_x y = 4\sin^{3}(x^{2} + 3x)\cos(x^{2} + 3x)(2x + 3).$$
