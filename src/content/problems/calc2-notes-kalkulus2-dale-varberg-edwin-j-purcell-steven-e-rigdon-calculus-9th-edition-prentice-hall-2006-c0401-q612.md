---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q612"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 50
question_label: "7.7 Sample Test Problem 50"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q612.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the area of the region bounded by the $x$-axis, the curve $y = 18/(x^2\sqrt{x^2+9})$, and the lines $x = \sqrt3$ and $x = 3\sqrt3$.

## Hint

Substitute $x = 3\tan\theta$.

## Solution

The curve is above the $x$-axis on $[\sqrt3,3\sqrt3]$, so the area is

$$A = \int_{\sqrt3}^{3\sqrt3}\frac{18\,dx}{x^2\sqrt{x^2+9}}.$$

Let $x = 3\tan\theta$, so $dx = 3\sec^2\theta\,d\theta$ and $\sqrt{x^2+9} = 3\sec\theta$:

$$A = \int_{\pi/6}^{\pi/3}\frac{18\cdot 3\sec^2\theta\,d\theta}{9\tan^2\theta\cdot 3\sec\theta} = 2\int_{\pi/6}^{\pi/3}\frac{\cos\theta}{\sin^2\theta}\,d\theta = \left[-\frac{2}{\sin\theta}\right]_{\pi/6}^{\pi/3}.$$

Therefore

$$\boxed{A = 4-\frac{4\sqrt3}{3}}$$
