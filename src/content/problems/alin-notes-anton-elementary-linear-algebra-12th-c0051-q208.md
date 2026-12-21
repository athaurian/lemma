---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q208"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 45
question_label: "45"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

In the text we defined a matrix $A$ to be symmetric if $A^T=A$. Analogously, a matrix $A$ is said to be skew-symmetric if $A^T=-A$. Exercises 41–45 are concerned with matrices of this type.

45. Prove the following facts about skew-symmetric matrices.

(a) If $A$ is an invertible skew-symmetric matrix, then $A^{-1}$ is skew-symmetric.

(b) If $A$ and $B$ are skew-symmetric matrices, then so are $A^T$, $A+B$, $A-B$, and $kA$ for any scalar $k$.

## Hint

A matrix $M$ is skew-symmetric when $M^T=-M$. Use $(M^{-1})^T=(M^T)^{-1}$, $(M+N)^T=M^T+N^T$ and $(kM)^T=kM^T$.

## Solution

(a) If $A$ is invertible then $A^{-1}$ exists, and since $A^T=-A$,

$$(A^{-1})^T=(A^T)^{-1}=(-A)^{-1}=-A^{-1}$$

so $A^{-1}$ is skew-symmetric.

(b) Let $A^T=-A$ and $B^T=-B$.

$A^T$: $(A^T)^T=A=-A^T$, so $A^T$ is skew-symmetric.

$A+B$: $(A+B)^T=A^T+B^T=-A-B=-(A+B)$.

$A-B$: $(A-B)^T=A^T-B^T=-A+B=-(A-B)$.

$kA$: $(kA)^T=kA^T=k(-A)=-(kA)$.

So all four matrices are skew-symmetric.
