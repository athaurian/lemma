---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q160"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

24. Use part (a) of Theorem 1.6.3 to prove part (b).

## Hint

Theorem 1.6.3(a) says that $BA=I_n$ forces $B=A^{-1}$ for square matrices. Under the hypothesis $AB=I_n$, first show that $B$ is invertible.

## Solution

Theorem 1.6.3(a) states that if $A$ and $B$ are square and $BA=I_n$, then $B=A^{-1}$. Part (b) states that if $AB=I_n$, then $B=A^{-1}$.

Assume $AB=I_n$. First, the system $Bx=0$ has only the trivial solution: if $Bx=0$, then
$$x=I_nx=(AB)x=A(Bx)=A0=0.$$
By Theorem 1.6.4, $B$ is invertible.

Multiplying $AB=I_n$ on the right by $B^{-1}$ gives $A=B^{-1}$, and therefore
$$BA=B^{-1}B=I_n.$$
Applying part (a) of Theorem 1.6.3 to $BA=I_n$ yields $B=A^{-1}$, which is the assertion of part (b).
