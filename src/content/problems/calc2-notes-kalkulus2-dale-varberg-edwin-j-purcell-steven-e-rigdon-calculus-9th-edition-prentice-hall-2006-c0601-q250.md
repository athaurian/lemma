---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q250"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Chapter 11 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-review"
question_number: 14
question_label: "11.10 Sample Test 14"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q250.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 623 / book p. 614)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a Cartesian equation of the plane through the three points $(2,3,-1)$, $(-1,5,2)$, and $(-4,-2,2)$.

## Hint

The normal is the cross product of two edge vectors.

## Solution

$\mathbf{v}_1 = (-3,2,3)$ and $\mathbf{v}_2 = (-6,-5,3)$, so

$$\mathbf{n} = \mathbf{v}_1\times\mathbf{v}_2 = (6+15,\, -(-9+18),\, 15+12) = (21,-9,27) \sim (7,-3,9).$$

Using $(2,3,-1)$:

$$7(x-2)-3(y-3)+9(z+1) = 0 \implies 7x-3y+9z = -4.$$

Check: $7(-1)-3(5)+9(2) = -4$ and $7(-4)-3(-2)+9(2) = -4$.
