---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q114.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-14, compute $(T_3 \circ T_2 \circ T_1)(x, y)$.

13. $T_1(x, y) = (-2y, 3x, x - 2y)$, $T_2(x, y, z) = (y, z, x)$, $T_3(x, y, z) = (x + z, y - z)$

## Hint

Compose from the inside out: first $T_1$, then $T_2$, then $T_3$.

## Solution

$$T_1(x, y) = (-2y, 3x, x - 2y),$$
$$T_2(-2y, 3x, x - 2y) = (3x, x - 2y, -2y),$$
$$T_3(3x, x - 2y, -2y) = (3x + (-2y), (x - 2y) - (-2y)) = (3x - 2y, x).$$
Hence $(T_3 \circ T_2 \circ T_1)(x, y) = (3x - 2y, x)$.
