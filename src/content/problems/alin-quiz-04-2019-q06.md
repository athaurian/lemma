---
id: "alin-quiz-04-2019-q06"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 6
question_label: "6"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Multiplisitas aljabar dari nilai eigen pasti lebih besar atau sama dengan multiplisitas geometrinya.

## Hint

Compare the dimension of an eigenspace with the exponent of that eigenvalue in the characteristic polynomial.

## Solution

For an eigenvalue $k$ of $A$, the geometric multiplicity is $\dim E_k = n - \operatorname{rank}(A - kI)$, and the algebraic multiplicity is the exponent of $(t - k)$ in the characteristic polynomial $\det(tI - A)$. A standard theorem states that

$$1 \le \dim E_k \le \text{algebraic multiplicity of } k.$$

The algebraic multiplicity is always at least the geometric one. The statement is true.