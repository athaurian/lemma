---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q82"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 7
question_label: "13.6 Exercise 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q82.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of the conical surface $x^2+y^2=z^2$ that is directly over the triangle in the $xy$-plane with vertices $(0,0)$, $(4,0)$, and $(0,4)$

## Hint

For $z=\sqrt{x^2+y^2}$, $\sqrt{1+z_x^2+z_y^2}=\sqrt{2}$.

## Solution

Take $z=\sqrt{x^2+y^2}$. Then $z_x=\frac{x}{z}$, $z_y=\frac{y}{z}$ and $$\sqrt{1+z_x^2+z_y^2} = \sqrt{1+\frac{x^2+y^2}{z^2}} = \sqrt{2}.$$ The triangle has area $\frac{1}{2}\cdot 4\cdot 4=8$, so $$A = 8\sqrt{2}.$$
