---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q575
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 75
question_label: '75'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q575.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

Let $x_0$ be the smallest positive value of $x$ at which the curves $y = \sin x$ and $y = \sin 2x$ intersect. Find $x_0$ and also the acute angle at which the two curves intersect at $x_0$ (see Problem 40 of Section 0.7).

## Hint

Solve $\sin x = \sin 2x$ using the double-angle identity. The angle between the curves is the angle between their tangent lines, with slopes $\cos x$ and $2\cos 2x$.

## Solution

Intersections satisfy

$$\sin x = \sin 2x = 2\sin x\cos x \implies \sin x(1 - 2\cos x) = 0.$$

Thus $\sin x = 0$ ($x = \pi, 2\pi, \dots$) or $\cos x = \dfrac{1}{2}$ ($x = \dfrac{\pi}{3}, \dfrac{5\pi}{3}, \dots$). The smallest positive value is

$$x_0 = \frac{\pi}{3}.$$

The slopes at $x_0$ are

$$m_1 = \cos\frac{\pi}{3} = \frac{1}{2}, \qquad m_2 = 2\cos\frac{2\pi}{3} = 2\left(-\frac{1}{2}\right) = -1.$$

The acute angle $\theta$ between the curves satisfies

$$\tan\theta = \left|\frac{m_2 - m_1}{1 + m_1m_2}\right| = \left|\frac{-1 - \frac{1}{2}}{1 - \frac{1}{2}}\right| = 3.$$

Therefore

$$\theta = \arctan 3 \approx 71.57^\circ \approx 1.249 \text{ rad}.$$
