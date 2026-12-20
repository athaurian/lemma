---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q16"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 16
question_label: "16"
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
  - "The source prints 'nulita(T)'; the statement keeps it verbatim."
---

## Problem

Diberikan operator linear $T$ pencerminan terhadap garis $y = -x$ di $\mathbb{R}^2$. Tentukan

a. matriks standar
b. semua nilai eigen dan vektor-vektor eigen yang bersesuaian
c. kernel($T$) dan range($T$)
d. rank($T$) dan nulita($T$).

## Hint

A reflection fixes its mirror line and maps a perpendicular vector to its negative. Test $T$ on $(1, -1)$ and $(1, 1)$.

## Solution

**a. Standard matrix.** The mirror line $y = -x$ is spanned by $\mathbf{u} = (1, -1)$. A reflection fixes $\mathbf{u}$ and sends a perpendicular vector, here $(1, 1)$, to its negative:

$$T(1, -1) = (1, -1), \qquad T(1, 1) = (-1, -1).$$

Since $T(1, 0) = T\left(\tfrac{1}{2}(1, 1) + \tfrac{1}{2}(1, -1)\right) = \tfrac{1}{2}(-1, -1) + \tfrac{1}{2}(1, -1) = (0, -1)$ and $T(0, 1) = (-1, 0)$,

$$[T] = A = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}.$$

**b. Eigenvalues and eigenvectors.** $\det(A - \lambda I) = \lambda^2 - 1 = (\lambda - 1)(\lambda + 1)$, so the eigenvalues are $\lambda = 1$ and $\lambda = -1$.

- For $\lambda = 1$: $A - I = \begin{bmatrix} -1 & -1 \\ -1 & -1 \end{bmatrix}$ gives $v_1 = -v_2$, so eigenvectors are $t(1, -1)^T$, $t \neq 0$ (the mirror line).
- For $\lambda = -1$: $A + I = \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}$ gives $v_1 = v_2$, so eigenvectors are $t(1, 1)^T$, $t \neq 0$ (the perpendicular direction).

**c. Kernel and range.** $\det A = -1 \neq 0$, so $A$ is invertible and

$$\operatorname{ker}(T) = \{\mathbf{0}\}, \qquad \operatorname{Range}(T) = \mathbb{R}^2.$$

**d. Rank and nullity.** $\operatorname{rank}(T) = \dim(\operatorname{Range}(T)) = 2$ and $\operatorname{nullity}(T) = 2 - 2 = 0$.