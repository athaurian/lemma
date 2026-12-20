---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q131"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 31
question_label: "7.3 Exercise 31"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q131.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

[E] The region bounded by $y = x+\sin x$, $y = 0$, $x = \pi$, is revolved about the $x$-axis. Find the volume of the resulting solid.

## Hint

Washer method with respect to $x$: $V = \pi\int_{0}^{\pi}(x+\sin x)^{2}\,dx$.

## Solution

The radius of the washer at $x$ is $x+\sin x$, so

$$V = \pi\int_{0}^{\pi}(x+\sin x)^{2}\,dx = \pi\int_{0}^{\pi}\left(x^{2}+2x\sin x+\sin^{2}x\right)dx.$$

The three pieces are

$$\int_{0}^{\pi}x^{2}\,dx = \frac{\pi^{3}}{3}, \qquad \int_{0}^{\pi}x\sin x\,dx = \Big[-x\cos x+\sin x\Big]_{0}^{\pi} = \pi, \qquad \int_{0}^{\pi}\sin^{2}x\,dx = \frac{\pi}{2}.$$

Therefore

$$V = \pi\left(\frac{\pi^{3}}{3}+2\pi+\frac{\pi}{2}\right) = \frac{\pi^{4}}{3}+2\pi^{2}+\frac{\pi^{2}}{2}.$$

$$\boxed{V = \frac{\pi^{4}}{3}+\frac{5\pi^{2}}{2}}$$
