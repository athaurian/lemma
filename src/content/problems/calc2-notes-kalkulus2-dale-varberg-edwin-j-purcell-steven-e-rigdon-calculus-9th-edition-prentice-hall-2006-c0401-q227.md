---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q227"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 27
question_label: "7.4 Exercise 27"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q227.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The region bounded by $y = 1/(x^{2}+2x+5)$, $y = 0$, $x = 0$, and $x = 1$, is revolved about the $x$-axis. Find the volume of the resulting solid.

## Hint

Use disks, $V = \pi\int_{0}^{1}\frac{dx}{\left(x^{2}+2x+5\right)^{2}}$, then complete the square and use the reduction formula for $\int du/(u^{2}+a^{2})^{2}$.

## Solution

By the disk method,

$$V = \pi\int_{0}^{1}\frac{dx}{\left(x^{2}+2x+5\right)^{2}}.$$

Complete the square: $x^{2}+2x+5 = (x+1)^{2}+4$. With $u = x+1$ the limits become $u = 1$ to $u = 2$, and

$$\int\frac{du}{(u^{2}+4)^{2}} = \frac{u}{8(u^{2}+4)}+\frac{1}{16}\arctan\frac{u}{2}.$$

Hence

$$\int_{1}^{2}\frac{du}{(u^{2}+4)^{2}} = \left(\frac{2}{64}+\frac{1}{16}\cdot\frac{\pi}{4}\right)-\left(\frac{1}{40}+\frac{1}{16}\arctan\frac{1}{2}\right) = \frac{1}{160}+\frac{\pi}{64}-\frac{1}{16}\arctan\frac{1}{2}.$$

Multiplying by $\pi$,

$$\boxed{V = \pi\left(\frac{1}{160}+\frac{\pi}{64}-\frac{1}{16}\arctan\frac{1}{2}\right)}.$$
