---
id: "alin-npc-lk-06-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 2
question_label: "B2"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui $\mathbf{v_1}$, $\mathbf{v_2}$ merupakan vektor-vektor eigen $A$ yang bersesuaian dengan nilai eigen yang sama, yaitu $\lambda$. Bagaimana kelipatan skalar dan kombinasi linearnya, apakah merupakan vektor eigen? Jika merupakan vektor eigen, tentukan nilai eigennya.

## Hint

Apply $A$ to the combination and use linearity, remembering that an eigenvector must be nonzero.

## Solution

Let $v_1, v_2 \neq \mathbf{0}$ with $Av_1 = \lambda v_1$ and $Av_2 = \lambda v_2$.

- Scalar multiple: $A(cv_1) = cAv_1 = c\lambda v_1 = \lambda(cv_1)$. If $c \neq 0$ then $cv_1 \neq \mathbf{0}$, so it is again an eigenvector, with the same eigenvalue $\lambda$. For $c = 0$ the result is $\mathbf{0}$, which is not an eigenvector.
- Linear combination: $A(av_1 + bv_2) = aAv_1 + bAv_2 = \lambda(av_1 + bv_2)$. If $av_1 + bv_2 \neq \mathbf{0}$, it is an eigenvector with eigenvalue $\lambda$. If the combination is $\mathbf{0}$, it is not an eigenvector.

In short, every nonzero scalar multiple and every nonzero linear combination is again an eigenvector, and the eigenvalue is always $\lambda$. This is why the eigenvectors for one eigenvalue, together with $\mathbf{0}$, form the eigenspace $E_\lambda = \operatorname{Null}(A - \lambda I)$.
