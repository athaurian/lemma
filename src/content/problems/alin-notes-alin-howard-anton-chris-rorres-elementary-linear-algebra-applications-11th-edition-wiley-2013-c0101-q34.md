---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.10 (Leontief Input-Output Models)"
paper_slug: "alin-anton-11e-es110"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q34.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 115)"
rubric_files: []
has_diagram: false
---
## Problem

Consider an open economy with consumption matrix

$$C = \begin{bmatrix}1/2 & 1/4 & 1/4\\ 1/2 & 1/8 & 1/4\\ 1/2 & 1/4 & 1/8\end{bmatrix}.$$

If the open sector demands the same dollar value from each product-producing sector, which such sector must produce the greatest dollar value to meet the demand? Is the economy productive?

## Hint

Let $d = \begin{bmatrix}t\\ t\\ t\end{bmatrix}$ and solve $(I - C)x = d$, then check whether every entry of $(I - C)^{-1}$ is nonnegative.

## Solution

Let $d = \begin{bmatrix}t\\ t\\ t\end{bmatrix}$ with $t > 0$. Since

$$I - C = \begin{bmatrix}1/2 & -1/4 & -1/4\\ -1/2 & 7/8 & -1/4\\ -1/2 & -1/4 & 7/8\end{bmatrix}, \qquad \det(I - C) = \frac{9}{128},$$

$I - C$ is invertible and

$$(I - C)^{-1} = \begin{bmatrix}10 & 4 & 4\\ 8 & 40/9 & 32/9\\ 8 & 32/9 & 40/9\end{bmatrix}.$$

Therefore

$$x = (I - C)^{-1}\begin{bmatrix}t\\ t\\ t\end{bmatrix} = \begin{bmatrix}18t\\ 16t\\ 16t\end{bmatrix}.$$

The first sector must produce the greatest dollar value, $18t$ against $16t$ for each of the other two sectors.

The economy is productive: every entry of $(I - C)^{-1}$ is nonnegative, so every demand vector $d \ge 0$ is met by a nonnegative production vector. The first column sum of $C$ is $3/2$, so Theorem 1.10.1 does not apply here, but the inverse is still nonnegative.