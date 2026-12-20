---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q90"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 15
question_label: "13.6 Exercise 15"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q90.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of $z=9-x^2-y^2$ above the plane $z=5$.

## Hint

The plane $z=5$ cuts the paraboloid in $x^2+y^2=4$, so the projection is $r\le 2$.

## Solution

The condition $9-x^2-y^2\ge 5$ gives $x^2+y^2\le 4$, so the projection is the disk $r\le 2$. With $z_x=-2x$, $z_y=-2y$, $$\sqrt{1+z_x^2+z_y^2} = \sqrt{1+4r^2}.$$ $$A = \int_0^{2\pi}\int_0^2\sqrt{1+4r^2}\,r\,dr\,d\theta = 2\pi\cdot\frac{1}{12}\left[17^{3/2}-1\right] = \boxed{\frac{\pi(17\sqrt{17}-1)}{6}}$$
