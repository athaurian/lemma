---
id: "alin-quiz-04-undated-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 13
question_label: "13"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

$R^n$ adalah ruang hasil kali dalam yang dibangkitkan oleh matriks: $\langle \mathbf{a}, \mathbf{b} \rangle = A\mathbf{a} \cdot A\mathbf{b}$ untuk suatu matriks $A$ yang mempunyai inverse. Jika $A$ adalah matriks identitas, maka $R^n$ merupakan ruang Euclid.

## Hint

Expand $A\mathbf{a} \cdot A\mathbf{b}$ as $(A\mathbf{a})^T(A\mathbf{b})$ and use invertibility. Then plug in $A = I$.

## Solution

For any matrix $A$,

$$A\mathbf{a} \cdot A\mathbf{b} = (A\mathbf{a})^T(A\mathbf{b}) = \mathbf{a}^T(A^T A)\mathbf{b}.$$

$A^T A$ is symmetric, and it is positive definite exactly when $A$ is injective. An invertible square $A$ is injective, so $\langle \mathbf{a}, \mathbf{b} \rangle = \mathbf{a}^T(A^TA)\mathbf{b}$ is an inner product.

With $A = I$ this becomes $\langle \mathbf{a}, \mathbf{b} \rangle = \mathbf{a} \cdot \mathbf{b}$, the standard dot product, so $R^n$ is exactly the Euclidean space. The statement is **True**.
