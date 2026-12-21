---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 29
question_label: "TF"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(g) determine whether the statement is true or false, and justify your answer.

(a) The image of the unit square under a one-to-one matrix operator is a square.

(b) A $2 \times 2$ invertible matrix operator has the geometric effect of a succession of shears, compressions, expansions, and reflections.

(c) The image of a line under an invertible matrix operator is a line.

(d) Every reflection operator on $\mathbb{R}^2$ is its own inverse.

(e) The matrix $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ represents reflection about a line.

(f) The matrix $\begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix}$ represents a shear.

(g) The matrix $\begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$ represents an expansion.

## Hint

Test each statement against the matrices of Section 4.11: shears have determinant $1$ and a unit eigenvector, reflections have determinant $-1$ and square to the identity, and expansions scale one coordinate direction.

## Solution

(a) False. A one-to-one matrix operator is invertible, and it maps the unit square to the parallelogram with edges $Ae_1$ and $Ae_2$. That parallelogram is a square only when $Ae_1$ and $Ae_2$ have equal length and are perpendicular. For example, the shear $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ is one-to-one and maps the unit square to the parallelogram with vertices $(0,0)$, $(1,0)$, $(2,1)$, $(1,1)$, which is not a square.

(b) True. Every invertible matrix is a product of elementary matrices. In the $2 \times 2$ case each elementary matrix is a shear, a compression or expansion (a diagonal scaling), or a reflection (a row interchange or a sign change), so the operator is a succession of these operations.

(c) True. This is part (a) of Theorem 4.11.1.

(d) True. If $R$ is the reflection about a line through the origin, applying $R$ twice returns every point to where it started, so $R^2 = I$. Equivalently, the reflection matrix satisfies $R^{-1} = R$.

(e) False. Its determinant is $1 \cdot (-1) - 1 \cdot 1 = -2$, while every reflection matrix has determinant $-1$. It also changes lengths: $(1,0)$ maps to $(1,1)$, whose length is $\sqrt{2}$.

(f) False. Its determinant is $1 \cdot 1 - (-2) \cdot 2 = 5$, while a shear matrix has determinant $1$. (The matrix is a rotation combined with an expansion, not a shear.)

(g) True. The matrix leaves the $x$-coordinate fixed and multiplies the $y$-coordinate by $3$, so it expands the $y$-direction by a factor $3$.
