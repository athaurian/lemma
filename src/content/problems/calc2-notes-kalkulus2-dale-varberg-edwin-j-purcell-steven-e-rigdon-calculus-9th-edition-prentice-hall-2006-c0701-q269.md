---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q269"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Review Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 25
question_label: "Chapter 14 Review Preview Problem 25"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q269.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 739)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a unit normal vector to the graph of $x^2 + y^2 + z^2 = 169$ at the point $(3,4,12)$.

## Hint

For a level surface $F(x,y,z) = 0$, a normal vector is $\nabla F$. Normalize it.

## Solution

Let $F(x,y,z) = x^2 + y^2 + z^2 - 169$. Then

$$\nabla F = (2x,\ 2y,\ 2z), \qquad \nabla F(3,4,12) = (6,\ 8,\ 24).$$

The length is $\sqrt{36 + 64 + 576} = \sqrt{676} = 26$, so a unit normal is

$$\boxed{\left(\frac{3}{13},\ \frac{4}{13},\ \frac{12}{13}\right)}$$

(or its negative). Note that $(3,4,12)$ is on the sphere since $9 + 16 + 144 = 169$.
