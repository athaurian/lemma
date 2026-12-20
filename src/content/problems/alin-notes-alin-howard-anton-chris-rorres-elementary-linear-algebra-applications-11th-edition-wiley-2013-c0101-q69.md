---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 117)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that an invertible matrix $A$ is partitioned as

$$A = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}$$

Show that

$$A^{-1} = \begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix}$$

where

$$B_{11} = (A_{11} - A_{12}A_{22}^{-1}A_{21})^{-1}, \quad B_{12} = -B_{11}A_{12}A_{22}^{-1},$$

$$B_{21} = -A_{22}^{-1}A_{21}B_{11}, \quad B_{22} = (A_{22} - A_{21}A_{11}^{-1}A_{12})^{-1}$$

provided all the inverses in these formulas exist.

## Hint

Use the block factorization $A = \begin{bmatrix} I & A_{12}A_{22}^{-1} \\ 0 & I \end{bmatrix}\begin{bmatrix} S & 0 \\ 0 & A_{22} \end{bmatrix}\begin{bmatrix} I & 0 \\ A_{22}^{-1}A_{21} & I \end{bmatrix}$ with $S = A_{11} - A_{12}A_{22}^{-1}A_{21}$, and invert each factor.

## Solution

Let $S = A_{11} - A_{12}A_{22}^{-1}A_{21}$. Multiplying the three factors

$$\begin{bmatrix} I & A_{12}A_{22}^{-1} \\ 0 & I \end{bmatrix}\begin{bmatrix} S & 0 \\ 0 & A_{22} \end{bmatrix}\begin{bmatrix} I & 0 \\ A_{22}^{-1}A_{21} & I \end{bmatrix}$$

gives $\begin{bmatrix} S & A_{12} \\ 0 & A_{22} \end{bmatrix}$ for the last two, and then $\begin{bmatrix} S + A_{12}A_{22}^{-1}A_{21} & A_{12} \\ A_{21} & A_{22} \end{bmatrix} = A$.

Inverting the factors reverses their order, and each factor has an obvious inverse:

$$A^{-1} = \begin{bmatrix} I & 0 \\ -A_{22}^{-1}A_{21} & I \end{bmatrix}\begin{bmatrix} S^{-1} & 0 \\ 0 & A_{22}^{-1} \end{bmatrix}\begin{bmatrix} I & -A_{12}A_{22}^{-1} \\ 0 & I \end{bmatrix}.$$

Multiplying the first two factors:

$$\begin{bmatrix} S^{-1} & 0 \\ -A_{22}^{-1}A_{21}S^{-1} & A_{22}^{-1} \end{bmatrix}.$$

Multiplying by the third:

$$A^{-1} = \begin{bmatrix} S^{-1} & -S^{-1}A_{12}A_{22}^{-1} \\ -A_{22}^{-1}A_{21}S^{-1} & A_{22}^{-1} + A_{22}^{-1}A_{21}S^{-1}A_{12}A_{22}^{-1} \end{bmatrix}.$$

The upper-left, upper-right and lower-left blocks are exactly $B_{11}$, $B_{12}$ and $B_{21}$.

For the lower-right block, factor $A$ the other way, using $T = A_{22} - A_{21}A_{11}^{-1}A_{12}$:

$$A = \begin{bmatrix} I & 0 \\ A_{21}A_{11}^{-1} & I \end{bmatrix}\begin{bmatrix} A_{11} & 0 \\ 0 & T \end{bmatrix}\begin{bmatrix} I & A_{11}^{-1}A_{12} \\ 0 & I \end{bmatrix},$$

which is checked by multiplying just as above. Inverting gives

$$A^{-1} = \begin{bmatrix} A_{11}^{-1} + A_{11}^{-1}A_{12}T^{-1}A_{21}A_{11}^{-1} & -A_{11}^{-1}A_{12}T^{-1} \\ -T^{-1}A_{21}A_{11}^{-1} & T^{-1} \end{bmatrix}.$$

Since $A$ is invertible, its inverse is unique, so the lower-right block of the two computed forms of $A^{-1}$ must be equal:

$$T^{-1} = A_{22}^{-1} + A_{22}^{-1}A_{21}S^{-1}A_{12}A_{22}^{-1}.$$

Therefore $B_{22} = T^{-1} = (A_{22} - A_{21}A_{11}^{-1}A_{12})^{-1}$, as claimed.
