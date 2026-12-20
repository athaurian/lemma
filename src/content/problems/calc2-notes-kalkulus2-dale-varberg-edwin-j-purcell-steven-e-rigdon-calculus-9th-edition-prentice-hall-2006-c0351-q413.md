---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q413
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 13
question_label: '13'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q413.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---

## Problem

In Problems 11-18, approximate each value.

13. $\cos(\operatorname{arccot} 3.212)$

## Hint

Let $\theta = \operatorname{arccot} 3.212$, so $\cot\theta = 3.212$, and express $\cos\theta$ from a right triangle.

## Solution

Let $\theta = \operatorname{arccot} 3.212$. Then $\cot\theta = 3.212 = \frac{3212}{1000}$ with $\theta \in (0,\pi)$. Since $\cot\theta = \frac{\text{adjacent}}{\text{opposite}}$, take the adjacent side to be $3.212$ and the opposite side to be $1$. The hypotenuse is $\sqrt{3.212^2 + 1}$, so

$$\cos\theta = \frac{\text{adjacent}}{\text{hypotenuse}} = \frac{3.212}{\sqrt{3.212^2 + 1}} \approx 0.9548.$$
