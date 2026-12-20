---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q410
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 10
question_label: '10'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q410.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 380 / book p. 371)
has_diagram: false
---

## Problem

In Problems 1-10, find the exact value without using a calculator.

10. $\cos\left(\sin^{-1} 0.56\right)$

## Hint

Set $\theta = \sin^{-1} 0.56$, draw a right triangle with opposite $0.56$ and hypotenuse $1$, and use the Pythagorean theorem.

## Solution

Let $\theta = \sin^{-1} 0.56 = \sin^{-1}\left(\frac{56}{100}\right) = \sin^{-1}\left(\frac{14}{25}\right)$. Then $\sin\theta = \frac{14}{25}$ and $\theta \in \left[-\frac{\pi}{2},\frac{\pi}{2}\right]$, so $\cos\theta \ge 0$. Using $\cos^2\theta = 1 - \sin^2\theta$,

$$\cos\theta = \sqrt{1 - \left(\frac{14}{25}\right)^2} = \sqrt{\frac{625 - 196}{625}} = \sqrt{\frac{429}{625}} = \frac{\sqrt{429}}{25}.$$

Therefore

$$\cos\left(\sin^{-1} 0.56\right) = \frac{\sqrt{429}}{25} \approx 0.8285.$$
