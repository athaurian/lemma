---
id: "alin-quiz-npc-pr-2-26092017-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 2 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-2-26092017"
question_number: 5
question_label: "B.2"
points: 2
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-2-26092017-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 2_26092017.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The paper prints neither an academic year nor a term; only the deadline (Rabu, 4 Oktober 2017) appears, so both fields are Unknown."
---

## Problem

B. Isian

2. [2] Bila $A$ adalah matriks persegi dengan ordo $n \times n$, dan $B$ adalah matriks yang didapatkan dari $A$ dengan mengalikan tiap baris $A$ dengan skalar sesuai dengan nomor barisnya, maka $\det(B) = $ …… $\det(A)$

## Hint

Multiplying one row by a scalar multiplies the determinant by that scalar. Apply the rule to every row and collect the factors.

## Solution

Row $i$ of $B$ is $i$ times row $i$ of $A$. Each row scaling multiplies the determinant by its factor, and the factors multiply together:

$$\det(B) = \left(\prod_{i=1}^{n} i\right)\det(A) = n!\,\det(A).$$

So the blank is $n!$. For example, when $n = 3$ the factor is $1 \cdot 2 \cdot 3 = 6$.