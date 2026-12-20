---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q106"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 6
question_label: "7.3 Exercise 6"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q106.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-25, perform the indicated integrations.

$$\int_{0}^{\pi/2} \sin^{6} u \, du$$

## Hint

The power is even. Expand $\sin^{6}u$ in multiple angles, or use the Wallis formula for $\int_{0}^{\pi/2}\sin^{n}u\,du$.

## Solution

Using $\sin^{6}u = \dfrac{10-15\cos 2u+6\cos 4u-\cos 6u}{32}$:

$$\int_{0}^{\pi/2}\sin^{6}u\,du = \frac{1}{32}\left[10u-\frac{15\sin 2u}{2}+\frac{6\sin 4u}{4}-\frac{\sin 6u}{6}\right]_{0}^{\pi/2}.$$

Every sine term vanishes at $u = 0$ and at $u = \pi/2$ (the arguments are multiples of $\pi$), so only the linear term survives:

$$\boxed{\int_{0}^{\pi/2}\sin^{6}u\,du = \frac{10}{32}\cdot\frac{\pi}{2} = \frac{5\pi}{32}}$$

This agrees with the Wallis formula $\displaystyle\int_{0}^{\pi/2}\sin^{6}u\,du = \frac{5}{6}\cdot\frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2}$.
