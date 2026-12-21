---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 69
question_label: "8.1 Exercise 5"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–9, determine whether the mapping $T$ is a linear transformation, and if so, find its kernel.

$T : M_{22} \to M_{23}$, where $B$ is a fixed $2 \times 3$ matrix and $T(A) = AB$.

## Hint

Use distributivity of matrix multiplication, and describe the kernel through the rows of $A$ and the columns of $B$.

## Solution

The map is **linear**, since
$$T(A_1+A_2) = (A_1+A_2)B = A_1B + A_2B = T(A_1)+T(A_2), \qquad T(kA) = (kA)B = k(AB) = kT(A).$$

The kernel is $\{A \in M_{22} : AB = 0\}$. The $(i,j)$ entry of $AB$ is the dot product of row $i$ of $A$ with column $j$ of $B$, so $AB = 0$ exactly when every row of $A$ lies in the orthogonal complement of the column space of $B$, that is, in the null space of $B^{T}$. Hence
$$\ker(T) = \{A : \text{each row of } A \text{ lies in } \operatorname{null}(B^{T})\},$$
which has dimension $2(2 - \operatorname{rank}(B))$. In particular, if $\operatorname{rank}(B) = 2$ then the kernel is $\{0\}$, and if $B = 0$ the kernel is all of $M_{22}$.
