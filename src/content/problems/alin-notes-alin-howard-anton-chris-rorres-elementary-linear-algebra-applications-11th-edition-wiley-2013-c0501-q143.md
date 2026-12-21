---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q143.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 546 / book p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

Find the equation of the conic section that passes through the points $(0, 0)$, $(0, -1)$, $(2, 0)$, $(2, -5)$, and $(4, -1)$.

## Hint

Write the general conic $c_1x^2 + c_2xy + c_3y^2 + c_4x + c_5y + c_6 = 0$ and substitute the five points.

## Solution

Substituting the five points into the general conic gives a homogeneous system. Its solution space is one-dimensional, spanned by $(1, 2, 1, -2, 1, 0)$:
\[x^2 + 2xy + y^2 - 2x + y = 0.\]
Equivalently, $(x + y)^2 - (2x - y) = 0$. Substituting each point confirms the equation: for example, $(2, -5)$ gives $4 - 20 + 25 - 4 - 5 = 0$.
