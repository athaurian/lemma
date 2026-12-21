---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es93"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 528 / book p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-10, $A$ and $B$ are $n \times n$ matrices and $c$ is a real number.

How many flops are required to compute $A + B$?

## Hint

Count one addition per entry.

## Solution

The matrix $A + B$ has $n^2$ entries, and each is computed with one addition $a_{ij} + b_{ij}$. So $A + B$ requires $n^2$ flops.
