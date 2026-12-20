---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q431"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 18
question_label: "11.4 Exercise 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q431.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 587)"
rubric_files: []
has_diagram: false
---

## Problem

18. Find the equation of the plane through $(2, -1, 4)$ that is perpendicular to both the planes $x + y + z = 2$ and $x - y - z = 4$.

## Hint

The normal is the cross product of the two given normals.

## Solution

$$\mathbf{n} = \langle 1, 1, 1\rangle\times\langle 1, -1, -1\rangle = \langle 0, 2, -2\rangle,$$

which is parallel to $\langle 0, 1, -1\rangle$. Thus

$$0(x - 2) + (y + 1) - (z - 4) = 0 \quad\Longrightarrow\quad y - z + 5 = 0.$$