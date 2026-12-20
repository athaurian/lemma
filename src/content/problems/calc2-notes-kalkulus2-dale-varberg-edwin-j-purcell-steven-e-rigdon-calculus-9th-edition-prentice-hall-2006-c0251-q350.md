---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q350"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 32
question_label: "5.2 Exercise 32"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q350.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The base of a solid is the region $R$ bounded by $y = \sqrt{x}$ and $y = x^2$. Each cross section perpendicular to the $x$-axis is a semicircle with diameter extending across $R$. Find the volume of the solid.

## Hint

The curves meet at $x = 0$ and $x = 1$, and the diameter is $\sqrt x-x^2$. A semicircle of diameter $d$ has area $\frac{\pi d^2}{8}$.

## Solution

$\sqrt x = x^2$ gives $x = 0$ and $x = 1$, with $\sqrt x \ge x^2$ on $[0,1]$. The semicircle on diameter $d = \sqrt x-x^2$ has area $\frac{\pi}{8}d^2$:
$$V = \frac{\pi}{8}\int_{0}^{1}\left(\sqrt x-x^2\right)^2dx = \frac{\pi}{8}\int_{0}^{1}\left(x-2x^{5/2}+x^4\right)dx = \frac{\pi}{8}\left(\frac12-\frac47+\frac15\right) = \frac{\pi}{8}\cdot\frac{9}{70} = \boxed{\frac{9\pi}{560}}\approx 0.050.$$
