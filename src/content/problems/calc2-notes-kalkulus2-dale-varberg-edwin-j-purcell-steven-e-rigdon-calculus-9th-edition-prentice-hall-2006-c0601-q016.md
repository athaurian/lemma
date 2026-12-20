---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q016"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 16
question_label: "11.6 Exercise 16"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q016.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the symmetric equations of the line through $(2,-4,5)$ that is parallel to the plane $3x+y-2z = 5$ and perpendicular to the line

$$\frac{x+8}{2} = \frac{y-5}{3} = \frac{z-1}{-1}.$$

## Hint

The direction must be perpendicular to the plane's normal and to the given line's direction, so take their cross product.

## Solution

The desired direction $\mathbf{d}$ satisfies $\mathbf{d}\cdot(3,1,-2) = 0$ and $\mathbf{d}\cdot(2,3,-1) = 0$, so

$$\mathbf{d} = (3,1,-2) \times (2,3,-1) = (5,-1,7).$$

Hence

$$\frac{x-2}{5} = \frac{y+4}{-1} = \frac{z-5}{7}.$$
