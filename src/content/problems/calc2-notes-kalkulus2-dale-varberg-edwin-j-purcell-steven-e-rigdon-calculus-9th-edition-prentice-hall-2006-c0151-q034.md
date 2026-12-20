---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q034
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 34
question_label: '34'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q034.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

A conical cup, 10 centimeters high and 8 centimeters wide at the top, is filled with water to a depth of 9 centimeters. An ice cube 3 centimeters on a side is about to be dropped in. Use differentials to decide whether the cup will overflow.

## Hint

At water depth $h = 9$ the surface radius is $r = 4(9/10) = 3.6$. The cube's volume $27$ raises the surface by about $dh = \frac{dV}{\pi r^2}$. Compare with the $1$ cm of height that remains.

## Solution

By similar triangles the water surface radius at depth $h$ is $r = \frac{4}{10}h$, so at $h = 9$, $r = 3.6$ cm. The water surface area is $\pi r^2 = 12.96\pi$. The ice cube has volume $dV = 3^3 = 27$ cubic centimeters, so the water rises by approximately

$$dh = \frac{dV}{\pi r^2} = \frac{27}{12.96\pi} \approx 0.663$$

centimeters. The remaining height is $10 - 9 = 1$ cm, which exceeds $0.663$ cm, so the cup will not overflow.
