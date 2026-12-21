---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q159"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 23
question_label: "23"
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

23. Let $Ax=b$ be any consistent system of linear equations, and let $x_1$ be a fixed solution. Prove that every solution to the system can be written in the form $x=x_1+x_0$, where $x_0$ is a solution to $Ax=0$. Prove also that every matrix of this form is a solution.

## Hint

Subtract the fixed solution from an arbitrary solution, and add a solution of the homogeneous system to the fixed solution.

## Solution

Let $x_1$ be a fixed solution, so $Ax_1=b$.

First part. Let $x$ be any solution of $Ax=b$. Then
$$A(x-x_1)=Ax-Ax_1=b-b=0.$$
So $x_0=x-x_1$ satisfies $Ax_0=0$, and $x=x_1+x_0$.

Second part. Let $x_0$ be any solution of $Ax=0$ and set $x=x_1+x_0$. Then
$$Ax=A(x_1+x_0)=Ax_1+Ax_0=b+0=b,$$
so $x$ is a solution of $Ax=b$.

Together the two parts show that the solution set of the consistent system $Ax=b$ is exactly the set of matrices $x_1+x_0$ with $Ax_0=0$.
