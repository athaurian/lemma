---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q119"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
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
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 39)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected and highlighted."
---

## Problem

$\lambda_{1}$ dan $\lambda_{2}$ merupakan dua nilai eigen berbeda dari $A$, $\mathbf{u}$ dan $\mathbf{v}$ bersesuaian dengan masing-masing nilai eigen, maka $\mathbf{u}$ dan $\mathbf{v}$ merupakan vektor-vektor eigen yang bebas linear.

## Hint

Suppose $c_{1}\mathbf{u} + c_{2}\mathbf{v} = 0$ and apply $A$ to it, comparing with the multiple of the same equation.

## Solution

Let $A\mathbf{u} = \lambda_{1}\mathbf{u}$ and $A\mathbf{v} = \lambda_{2}\mathbf{v}$ with $\mathbf{u}, \mathbf{v} \neq \mathbf{0}$, and suppose $c_{1}\mathbf{u} + c_{2}\mathbf{v} = \mathbf{0}$. Applying $A$ gives $c_{1}\lambda_{1}\mathbf{u} + c_{2}\lambda_{2}\mathbf{v} = \mathbf{0}$. Subtracting $\lambda_{2}$ times the first equation:

$$c_{1}(\lambda_{1} - \lambda_{2})\mathbf{u} = \mathbf{0}.$$

Since $\lambda_{1} \neq \lambda_{2}$ and $\mathbf{u} \neq \mathbf{0}$, $c_{1} = 0$, and then $c_{2} = 0$. The eigenvectors are linearly independent. The statement is **True**.
