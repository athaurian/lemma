---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q341"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 23
question_label: "5.2 Exercise 23"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q341.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The base of a solid is the region inside the circle $x^2+y^2 = 4$. Find the volume of the solid if every cross section by a plane perpendicular to the $x$-axis is a square. Hint: See Examples 5 and 6.

## Hint

At position $x$ the square has side $2y = 2\sqrt{4-x^2}$, so the cross-section area is $4(4-x^2)$.

## Solution

The chord of the circle at $x$ has length $2\sqrt{4-x^2}$, which is the side of the square cross section. Then
$$V = \int_{-2}^{2}4(4-x^2)\,dx = 4\left[4x-\frac{x^3}{3}\right]_{-2}^{2} = 4\cdot\frac{32}{3} = \boxed{\frac{128}{3}}\approx 42.7.$$
