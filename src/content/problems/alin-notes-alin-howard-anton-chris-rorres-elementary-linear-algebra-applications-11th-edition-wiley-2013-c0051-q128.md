---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 74 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that if $A$ is an invertible matrix and $B$ is row equivalent to $A$, then $B$ is also invertible.

## Hint

Row equivalence means $B=E_k\cdots E_1A$ with elementary (hence invertible) matrices $E_i$.

## Solution

If $B$ is row equivalent to $A$, then there are elementary matrices $E_1,\dots,E_k$ with $B=E_k\cdots E_1A$. Each $E_i$ is invertible, and $A$ is invertible by hypothesis. A product of invertible matrices is invertible, so $B$ is invertible (with $B^{-1}=A^{-1}E_1^{-1}\cdots E_k^{-1}$).
