---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

Can a matrix with two identical rows or two identical columns have an inverse? Explain.

## Hint

Subtract one of the identical rows from the other.

## Solution

No. If $A$ has two identical rows, then subtracting one from the other by an elementary row operation produces a matrix with a row of zeros. Elementary row operations do not change whether a matrix is invertible (they correspond to multiplication by invertible elementary matrices), so $A$ is not invertible. For two identical columns, transpose: $A^T$ has two identical rows, hence is not invertible, and $A$ is invertible only if $A^T$ is.
