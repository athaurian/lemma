---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 117)"
rubric_files: []
has_diagram: false
---

## Problem

What can you say about the consistency or inconsistency of a linear system of three equations in five unknowns whose coefficient matrix has three pivot columns?

## Hint

Three pivot columns in a matrix with three rows means a pivot in every row. Then count the free variables.

## Solution

The coefficient matrix is $3 \times 5$ and has three pivot columns, hence rank $3$, one pivot per row. As in Exercise 28, the augmented matrix also has rank $3$, so the system is consistent for every right-hand side.

There are five unknowns and three pivots, so $5 - 3 = 2$ variables are free. Whenever the system is consistent its solutions form a two-parameter family, so it has infinitely many solutions. It is never inconsistent.
