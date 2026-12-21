---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 79
question_label: "8.1 Exercise 15"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q79.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : M_{22} \to M_{22}$ be the dilation operator with factor $k = 3$.

a. Find $T\left(\begin{bmatrix} 1 & 2 \\ -4 & 3 \end{bmatrix}\right)$.

b. Find the rank and nullity of $T$.

## Hint

A dilation multiplies every vector by $k$, and for $k \neq 0$ it is invertible.

## Solution

**a.** $T\left(\begin{bmatrix} 1 & 2 \\ -4 & 3 \end{bmatrix}\right) = 3\begin{bmatrix} 1 & 2 \\ -4 & 3 \end{bmatrix} = \begin{bmatrix} 3 & 6 \\ -12 & 9 \end{bmatrix}$.

**b.** Since $k = 3 \neq 0$, $T$ is invertible, so $\ker(T) = \{0\}$ and $R(T) = M_{22}$. Hence $\operatorname{rank}(T) = 4$ and $\operatorname{nullity}(T) = 0$.
