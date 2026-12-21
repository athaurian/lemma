---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 3
question_label: "Review: Span(S)"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-19-5c-coll-row-null-26-27april2023-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide review example from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diketahui

$$A = \begin{bmatrix} 1 & 10 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$

- $S$ = himpunan baris-baris $A$ $= \{(1, 10, 0), (0, 0, 1)\} \subseteq \mathbb{R}^{3}$
- $T$ = himpunan kolom-kolom $A$ $= \{(1, 0), (10, 0), (0, 1)\}$

Tentukan:

- $\operatorname{Span}(S) = \ldots$
- $\operatorname{Span}(T) = \ldots$
- himpunan semua solusi $A\mathbf{x} = 0$

## Hint

$\operatorname{Span}(S)$ is the set of all linear combinations of the two rows of $A$. For $A\mathbf{x} = 0$, write the two equations row by row. The second row involves only one variable.

## Solution

**Span of the rows.** Every element of $\operatorname{Span}(S)$ has the form

$$\alpha(1, 10, 0) + \beta(0, 0, 1) = (\alpha, 10\alpha, \beta), \qquad \alpha, \beta \in \mathbb{R},$$

so $\operatorname{Span}(S) = \{(a, 10a, b) : a, b \in \mathbb{R}\}$, the plane in $\mathbb{R}^{3}$ given by $y = 10x$. In particular it is a $2$-dimensional subspace, since $(1, 10, 0)$ and $(0, 0, 1)$ are independent.

**Span of the columns.** The set $T$ contains $(1, 0)$ and $(0, 1)$, which are independent in $\mathbb{R}^{2}$. Hence they already span the whole plane:

$$\operatorname{Span}(T) = \mathbb{R}^{2}.$$

The third column $(10, 0) = 10(1, 0)$ adds nothing.

**Solutions of $A\mathbf{x} = 0$.** With $\mathbf{x} = (x_1, x_2, x_3)^{T}$ the system is

$$x_1 + 10x_2 = 0, \qquad x_3 = 0.$$

Thus $x_1 = -10x_2$ and $x_3 = 0$, with $x_2$ free:

$$\mathbf{x} = \begin{bmatrix} -10t \\ t \\ 0 \end{bmatrix} = t\begin{bmatrix} -10 \\ 1 \\ 0 \end{bmatrix}, \qquad t \in \mathbb{R}.$$

The solution set is the line $\operatorname{span}\{(-10, 1, 0)\}$, which is $\operatorname{Null}(A)$.
