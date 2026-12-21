---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q189"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 495 / book p. 481)"
rubric_files: []
has_diagram: false
---

## Problem

23. Prove that if $B$ and $B'$ are the standard bases for $\mathbb{R}^n$ and $\mathbb{R}^m$, respectively, then the matrix for a linear transformation $T : \mathbb{R}^n \to \mathbb{R}^m$ relative to the bases $B$ and $B'$ is the standard matrix for $T$.

## Hint

The $j$-th column of $[T]_{B',B}$ is $[T(e_j)]_{B'}$. The coordinate vector of a vector in the standard basis is just the vector itself.

## Solution

Let $B = \{e_1, \dots, e_n\}$ and $B' = \{e'_1, \dots, e'_m\}$ be the standard bases, and let $A$ be the standard matrix of $T$, so $T(x) = Ax$ for every $x$.

The $j$-th column of $[T]_{B',B}$ is the coordinate vector $[T(e_j)]_{B'}$. Since $T(e_j) = Ae_j$ is the $j$-th column of $A$, and since coordinates in the standard basis are the vector's own entries, $[T(e_j)]_{B'} = Ae_j$. Hence the $j$-th column of $[T]_{B',B}$ equals the $j$-th column of $A$ for every $j$, so $[T]_{B',B} = A$.
