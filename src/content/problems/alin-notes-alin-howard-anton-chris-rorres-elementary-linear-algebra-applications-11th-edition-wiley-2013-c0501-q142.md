---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q142.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 546 / book p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

Find the equations of the circles that pass through the following points:

(a) $(2, 6)$, $(2, 0)$, $(5, 3)$

(b) $(2, -2)$, $(3, 5)$, $(-4, 6)$

## Hint

Use Equation (9), the determinant form with rows $(x^2 + y^2, x, y, 1)$, or solve $x^2 + y^2 + Dx + Ey + F = 0$ for the three points.

## Solution

(a) Solving $x^2 + y^2 + Dx + Ey + F = 0$ at the three points gives $D = -4$, $E = -6$, $F = 4$, so
\[x^2 + y^2 - 4x - 6y + 4 = 0.\]
This is the circle with center $(2, 3)$ and radius $3$.

(b) Here $D = 2$, $E = -4$, $F = -20$, so
\[x^2 + y^2 + 2x - 4y - 20 = 0,\]
the circle with center $(-1, 2)$ and radius $5$.
