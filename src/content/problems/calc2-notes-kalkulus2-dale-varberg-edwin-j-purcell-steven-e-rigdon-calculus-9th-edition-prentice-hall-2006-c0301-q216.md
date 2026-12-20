---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q216"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q216.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

A solid with the semicircular base bounded by $y = \sqrt{9 - x^2}$ and $y = 0$ has cross sections perpendicular to the $x$-axis that are squares. Find the volume of this solid.

## Hint

The side of each square is the vertical chord of the semicircle at $x$. Integrate the area of the square.

## Solution

At position $x$ (with $-3 \le x \le 3$) the base extends from $y = 0$ to $y = \sqrt{9 - x^2}$, so the vertical chord has length $2\sqrt{9 - x^2}$. Each cross section is a square with that side:

$$A(x) = \left(2\sqrt{9 - x^2}\right)^2 = 4(9 - x^2).$$

$$V = \int_{-3}^{3} 4(9 - x^2)\, dx = 4\left[9x - \frac{x^3}{3}\right]_{-3}^{3} = 4\left[(27 - 9) - (-27 + 9)\right] = 4(36) = 144.$$

$$\boxed{V = 144}$$
