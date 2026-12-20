---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q029
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 29
question_label: '29'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q029.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

The angle $\theta$ between the two equal sides of an isosceles triangle measures $0.53 \pm 0.005$ radian. The two equal sides are exactly 151 centimeters long. Calculate the length of the third side with an estimate for the absolute error and the relative error.

## Hint

The third side is $c = 2(151)\sin(\theta/2)$. Differentiate it with $d\theta = 0.005$.

## Solution

The third side is

$$c = 2(151)\sin\frac{\theta}{2} = 302\sin\frac{\theta}{2}.$$

At $\theta = 0.53$,

$$c = 302\sin(0.265) \approx 79.10$$

centimeters. Differentiating,

$$dc = 151\cos\frac{\theta}{2}\,d\theta = 151\cos(0.265)(0.005) \approx \boxed{0.73}$$

centimeters, and the relative error is

$$\frac{dc}{c} = \frac{1}{2}\cot\frac{\theta}{2}\,d\theta = \frac{1}{2}\cot(0.265)(0.005) \approx \boxed{0.0092} = 0.92\%.$$
