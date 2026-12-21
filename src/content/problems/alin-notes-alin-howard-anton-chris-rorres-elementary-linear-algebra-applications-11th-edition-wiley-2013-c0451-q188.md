---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q188"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 495 / book p. 481)"
rubric_files: []
has_diagram: false
---

## Problem

22. Prove that if $T : V \to W$ is the zero transformation, then the matrix for $T$ with respect to any bases for $V$ and $W$ is a zero matrix.

## Hint

The $j$-th column of $[T]_{B',B}$ is $[T(b_j)]_{B'}$. What is $T(b_j)$ for the zero transformation, and what are the coordinates of the zero vector?

## Solution

Let $B = \{b_1, \dots, b_n\}$ be any basis for $V$ and $B'$ any basis for $W$. For the zero transformation, $T(b_j) = 0$ for every $j$. The coordinate vector of the zero vector in any basis is the zero vector, $[0]_{B'} = (0, \dots, 0)^T$. Hence every column of $[T]_{B',B}$ is zero, so $[T]_{B',B}$ is the zero matrix.
