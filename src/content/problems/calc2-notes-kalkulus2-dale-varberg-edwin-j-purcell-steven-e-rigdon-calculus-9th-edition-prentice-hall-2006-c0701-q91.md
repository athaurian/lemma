---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q91"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 17
question_label: "13.6 Exercise 17"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q91.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of the plane $Ax+By+Cz=D$ (where $A$, $B$, $C$, and $D$ are all positive) that lies in the first octant.

## Hint

Solve for $z$ and integrate the constant $\sqrt{1+z_x^2+z_y^2}$ over the triangle with intercepts $D/A$ and $D/B$.

## Solution

Here $z=\frac{D-Ax-By}{C}$, so $z_x=-\frac{A}{C}$, $z_y=-\frac{B}{C}$ and $$\sqrt{1+z_x^2+z_y^2} = \frac{\sqrt{A^2+B^2+C^2}}{C}.$$ The first-octant part projects onto the triangle with intercepts $D/A$ and $D/B$, of area $\frac{D^2}{2AB}$. Hence $$A = \frac{D^2}{2AB}\cdot\frac{\sqrt{A^2+B^2+C^2}}{C} = \boxed{\frac{D^2\sqrt{A^2+B^2+C^2}}{2ABC}}$$
