---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q76"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 16
question_label: "16"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected and highlighted."
---

## Problem

Untuk suatu matriks $A$, multiplisitas geometri dari setiap nilai Eigen kurang dari atau sama dengan multiplisitas aljabarnya.

## Hint

The geometric multiplicity is the dimension of the eigenspace, the algebraic multiplicity the exponent in the characteristic polynomial.

## Solution

The eigenspace $E_{\lambda} = \operatorname{Null}(A - \lambda I)$ is contained in the generalized eigenspace, whose dimension is the algebraic multiplicity of $\lambda$. Choosing a basis of $E_{\lambda}$ and completing it, the $\lambda I$ block appears $\dim E_{\lambda}$ times on the diagonal of the triangular form, so the exponent of $(\lambda - t)$ in the characteristic polynomial is at least $\dim E_{\lambda}$:

$$1 \le \operatorname{mg}(\lambda) \le \operatorname{ma}(\lambda).$$

The statement is **True**.
