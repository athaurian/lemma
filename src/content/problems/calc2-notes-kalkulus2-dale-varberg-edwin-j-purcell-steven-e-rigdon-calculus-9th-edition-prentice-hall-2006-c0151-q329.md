---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q329
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 33
question_label: '33'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q329.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

A flower bed will be in the shape of a sector of a circle (a pie-shaped region) of radius $r$ and vertex angle $\theta$. Find $r$ and $\theta$ if its area is a constant $A$ and the perimeter is a minimum.

## Hint

The area is $\frac{1}{2}r^{2}\theta$ and the perimeter is $2r + r\theta$. Eliminate $\theta$.

## Solution

The area is $A = \frac{1}{2}r^{2}\theta$, so $\theta = \frac{2A}{r^{2}}$, and the perimeter is

$$P = 2r + r\theta = 2r + \frac{2A}{r}.$$

$$P'(r) = 2 - \frac{2A}{r^{2}} = 0 \implies r = \sqrt{A}.$$

Since $P''(r) = \frac{4A}{r^{3}} > 0$, this is the minimum. Then

$$\theta = \frac{2A}{r^{2}} = 2.$$

So

$$\boxed{r = \sqrt{A}, \qquad \theta = 2\ \text{radians} \ (\approx 114.6^{\circ})},$$

with minimum perimeter $4\sqrt{A}$.
