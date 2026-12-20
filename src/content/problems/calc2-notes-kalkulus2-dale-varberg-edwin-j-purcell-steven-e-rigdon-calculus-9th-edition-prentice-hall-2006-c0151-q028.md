---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q028
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q028.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

A cylindrical roller is exactly 12 inches long and its diameter is measured as $6 \pm 0.005$ inches. Calculate its volume with an estimate for the absolute error and the relative error.

## Hint

With $V = \pi r^2 h$ the error is $dV = 2\pi rh\,dr$. Here $r = 3$ inches, $h = 12$ inches, and $dr = 0.0025$ inches.

## Solution

The radius is $r = 3$ inches and the length is $h = 12$ inches. The uncertainty in the measured diameter gives $dr = 0.0025$ inches. Then

$$V = \pi(3)^2(12) = 108\pi \approx 339.29$$

cubic inches. The absolute error is approximately

$$dV = 2\pi rh\,dr = 2\pi(3)(12)(0.0025) = 0.18\pi \approx \boxed{0.57}$$

cubic inches, and the relative error is

$$\frac{dV}{V} = \frac{0.18\pi}{108\pi} = \frac{1}{600} \approx \boxed{0.00167} = 0.167\%.$$
