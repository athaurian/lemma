---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q027
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q027.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

The diameter of a sphere is measured as $20 \pm 0.1$ centimeters. Calculate the volume and estimate the absolute error and the relative error (see Example 4).

## Hint

The radius is $r = 10$ with $dr = 0.05$, and $V = \frac{4}{3}\pi r^3$ gives $dV = 4\pi r^2\,dr$.

## Solution

The radius is $r = 10$ cm, and the uncertainty of $0.1$ cm in the diameter gives $dr = 0.05$ cm. The volume is

$$V = \frac{4}{3}\pi(10)^3 = \frac{4000\pi}{3} \approx 4188.79$$

cubic centimeters. The absolute error is approximately

$$dV = 4\pi r^2\,dr = 4\pi(100)(0.05) = 20\pi \approx \boxed{62.83}$$

cubic centimeters, and the relative error is

$$\frac{dV}{V} = \frac{20\pi}{4000\pi/3} = \frac{60}{4000} = \boxed{0.015} = 1.5\%.$$
