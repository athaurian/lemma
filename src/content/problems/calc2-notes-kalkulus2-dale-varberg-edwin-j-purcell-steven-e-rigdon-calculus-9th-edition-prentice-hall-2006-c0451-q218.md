---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q218"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 53
question_label: "9.1 Exercise 53"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q218.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure 4 reproduced as a monochrome raster crop because the scanned source has no vector original."
has_illegible: false
---

## Problem

53. Consider an equilateral triangle containing $1 + 2 + 3 + \cdots + n = n(n+1)/2$ circles, each of diameter 1 and stacked as indicated in Figure 4 for the case $n = 4$. Find $\lim_{n\to\infty} A_n/B_n$, where $A_n$ is the total area of the circles, and $B_n$ is the area of the triangle.

![Equilateral triangle containing rows of 4, 3, 2 and 1 shaded circles](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q218-fig1-fallback.png)

## Hint

Each circle has radius $1/2$. Express the side of the triangle in terms of $n$, then form the ratio.

## Solution

Each circle has diameter $1$, hence area $\pi/4$, and there are $n(n+1)/2$ of them:

$$A_n = \frac{\pi}{4}\cdot\frac{n(n+1)}{2} = \frac{\pi n(n+1)}{8}.$$

Along the base, the $n$ bottom circles cover $n$ units, and at each corner the triangle adds $r\cot 30^\circ = \frac{1}{2}\sqrt{3}$, so the side of the equilateral triangle is $s_n = n + \sqrt{3}$. Thus

$$B_n = \frac{\sqrt{3}}{4}s_n^2 = \frac{\sqrt{3}}{4}(n+\sqrt{3})^2.$$

Therefore

$$\frac{A_n}{B_n} = \frac{\pi n(n+1)/8}{(\sqrt{3}/4)(n+\sqrt{3})^2} = \frac{\pi}{2\sqrt{3}}\cdot\frac{n(n+1)}{(n+\sqrt{3})^2} \longrightarrow \frac{\pi}{2\sqrt{3}} = \frac{\pi\sqrt{3}}{6}.$$

So $\lim_{n\to\infty} A_n/B_n = \dfrac{\pi\sqrt{3}}{6} \approx 0.9069$.
