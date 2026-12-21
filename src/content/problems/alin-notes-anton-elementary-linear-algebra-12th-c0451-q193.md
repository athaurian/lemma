---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q193"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 193
question_label: "8.4 Exercise 11"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q193.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 499 / book p. 485)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A = \begin{bmatrix} 1 & 3 & -1 \\ 2 & 0 & 5 \\ 6 & -2 & 4 \end{bmatrix}$ be the matrix for $T : P_2 \to P_2$ with respect to the basis $B = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$, where $\mathbf{v}_1 = 3x+3x^{2}$, $\mathbf{v}_2 = -1+3x+2x^{2}$, $\mathbf{v}_3 = 3+7x+2x^{2}$.

a. Find $[T(\mathbf{v}_1)]_B$, $[T(\mathbf{v}_2)]_B$, and $[T(\mathbf{v}_3)]_B$.

b. Find $T(\mathbf{v}_1)$, $T(\mathbf{v}_2)$, and $T(\mathbf{v}_3)$.

c. Find a formula for $T(a_0+a_1x+a_2x^{2})$.

d. Use the formula obtained in (c) to compute $T(1+x^{2})$.

## Hint

The columns of $A$ are the $B$-coordinates, and $T(\mathbf{p}) = [\mathbf{v}_1\ \mathbf{v}_2\ \mathbf{v}_3]\,A\,[\mathbf{p}]_B$.

## Solution

**a.** The columns of $A$:
$$[T(\mathbf{v}_1)]_B = (1,2,6), \quad [T(\mathbf{v}_2)]_B = (3,0,-2), \quad [T(\mathbf{v}_3)]_B = (-1,5,4).$$

**b.** Forming the combinations with $B$:
$$T(\mathbf{v}_1) = 16+51x+19x^{2}, \quad T(\mathbf{v}_2) = -6-5x+5x^{2}, \quad T(\mathbf{v}_3) = 7+40x+15x^{2}.$$

**c.** With $P = [\mathbf{v}_1\ \mathbf{v}_2\ \mathbf{v}_3]$, $T(\mathbf{p}) = PAP^{-1}\mathbf{p}$, which gives
$$T(a_0+a_1x+a_2x^{2}) = \frac{239a_0-161a_1+289a_2}{24} + \frac{201a_0-111a_1+247a_2}{8}x + \frac{61a_0-31a_1+107a_2}{12}x^{2}.$$

**d.** $T(1+x^{2}) = 22+56x+14x^{2}$.
