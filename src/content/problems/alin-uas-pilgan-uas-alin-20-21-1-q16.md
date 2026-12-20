---
id: "alin-uas-pilgan-uas-alin-20-21-1-q16"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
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
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "True"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Untuk suatu matriks $A$, multiplisitas geometri dari setiap nilai Eigen kurang dari atau sama dengan multiplisitas aljabarnya.

## Hint

An eigenspace is a null space, and each of its dimensions is accounted for by a factor of the characteristic polynomial.

## Solution

For an eigenvalue $\lambda$ of the $n \times n$ matrix $A$, the geometric multiplicity is

$$g_\lambda = \dim E_\lambda = \dim \operatorname{Null}(A - \lambda I),$$

and the algebraic multiplicity $a_\lambda$ is the exponent of $(\lambda - t)$ in $\det(A - tI)$.

Choose a basis $\mathbf{v}_1, \dots, \mathbf{v}_{g}$ of $E_\lambda$ and extend it to a basis of $R^n$. In that basis the matrix of $A$ is block upper triangular with a $g \times g$ block $\lambda I_g$ in the corner, so $(\lambda - t)^{g}$ divides the characteristic polynomial. Hence $g_\lambda \le a_\lambda$. The statement is **True**.
