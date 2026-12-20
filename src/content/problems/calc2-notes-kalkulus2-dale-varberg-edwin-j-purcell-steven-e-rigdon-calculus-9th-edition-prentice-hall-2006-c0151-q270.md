---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q270
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q270.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find the critical points and use the test of your choice to decide which critical points give a local maximum value and which give a local minimum value. What are these local maximum and minimum values?

$$\Lambda(\theta) = \frac{\cos\theta}{1 + \sin\theta}, \quad 0 < \theta < 2\pi$$

## Hint

Simplify the derivative: $\Lambda'(\theta) = -\frac{1}{1 + \sin\theta}$, which never vanishes.

## Solution

$$\Lambda'(\theta) = \frac{-\sin\theta\,(1 + \sin\theta) - \cos\theta\cdot\cos\theta}{(1 + \sin\theta)^2} = \frac{-\sin\theta - (\sin^2\theta + \cos^2\theta)}{(1 + \sin\theta)^2} = \frac{-(1 + \sin\theta)}{(1 + \sin\theta)^2} = -\frac{1}{1 + \sin\theta}.$$

This is never zero where it is defined, so there are **no critical points** in the interval and no local maximum or minimum values. (At $\theta = \tfrac{3\pi}{2}$ the function itself is undefined.) Actually $\Lambda' < 0$ wherever it is defined, so $\Lambda$ is decreasing on $(0, \tfrac{3\pi}{2})$ and on $(\tfrac{3\pi}{2}, 2\pi)$.
