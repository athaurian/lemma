---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q207"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 44
question_label: "44"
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

44. Prove that every square matrix $A$ can be expressed as the sum of a symmetric matrix and a skew-symmetric matrix. [Hint: Note the identity $A=\frac{1}{2}(A+A^T)+\frac{1}{2}(A-A^T)$.]

## Hint

Use the identity in the hint and check that the first summand is symmetric while the second is skew-symmetric.

## Solution

Let

$$S=\frac{1}{2}(A+A^T),\qquad K=\frac{1}{2}(A-A^T)$$

Then $S+K=\frac{1}{2}(A+A^T)+\frac{1}{2}(A-A^T)=A$. Moreover, using $(A^T)^T=A$ and the linearity of the transpose,

$$S^T=\frac{1}{2}(A^T+A)=S,\qquad K^T=\frac{1}{2}(A^T-A)=-K$$

so $S$ is symmetric and $K$ is skew-symmetric. Hence $A=S+K$ is the sum of a symmetric and a skew-symmetric matrix. The decomposition is unique, since $S$ and $K$ are determined by $A$.
