---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q227"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Review and Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-preview11"
question_number: 9
question_label: "Preview Problem 9"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q227.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 563)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, find the length of the given curve.

9. $x = t$, $y = 3t^{3/2}$, $0 \le t \le 4$

## Hint

Use $L = \int_0^4 \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt$.

## Solution

$dx/dt = 1$ and $dy/dt = \frac92 t^{1/2}$, so

$$L = \int_0^4\sqrt{1 + \frac{81}{4}t}\,dt = \frac{4}{81}\cdot\frac23\left[\left(1 + \frac{81}{4}t\right)^{3/2}\right]_0^4 = \frac{8}{243}\left(82\sqrt{82} - 1\right) \approx 24.4.$$