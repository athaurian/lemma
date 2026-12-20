---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1055
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 55
question_label: '55'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1055.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

55. A farmer built a large hayshed of length 100 feet and width 48 feet. A cross section has the shape of an inverted catenary (see Problem 54) with equation $y = 37 - 24\cosh(x/24)$.
(a) Draw a picture of this shed.
(b) Find the volume of the shed.
(c) Find the surface area of the roof of the shed.

## Hint

The cross section spans $-24 \le x \le 24$. Volume is length times cross-sectional area; roof area is length times arc length of the cross section.

## Solution

(a) The cross section is the inverted catenary $y = 37 - 24\cosh(x/24)$ for $-24 \le x \le 24$, symmetric about the $y$-axis, highest at the center ($y = 13$) and meeting the ground near $x = \pm 24$ ($y \approx 0$). The shed is this profile extended 100 feet along the length.

(b) Cross-sectional area:
$$A = \int_{-24}^{24}\left(37 - 24\cosh\frac{x}{24}\right)dx = 37\cdot 48 - 24\left[24\sinh\frac{x}{24}\right]_{-24}^{24} = 1776 - 1152\sinh 1 \approx 422.17.$$
Volume $= 100A = 100(1776 - 1152\sinh 1) \approx 42217$ cubic feet.

(c) The arc length of the cross section is
$$L = \int_{-24}^{24}\sqrt{1 + \sinh^2\frac{x}{24}}\,dx = \int_{-24}^{24}\cosh\frac{x}{24}\,dx = 48\sinh 1 \approx 56.41.$$
Roof area $= 100L = 4800\sinh 1 \approx 5641$ square feet.
