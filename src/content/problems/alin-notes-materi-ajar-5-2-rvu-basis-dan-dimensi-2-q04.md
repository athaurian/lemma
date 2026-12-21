---
id: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2 RVU Basis dan Dimensi"
paper_slug: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2"
question_number: 4
question_label: "Bebas linear (p. 12)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2 RVU Basis dan Dimensi-2.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the RVU Basis dan Dimensi deck, answered on p. 13 with the conclusion that S is linearly independent. No rubric or answer key exists."
  - "The slide title on p. 12 prints 'bebas linea' (typo for 'bebas linear')."
  - "Academic year and term are not printed on the slides."
---

## Problem

Apakah himpunan berikut ini bebas linear?
$$S = \{v_1, v_2, v_3\}, \qquad v_1 = (2, 1, 0), \quad v_2 = (1, 1, 1), \quad v_3 = (2, 1, 1)$$

## Hint

Form the homogeneous system $\alpha_1v_1 + \alpha_2v_2 + \alpha_3v_3 = 0$ with coefficient matrix whose columns are $v_1, v_2, v_3$, then solve it. Exactly one solution means independent, infinitely many mean dependent.

## Solution

The vector equation
$$\alpha_1(2, 1, 0) + \alpha_2(1, 1, 1) + \alpha_3(2, 1, 1) = (0, 0, 0)$$
is the homogeneous system
$$\begin{aligned} 2\alpha_1 + \alpha_2 + 2\alpha_3 &= 0 \\ \alpha_1 + \alpha_2 + \alpha_3 &= 0 \\ \alpha_2 + \alpha_3 &= 0 \end{aligned}$$

From the third equation, $\alpha_2 = -\alpha_3$. Substituting into the second equation gives $\alpha_1 = 0$. Substituting into the first equation gives $-\alpha_3 + 2\alpha_3 = \alpha_3 = 0$, so $\alpha_2 = 0$ as well.

The only solution is $(\alpha_1, \alpha_2, \alpha_3) = (0, 0, 0)$, so $S$ is linearly independent. Equivalently, the coefficient matrix $\begin{bmatrix} 2 & 1 & 2 \\ 1 & 1 & 1 \\ 0 & 1 & 1 \end{bmatrix}$ has determinant $1 \ne 0$.
