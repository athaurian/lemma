---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

In $R^3$ the shear in the $xy$-direction by a factor $k$ is the matrix transformation that moves each point $(x, y, z)$ parallel to the $xy$-plane to the new position $(x + kz, y + kz, z)$.

(a) Find the standard matrix for the shear in the $xy$-direction by a factor $k$.

(b) How would you define the shear in the $xz$-direction by a factor $k$ and the shear in the $yz$-direction by a factor $k$? What are the standard matrices for these matrix transformations?

## Hint

The $xy$-shear leaves $z$ fixed and shifts $x$ and $y$ by amounts proportional to $z$. For the other two, leave the remaining coordinate fixed and shift the other two by multiples of it.

## Solution

(a) The transformation is

$$\begin{bmatrix} x + kz \\ y + kz \\ z \end{bmatrix} = \begin{bmatrix} 1 & 0 & k \\ 0 & 1 & k \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix},$$

so the standard matrix is $\begin{bmatrix} 1 & 0 & k \\ 0 & 1 & k \\ 0 & 0 & 1 \end{bmatrix}$.

(b) By analogy, the shear in the $xz$-direction by a factor $k$ moves each point parallel to the $xz$-plane, leaving $y$ fixed: $(x, y, z) \mapsto (x + ky, y, z + ky)$. Its matrix is

$$\begin{bmatrix} 1 & k & 0 \\ 0 & 1 & 0 \\ 0 & k & 1 \end{bmatrix}.$$

The shear in the $yz$-direction by a factor $k$ leaves $x$ fixed: $(x, y, z) \mapsto (x, y + kx, z + kx)$, with matrix

$$\begin{bmatrix} 1 & 0 & 0 \\ k & 1 & 0 \\ k & 0 & 1 \end{bmatrix}.$$
