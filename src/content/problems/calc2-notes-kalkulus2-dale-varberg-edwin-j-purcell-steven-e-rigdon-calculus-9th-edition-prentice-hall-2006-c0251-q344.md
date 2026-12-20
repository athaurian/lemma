---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q344"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 26
question_label: "5.2 Exercise 26"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q344.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The base of a solid is the region bounded by $y = 1-x^2$ and $y = 1-x^4$. Cross sections of the solid that are perpendicular to the $x$-axis are squares. Find the volume of the solid.

## Hint

The curves meet at $x = -1, 0, 1$. The side of the square is the vertical gap $(1-x^2)-(1-x^4) = x^2-x^4$.

## Solution

$1-x^2 = 1-x^4$ gives $x^2 = x^4$, so $x = -1, 0, 1$, and $1-x^4 \ge 1-x^2$ on $(-1,1)$. The square side is $x^2-x^4$:
$$V = \int_{-1}^{1}(x^2-x^4)^2\,dx = 2\int_{0}^{1}(x^4-2x^6+x^8)\,dx = 2\left(\frac15-\frac27+\frac19\right) = \boxed{\frac{16}{315}}\approx 0.051.$$
