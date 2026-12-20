---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q255
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 4
question_label: '4'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q255.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Identify the critical points. Then use (a) the First Derivative Test and (if possible) (b) the Second Derivative Test to decide which of the critical points give a local maximum and which give a local minimum.

$$f(x) = \frac{1}{2}x + \sin x, \quad 0 < x < 2\pi$$

## Hint

Solve $\cos x = -\tfrac{1}{2}$ on $(0, 2\pi)$ and use $f''(x) = -\sin x$.

## Solution

$$f'(x) = \frac{1}{2} + \cos x, \qquad f''(x) = -\sin x.$$

$f'(x) = 0$ when $\cos x = -\tfrac{1}{2}$, i.e. $x = \tfrac{2\pi}{3}$ or $x = \tfrac{4\pi}{3}$.

**(a) First Derivative Test.** On $(0, \tfrac{2\pi}{3})$: $\cos x > -\tfrac12$, so $f' > 0$. On $(\tfrac{2\pi}{3}, \tfrac{4\pi}{3})$: $\cos x < -\tfrac12$, so $f' < 0$. On $(\tfrac{4\pi}{3}, 2\pi)$: $f' > 0$. Hence local maximum at $\tfrac{2\pi}{3}$ and local minimum at $\tfrac{4\pi}{3}$.

**(b) Second Derivative Test.** $f''(\tfrac{2\pi}{3}) = -\tfrac{\sqrt{3}}{2} < 0$ (local maximum); $f''(\tfrac{4\pi}{3}) = \tfrac{\sqrt{3}}{2} > 0$ (local minimum).

Values: $f(\tfrac{2\pi}{3}) = \tfrac{\pi}{3} + \tfrac{\sqrt{3}}{2}$ (local maximum), $f(\tfrac{4\pi}{3}) = \tfrac{2\pi}{3} - \tfrac{\sqrt{3}}{2}$ (local minimum).
