---
id: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Transformasi Linier"
paper_slug: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25"
question_number: 5
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8 bag 1 shared Transformasi Linier komplit 27 Nov 25.pdf (p. 20)"
rubric_files: []
has_diagram: false
---
## Problem

Didefinisikan fungsi $T: \mathbb{R}^3 \to \mathbb{R}^2$

$$T: \begin{bmatrix} a \\ b \\ c \end{bmatrix} \mapsto \begin{bmatrix} 2a + b + c \\ 3b \end{bmatrix}.$$

Buktikan bahwa $T$ merupakan transformasi linier.

## Hint

Write two general vectors of $\mathbb{R}^3$ and a scalar, then verify additivity and homogeneity component by component.

## Solution

Let $u = (a_1, b_1, c_1)$ and $w = (a_2, b_2, c_2)$ in $\mathbb{R}^3$ and let $k$ be a scalar.

**Additivity.** Vector addition is componentwise:

$$T(u + w) = T(a_1 + a_2,\, b_1 + b_2,\, c_1 + c_2) = \begin{bmatrix} 2(a_1 + a_2) + (b_1 + b_2) + (c_1 + c_2) \\ 3(b_1 + b_2) \end{bmatrix}.$$

Separate the first components and the second components:

$$= \begin{bmatrix} 2a_1 + b_1 + c_1 \\ 3b_1 \end{bmatrix} + \begin{bmatrix} 2a_2 + b_2 + c_2 \\ 3b_2 \end{bmatrix} = T(u) + T(w).$$

**Homogeneity.**

$$T(ku) = T(ka_1, kb_1, kc_1) = \begin{bmatrix} 2ka_1 + kb_1 + kc_1 \\ 3kb_1 \end{bmatrix} = k\begin{bmatrix} 2a_1 + b_1 + c_1 \\ 3b_1 \end{bmatrix} = k\,T(u).$$

Both properties are satisfied, so $T$ is a linear transformation. Equivalently, $T(x) = Ax$ with

$$A = \begin{bmatrix} 2 & 1 & 1 \\ 0 & 3 & 0 \end{bmatrix},$$

and multiplication by a fixed matrix is always linear.
