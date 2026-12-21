---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q91"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es93"
question_number: 7
question_label: "7"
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

How many flops are required to compute $cA$?

## Hint

Count one multiplication per entry.

## Solution

The matrix $cA$ has $n^2$ entries, and each is computed with one multiplication $c\,a_{ij}$. So $cA$ requires $n^2$ flops.
