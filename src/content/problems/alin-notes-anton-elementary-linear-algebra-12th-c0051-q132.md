---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

31. Prove that if $A$ and $B$ are $m\times n$ matrices, then $A$ and $B$ are row equivalent if and only if $A$ and $B$ have the same reduced row echelon form.

## Hint

Use that every matrix is row equivalent to its reduced row echelon form, and that this form is unique.

## Solution

($\Rightarrow$) Suppose $A$ and $B$ are row equivalent, and let $R_A$ and $R_B$ be their reduced row echelon forms. Then $A\sim R_A$ and $B\sim R_B$. Since $A\sim B$, we get $R_A\sim R_B$. Two matrices in reduced row echelon form that are row equivalent must be equal, since row equivalence preserves the leading-entry positions and the reduced echelon form is unique. Hence $R_A=R_B$.

($\Leftarrow$) If $A$ and $B$ have the same reduced row echelon form $R$, then $A\sim R$ and $B\sim R$. Row equivalence is an equivalence relation, so $A\sim B$.
