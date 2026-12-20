---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q516
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q516.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 1-20, find $D_x y$.

$$y = \cos^{3}\left(\dfrac{x^{2}}{1 - x}\right)$$

## Hint

Read the function as a cube of a cosine whose argument is a quotient, then apply the Chain Rule twice.

## Solution

Write $y = v^{3}$ with $v = \cos u$ and $u = \dfrac{x^{2}}{1 - x}$. Then

$$D_x y = 3v^{2}\cdot \dfrac{dv}{dx} = 3\cos^{2} u\cdot (-\sin u)\cdot \dfrac{du}{dx}.$$

By the quotient rule,

$$\dfrac{du}{dx} = \dfrac{2x(1 - x) - x^{2}(-1)}{(1 - x)^{2}} = \dfrac{2x - x^{2}}{(1 - x)^{2}} = \dfrac{x(2 - x)}{(1 - x)^{2}}.$$

Therefore

$$D_x y = -3\cos^{2}\left(\dfrac{x^{2}}{1 - x}\right)\sin\left(\dfrac{x^{2}}{1 - x}\right)\cdot \dfrac{x(2 - x)}{(1 - x)^{2}}.$$
