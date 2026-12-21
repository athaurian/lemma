---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q113.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, compute $(T_2 \circ T_1)(x, y)$.

12. $T_1(x, y) = (2x, -3y, x + y)$, $T_2(x, y, z) = (x - y, y + z)$

## Hint

Apply $T_1$ first to get a triple, then substitute its three components into $T_2$.

## Solution

$$(T_2 \circ T_1)(x, y) = T_2(2x, -3y, x + y) = (2x - (-3y), -3y + (x + y)) = (2x + 3y, x - 2y).$$
