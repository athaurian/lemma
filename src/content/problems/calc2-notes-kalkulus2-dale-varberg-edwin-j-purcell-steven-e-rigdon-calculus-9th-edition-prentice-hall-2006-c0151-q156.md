---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q156
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Review and Preview Problems (Chapter 2)
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-rp2
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q156.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 159 / book p. 150)
has_diagram: false
---

## Problem

Let $f(x) = x - \cos x$.

(a) Does the equation $x - \cos x = 0$ have a solution between $x = 0$ and $x = \pi$? How do you know?

(b) Find the equation of the tangent line at $x = \pi/2$.

(c) Where does the tangent line from part (b) intersect the $x$-axis?

## Hint

For (a) use the intermediate value theorem; for (b) use the point-slope form with $f'(\pi/2)$; for (c) set $y = 0$.

## Solution

**(a)** $f$ is continuous on $[0,\pi]$, and

$$f(0) = 0 - 1 = -1 < 0, \qquad f(\pi) = \pi - (-1) = \pi + 1 > 0.$$

Since the values have opposite signs, the intermediate value theorem guarantees a solution of $f(x) = 0$ between $0$ and $\pi$.

**(b)** $f'(x) = 1 + \sin x$. At $x = \pi/2$:

$$f\left(\tfrac{\pi}{2}\right) = \tfrac{\pi}{2} - 0 = \tfrac{\pi}{2}, \qquad f'\left(\tfrac{\pi}{2}\right) = 1 + 1 = 2.$$

Point-slope form:

$$y - \frac{\pi}{2} = 2\left(x - \frac{\pi}{2}\right) \implies y = 2x - \frac{\pi}{2}.$$

**(c)** Setting $y = 0$:

$$0 = 2x - \frac{\pi}{2} \implies x = \frac{\pi}{4}.$$

$$\boxed{\text{(a) yes, by the IVT; (b) } y = 2x - \tfrac{\pi}{2};\ \text{(c) } x = \tfrac{\pi}{4}}$$
