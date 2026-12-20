---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q67"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 35
question_label: "35"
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

Can a matrix with a row of zeros or a column of zeros have an inverse? Explain.

## Hint

Think about what a row or column of zeros does to the product $AB$.

## Solution

No. If $A$ has a row of zeros, then for any $B$ the corresponding row of $AB$ is a row of zeros, so $AB$ cannot equal $I$, which has no zero row. If $A$ has a column of zeros, then for any $B$ the corresponding column of $BA$ is a column of zeros, so $BA$ cannot equal $I$. In either case $A$ has no inverse.
