---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 116)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $A$ is invertible, then $A + B$ and $I + BA^{-1}$ are both invertible or both not invertible.

## Hint

Factor: $A + B = (I + BA^{-1})A$.

## Solution

Since $A$ is invertible,

$$A + B = A + BA^{-1}A = (I + BA^{-1})A.$$

A product of square matrices is invertible if and only if each factor is invertible. The factor $A$ is invertible by hypothesis, so $A + B$ is invertible if and only if $I + BA^{-1}$ is invertible. Hence they are both invertible or both not invertible.
