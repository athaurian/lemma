---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q031"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 31
question_label: "4.9 Exercise 31"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q031.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

31. Let $A$ be a $5 \times 7$ matrix with rank 4.

a. What is the dimension of the solution space of $A\mathbf{x} = \mathbf{0}$?

b. Is $A\mathbf{x} = \mathbf{b}$ consistent for all vectors $\mathbf{b}$ in $\mathbb{R}^5$? Explain.

## Hint

The solution space of $A\mathbf{x} = \mathbf{0}$ is the null space. For part (b), compare the rank with the number of rows.

## Solution

**a.** By Formula (4) with $n = 7$, the dimension of the solution space is $\operatorname{nullity}(A) = 7 - 4 = 3$.

**b.** No. The column space of $A$ has dimension $\operatorname{rank}(A) = 4$, so it is a proper subspace of $\mathbb{R}^5$ (which has dimension 5). Hence there are vectors $\mathbf{b}$ in $\mathbb{R}^5$ that are not in the column space, and for those $A\mathbf{x} = \mathbf{b}$ is inconsistent.
