---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q231"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Review and Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-preview11"
question_number: 13
question_label: "Preview Problem 13"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q231.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 563)"
rubric_files: []
has_diagram: false
---

## Problem

13. Find the point on the line $y = 2x + 1$ that is closest to the point $(0, 3)$. What is the minimum distance between the point and the line?

## Hint

The closest point is the foot of the perpendicular from $(0,3)$ to the line.

## Solution

The line is $2x - y + 1 = 0$, so the distance from $(0,3)$ is

$$d = \frac{|2(0) - 3 + 1|}{\sqrt{4 + 1}} = \frac{2}{\sqrt5} = \frac{2\sqrt5}{5}.$$

The perpendicular through $(0,3)$ has slope $-1/2$, so $y = 3 - x/2$. Intersecting with $y = 2x + 1$:

$$2x + 1 = 3 - \frac{x}{2} \quad\Longrightarrow\quad \frac52 x = 2 \quad\Longrightarrow\quad x = \frac45, \quad y = \frac{13}{5}.$$

The closest point is $(4/5, 13/5)$ and the minimum distance is $2/\sqrt5$.