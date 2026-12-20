---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q256"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 13
question_label: "Sample Test 13"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q256.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $P$ be a regular partition of the interval $[0, 2]$ into four equal subintervals, and let $f(x) = x^2 - 1$. Write out the Riemann sum for $f$ on $P$, in which $\bar{x}_i$ is the right end point of each subinterval of $P$, $i = 1, 2, 3, 4$. Find the value of this Riemann sum and make a sketch.

## Hint

With $n = 4$, $\Delta x = \frac12$ and $\bar{x}_i = \frac{i}{2}$.

## Solution

Here $\Delta x = \frac{2 - 0}{4} = \frac12$ and the right endpoints are $\bar{x}_i = \frac{i}{2}$ for $i = 1,2,3,4$. The Riemann sum is
$$\sum_{i=1}^{4}\left(\bar{x}_i^2 - 1\right)\Delta x = \frac12\left[\left(\frac14 - 1\right) + (1 - 1) + \left(\frac94 - 1\right) + (4 - 1)\right] = \frac12\left(-\frac34 + 0 + \frac54 + 3\right) = \boxed{\frac74}.$$
Sketch: draw $y = x^2 - 1$ on $[0,2]$ and the four rectangles of width $\frac12$ with heights $f\left(\frac12\right) = -\frac34$ and $f(1) = 0$ (below the axis), $f\left(\frac32\right) = \frac54$ and $f(2) = 3$ (above the axis). For comparison, the exact value is $\int_0^2 (x^2 - 1)\,dx = \frac23$.
