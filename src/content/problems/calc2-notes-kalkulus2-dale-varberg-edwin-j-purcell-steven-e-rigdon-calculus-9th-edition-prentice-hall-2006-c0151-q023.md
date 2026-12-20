---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q023
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 23
question_label: '23'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q023.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 155 / book p. 146)
has_diagram: false
---

## Problem

The outside diameter of a thin spherical shell is 12 feet. If the shell is 0.3 inch thick, use differentials to approximate the volume of the region interior to the shell.

## Hint

The outside radius is $6$ ft, and the thickness is $0.3$ in $= 0.025$ ft, so $dr = -0.025$.

## Solution

The outside radius is $r = 6$ ft, and the interior radius is smaller by $0.3$ in $= \frac{0.3}{12} = 0.025$ ft, so $dr = -0.025$. With $V = \frac{4}{3}\pi r^3$,

$$dV = 4\pi r^2\,dr = 4\pi(36)(-0.025) = -3.6\pi.$$

The outside volume is $V(6) = \frac{4}{3}\pi(216) = 288\pi$, so the interior volume is approximately

$$288\pi - 3.6\pi = 284.4\pi \approx \boxed{893.5}$$

cubic feet.
