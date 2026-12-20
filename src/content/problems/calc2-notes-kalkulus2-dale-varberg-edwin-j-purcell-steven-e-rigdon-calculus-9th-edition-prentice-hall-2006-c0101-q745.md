---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q745
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 45
question_label: '45'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q745.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 144 / book p. 135)"
has_diagram: false
---

## Problem

45. Find the angle from the line $y = 2x$ to the curve $x^2 - xy + 2y^2 = 28$ at their point of intersection in the first quadrant (see Problem 44).

## Hint

Substitute $y = 2x$ to find the intersection point, then compute the curve's slope there.

## Solution

Substitute $y = 2x$ into the curve equation:

$$x^2 - 2x^2 + 8x^2 = 28 \iff 7x^2 = 28 \iff x = \pm 2.$$

In the first quadrant, $x = 2$ and $y = 4$, so the point is $(2, 4)$.

The line has slope $m_1 = 2$. For the curve, differentiate implicitly:

$$2x - y - xy' + 4yy' = 0 \iff y'(4y - x) = y - 2x \iff y' = \frac{y - 2x}{4y - x}.$$

At $(2, 4)$: $m_2 = \dfrac{4 - 4}{16 - 2} = 0$, a horizontal tangent.

Therefore

$$\tan\theta = \frac{m_2 - m_1}{1 + m_1m_2} = \frac{0 - 2}{1 + 0} = -2.$$

The positive angle from the line to the curve is $\theta = \pi - \arctan 2 \approx 116.57^{\circ}$. Equivalently, the acute angle between the line and the curve is $\arctan 2 \approx 63.43^{\circ}$.
