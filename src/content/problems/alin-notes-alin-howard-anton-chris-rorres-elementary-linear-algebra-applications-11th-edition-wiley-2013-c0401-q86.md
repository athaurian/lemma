---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

29. The result in Exercise 27(a) has an analog for $3 \times 3$ orthogonal matrices. It can be proved that multiplication by a $3 \times 3$ orthogonal matrix $A$ is a rotation about some line through the origin of $R^3$ if $\det(A) = 1$ and is a reflection about some coordinate plane followed by a rotation about some line through the origin if $\det(A) = -1$. Use the first of these facts and Theorem 7.1.2 to prove that any composition of rotations about lines through the origin in $R^3$ can be accomplished by a single rotation about an appropriate line through the origin.

## Hint

A composition corresponds to a product of orthogonal matrices with determinant 1. Use parts (c) and (d) of Theorem 7.1.2.

## Solution

Let $A_1, \dots, A_k$ be the matrices of rotations about lines through the origin. Each $A_i$ is orthogonal with $\det A_i = 1$. By Theorem 7.1.2, the product $A = A_k\cdots A_1$ is orthogonal, and
$$\det A = \det A_k\cdots \det A_1 = 1.$$
By the stated fact, multiplication by the $3 \times 3$ orthogonal matrix $A$ with determinant 1 is a rotation about some line through the origin. Hence the composition is a single rotation about an appropriate line.
