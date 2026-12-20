---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q403"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps113"
question_number: 77
question_label: "11.3 Exercise 77"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q403.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 583)"
rubric_files: []
has_diagram: false
---

## Problem

77. Find the distance from the sphere $x^2 + y^2 + z^2 + 2x + 6y - 8z = 0$ to the plane $3x + 4y + z = 15$.

## Hint

Complete the squares for the sphere and compute the distance from its center to the plane.

## Solution

$$(x+1)^2 + (y+3)^2 + (z-4)^2 = 1 + 9 + 16 = 26,$$

so the center is $(-1,-3,4)$ and the radius is $\sqrt{26}$. The distance from the center to the plane is

$$\frac{|-3 - 12 + 4 - 15|}{\sqrt{9+16+1}} = \frac{26}{\sqrt{26}} = \sqrt{26},$$

which equals the radius. The plane is tangent to the sphere, so the distance from the sphere to the plane is $0$.
