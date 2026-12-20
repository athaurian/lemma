---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q512
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 12
question_label: '12'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q512.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 1-20, find $D_x y$.

$$y = \sin^{4}(3x^{2})$$

## Hint

Read the function as $(\sin(3x^{2}))^{4}$ and apply the Chain Rule twice.

## Solution

Write $y = u^{4}$ with $u = \sin(3x^{2})$. Then

$$D_x y = 4u^{3}\cdot \dfrac{du}{dx} = 4\sin^{3}(3x^{2})\cdot \dfrac{du}{dx}.$$

Next, $\dfrac{du}{dx} = \cos(3x^{2})\cdot 6x$, so

$$D_x y = 4\sin^{3}(3x^{2})\cdot \cos(3x^{2})\cdot 6x = 24x\sin^{3}(3x^{2})\cos(3x^{2}).$$
