---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q310"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 30
question_label: "5.1 Exercise 30"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q310.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

Find the area of the triangle with vertices at $(-1,4)$, $(2,-2)$, and $(5,1)$ by integration.

## Hint

Write the three sides as lines: $y = 2-2x$ through $(-1,4)$ and $(2,-2)$, $y = x-4$ through $(2,-2)$ and $(5,1)$, and $y = \frac{7}{2}-\frac{x}{2}$ through $(-1,4)$ and $(5,1)$. Split at $x=2$.

## Solution

The sides are $AB$: $y = 2-2x$, $BC$: $y = x-4$, and $AC$: $y = \frac72-\frac{x}{2}$. The top side is $AC$ throughout, the bottom is $AB$ for $x\in[-1,2]$ and $BC$ for $x\in[2,5]$:
$$A = \int_{-1}^{2}\left[\left(\frac72-\frac{x}{2}\right)-(2-2x)\right]dx + \int_{2}^{5}\left[\left(\frac72-\frac{x}{2}\right)-(x-4)\right]dx.$$
$$= \int_{-1}^{2}\left(\frac32+\frac{3x}{2}\right)dx + \int_{2}^{5}\left(\frac{15}{2}-\frac{3x}{2}\right)dx = \frac{27}{4}+\frac{27}{4} = \boxed{\frac{27}{2}}.$$
This matches the shoelace formula: $\frac12\left|(-1)(-3)+2(3-4)+5(4+2)\right| = \frac12\cdot 27$.
