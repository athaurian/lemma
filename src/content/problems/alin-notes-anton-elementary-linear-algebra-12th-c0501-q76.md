---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q76"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q76.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\{e_1, e_2, e_3, e_4\}$ be the standard basis for the vector space $R^4$, and let $T : R^4 \to R^3$ be the linear transformation for which

$$T(e_1) = (1, 2, 1), \quad T(e_2) = (0, 1, 0),$$
$$T(e_3) = (1, 3, 0), \quad T(e_4) = (1, 1, 1).$$

(a) Find bases for the range and kernel of $T$.

(b) Find the rank and nullity of $T$.

## Hint

The standard matrix $A$ has columns $T(e_1), \ldots, T(e_4)$. Find its column space and null space.

## Solution

The standard matrix is

$$A = \begin{bmatrix} 1 & 0 & 1 & 1 \\ 2 & 1 & 3 & 1 \\ 1 & 0 & 0 & 1 \end{bmatrix},$$

with reduced row echelon form

$$\begin{bmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & 0 \end{bmatrix}.$$

(a) The pivot columns are the first three, so a basis for the range is

$$\{(1, 2, 1), (0, 1, 0), (1, 3, 0)\}.$$

The null space is spanned by $(-1, 1, 0, 1)$, so a basis for the kernel is $\{(-1, 1, 0, 1)\}$.

(b) $\operatorname{rank}(T) = 3$ and $\operatorname{nullity}(T) = 1$ (note $3 + 1 = 4$, the dimension of the domain).
