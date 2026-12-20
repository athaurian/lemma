---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q744
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 44
question_label: '44'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q744.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143-144 / book p. 134-135)"
references:
- kind: figure
  label: "Figure 4"
  source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
  page: 144
  excerpt: "Figure 4"
has_diagram: false
---

## Problem

44. Suppose that curves $C_1$ and $C_2$ intersect at $(x_0, y_0)$ with slopes $m_1$ and $m_2$, respectively, as in Figure 4. Then (see Problem 40 of Section 0.7) the positive angle $\theta$ from $C_1$ (i.e., from the tangent line to $C_1$ at $(x_0, y_0)$) to $C_2$ satisfies

$$\tan\theta = \frac{m_2 - m_1}{1 + m_1m_2}.$$

Find the angles from the circle $x^2 + y^2 = 1$ to the circle $(x - 1)^2 + y^2 = 1$ at the two points of intersection.

## Hint

Find the intersection points, compute both tangent slopes at each one, and insert them into the formula.

## Solution

Subtract the circle equations to find the intersections:

$$x^2 + y^2 = (x - 1)^2 + y^2 \iff x^2 = x^2 - 2x + 1 \iff x = \frac{1}{2}.$$

Then $y^2 = 1 - \dfrac{1}{4} = \dfrac{3}{4}$, so the points are $\left(\dfrac{1}{2}, \dfrac{\sqrt{3}}{2}\right)$ and $\left(\dfrac{1}{2}, -\dfrac{\sqrt{3}}{2}\right)$.

The slopes are $m_1 = -\dfrac{x}{y}$ for $C_1$ (from $2x + 2yy' = 0$) and $m_2 = \dfrac{1 - x}{y}$ for $C_2$ (from $2(x - 1) + 2yy' = 0$).

At $\left(\dfrac{1}{2}, \dfrac{\sqrt{3}}{2}\right)$:

$$m_1 = -\frac{1}{\sqrt{3}}, \quad m_2 = \frac{1}{\sqrt{3}}, \quad \tan\theta = \frac{\frac{2}{\sqrt{3}}}{1 - \frac{1}{3}} = \sqrt{3} \iff \theta = \frac{\pi}{3}.$$

At $\left(\dfrac{1}{2}, -\dfrac{\sqrt{3}}{2}\right)$:

$$m_1 = \frac{1}{\sqrt{3}}, \quad m_2 = -\frac{1}{\sqrt{3}}, \quad \tan\theta = \frac{-\frac{2}{\sqrt{3}}}{1 - \frac{1}{3}} = -\sqrt{3}.$$

At that point the positive angle is $\theta = \dfrac{2\pi}{3}$, while the acute angle between the two circles is $\dfrac{\pi}{3}$ at both intersection points.
