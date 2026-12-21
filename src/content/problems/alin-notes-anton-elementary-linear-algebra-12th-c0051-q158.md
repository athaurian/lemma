---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q158"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-systems"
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

22. Let $Ax=0$ be a homogeneous system of $n$ linear equations in $n$ unknowns, and let $Q$ be an invertible $n\times n$ matrix. Prove that $Ax=0$ has only the trivial solution if and only if $(QA)x=0$ has only the trivial solution.

## Hint

Compare the two solution sets. Since $Q$ is invertible, $Qy=0$ forces $y=0$.

## Solution

Write $(QA)x=Q(Ax)$. Because $Q$ is invertible, $Qy=0$ if and only if $y=Q^{-1}0=0$. Taking $y=Ax$,
$$(QA)x=0\iff Q(Ax)=0\iff Ax=0.$$

So the two systems $Ax=0$ and $(QA)x=0$ have exactly the same solution set. Therefore one of them has only the trivial solution if and only if the other does.

The same conclusion follows from invertibility: $A$ is invertible if and only if $QA$ is invertible, since $Q$ is invertible and $A=Q^{-1}(QA)$.
