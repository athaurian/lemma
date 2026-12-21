---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-transformations"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 522)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : V \to V$ be a linear operator. Prove that $T$ is one-to-one if and only if $\det(T) \neq 0$.

## Hint

On a finite-dimensional space, $T$ is one-to-one exactly when it is invertible, and $\det(T)$ is the determinant of any matrix representation.

## Solution

Let $A = [T]_B$ be the matrix of $T$ relative to a basis $B$ of $V$, so $\det(T) = \det(A)$.

($\Rightarrow$) If $T$ is one-to-one, then $\operatorname{nullity}(T) = 0$, so by the dimension theorem $\operatorname{rank}(T) = \dim V$, which means $A$ is invertible. Hence $\det(A) \neq 0$.

($\Leftarrow$) If $\det(T) \neq 0$, then $A$ is invertible. For any $x$ with $T(x) = 0$, we have $A[x]_B = 0$, hence $[x]_B = 0$ and $x = 0$. Thus the kernel is trivial and $T$ is one-to-one.

For finite-dimensional $V$ this is exactly the statement that $T$ is invertible if and only if $\det(T) \neq 0$.
