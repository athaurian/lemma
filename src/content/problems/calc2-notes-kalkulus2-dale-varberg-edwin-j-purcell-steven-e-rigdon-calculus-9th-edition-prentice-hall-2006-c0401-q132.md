---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q132"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 32
question_label: "7.3 Exercise 32"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q132.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The region bounded by $y = \sin^{2}(x^{2})$, $y = 0$, and $x = \sqrt{\pi/2}$ is revolved about the $y$-axis. Find the volume of the resulting solid.

## Hint

Shell method: $V = 2\pi\int_{0}^{\sqrt{\pi/2}} x\sin^{2}(x^{2})\,dx$, then put $w = x^{2}$.

## Solution

Cylindrical shells of radius $x$ and height $\sin^{2}(x^{2})$ give

$$V = 2\pi\int_{0}^{\sqrt{\pi/2}} x\sin^{2}(x^{2})\,dx.$$

Put $w = x^{2}$, $dw = 2x\,dx$. The limits become $w = 0$ to $w = \pi/2$:

$$V = \pi\int_{0}^{\pi/2}\sin^{2}w\,dw = \pi\cdot\frac{\pi}{4} = \frac{\pi^{2}}{4},$$

using $\int_{0}^{\pi/2}\sin^{2}w\,dw = \left[\frac{w}{2}-\frac{\sin 2w}{4}\right]_{0}^{\pi/2} = \frac{\pi}{4}$.

$$\boxed{V = \frac{\pi^{2}}{4}}$$
