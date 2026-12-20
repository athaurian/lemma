---
id: "alin-uas-jawab-pg-uas-1-q59"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 59
question_label: "59"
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
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 19)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 19)"
has_diagram: false
---

## Problem

$\lambda_1$ dan $\lambda_2$ merupakan dua nilai eigen berbeda dari $A$, $\mathbf{u}$ dan $\mathbf{v}$ bersesuaian dengan masing-masing nilai eigen, maka $\mathbf{u}$ dan $\mathbf{v}$ merupakan vektor-vektor eigen yang bebas linear.

## Hint

Eigenvectors belonging to distinct eigenvalues are always linearly independent.

## Solution

**True.** Suppose $c_1\mathbf{u} + c_2\mathbf{v} = \mathbf{0}$. Applying $A$ gives $c_1\lambda_1\mathbf{u} + c_2\lambda_2\mathbf{v} = \mathbf{0}$. Subtracting $\lambda_1$ times the first relation yields $c_2(\lambda_2 - \lambda_1)\mathbf{v} = \mathbf{0}$. Since $\lambda_2 \neq \lambda_1$ and $\mathbf{v} \neq \mathbf{0}$, $c_2 = 0$, and then $c_1 = 0$.

## Rubric Notes

Source markings: **True** is highlighted and also saved.
