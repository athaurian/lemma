---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q076"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q076.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
---

## Problem

Do Problem 13 assuming that the tank has circular cross sections of radius $4 + x$ feet at height $x$ feet above the base.

## Hint

The slice at height $x$ is a disk of radius $4+x$, and it is lifted $10-x$ feet to the rim.

## Solution

The tank is 10 feet high and full of oil of density 50 lb/ft³. A slice at height $x$ has volume $\pi(4+x)^2dx$ and is lifted $10-x$ feet, so

$$W = \int_0^{10} 50\pi(4+x)^2(10-x)\,dx.$$

Since $(16+8x+x^2)(10-x) = 160+64x+2x^2-x^3$,

$$\int_0^{10}(160+64x+2x^2-x^3)\,dx = 1600+3200+\frac{2000}{3}-2500 = \frac{8900}{3}.$$

Therefore

$$W = 50\pi\cdot\frac{8900}{3} = \frac{445{,}000\pi}{3} \approx 466{,}003\ \text{ft-lb}.$$

\boxed{\frac{445{,}000\pi}{3} \approx 466{,}003\ \text{ft-lb}}
