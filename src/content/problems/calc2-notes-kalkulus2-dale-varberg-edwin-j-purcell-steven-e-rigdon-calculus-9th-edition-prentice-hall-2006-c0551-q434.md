---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q434"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 21
question_label: "11.4 Exercise 21"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q434.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 587)"
rubric_files: []
has_diagram: false
---

## Problem

21. Find the equation of the plane through $(6, 2, -1)$ and perpendicular to the line of intersection of the planes $4x - 3y + 2z + 5 = 0$ and $3x + 2y - z + 11 = 0$.

## Hint

The line of intersection has direction equal to the cross product of the two normals, and that direction is the normal of the required plane.

## Solution

$$\mathbf{d} = \langle 4, -3, 2\rangle\times\langle 3, 2, -1\rangle = \langle -1, 10, 17\rangle.$$

So the plane is

$$-(x - 6) + 10(y - 2) + 17(z + 1) = 0 \quad\Longrightarrow\quad x - 10y - 17z - 3 = 0.$$