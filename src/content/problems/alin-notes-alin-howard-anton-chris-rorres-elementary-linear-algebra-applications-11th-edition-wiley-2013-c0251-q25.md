---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 25
question_label: "4.7 Exercise 25"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q25.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 262 / book p. 248)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) Find all $2 \times 2$ matrices whose null space is the line $3x - 5y = 0$.

(b) Describe the null spaces of the following matrices:

$$A = \begin{bmatrix} 1 & 4 \\ 0 & 5 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 0 \\ 0 & 5 \end{bmatrix}, \quad C = \begin{bmatrix} 6 & 2 \\ 3 & 1 \end{bmatrix}, \quad D = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$$

## Hint

The null space of a $2 \times 2$ matrix is the orthogonal complement of its row space. A line through the origin with direction $(5, 3)$ has orthogonal complement spanned by $(3, -5)$.

## Solution

**(a)** The null space is the line through the origin spanned by $(5, 3)$, so every row must be orthogonal to $(5, 3)$, that is, a multiple of $(3, -5)$. The matrix must be nonzero to have a one-dimensional null space. Hence all matrices

$$\begin{bmatrix} 3a & -5a \\ 3b & -5b \end{bmatrix}, \qquad (a, b) \neq (0, 0).$$

**(b)** $A$ and $B$ both have determinant 5 and rank 2, so their null spaces are $\{\mathbf{0}\}$. $C$ has rank 1 with rows multiples of $(3, 1)$, so its null space is the line $3x + y = 0$. $D$ is the zero matrix, so its null space is all of $\mathbb{R}^2$.
