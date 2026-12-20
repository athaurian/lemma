---
id: "alin-quiz-npc-pr-2-26092017-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 2 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-2-26092017"
question_number: 4
question_label: "B.1"
points: 9
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-2-26092017-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 2_26092017.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The paper prints neither an academic year nor a term; only the deadline (Rabu, 4 Oktober 2017) appears, so both fields are Unknown."
  - "Part weights [2], [2], [2], [3] of question B.1 sum to the 9 points recorded here."
---

## Problem

B. Isian

1. Bila $A$ adalah matriks persegi berordo $5 \times 5$ dan diketahui bahwa $\det(A) = -3$, maka:

a. [2] $\det(A \operatorname{adj}(A)) = $ …..

b. [2] $\det(2A^{-1}) = $ …..

c. [2] $\det((2A)^{-1}) = $ …..

d. [3] $A^{T}Ax = b$ mempunyai ……… solusi dan $\det(A^{T}A) = $ …..

## Hint

Use $\operatorname{adj}(A) = \det(A)A^{-1}$, the rule $\det(kM) = k^{n}\det(M)$ for an $n \times n$ matrix, and $\det(M^{-1}) = 1/\det(M)$. For part d, a nonzero determinant makes $A^{T}A$ invertible.

## Solution

Throughout $A$ is $5 \times 5$ with $\det(A) = -3$.

a. Since $A\operatorname{adj}(A) = \det(A)I_5$,

$$\det(A\operatorname{adj}(A)) = \det(\det(A)I_5) = \det(A)^5 = (-3)^5 = -243.$$

Equivalently, $\det(A)\det(\operatorname{adj}A) = \det(A)\det(A)^{4} = \det(A)^5$.

b. Pull out the factor $2$ from all five rows, then use $\det(A^{-1}) = 1/\det(A)$:

$$\det(2A^{-1}) = 2^5\det(A^{-1}) = 32 \cdot \frac{1}{-3} = -\frac{32}{3}.$$

c. First $\det(2A) = 2^5\det(A) = -96$, then invert:

$$\det((2A)^{-1}) = \frac{1}{\det(2A)} = \frac{1}{2^5(-3)} = -\frac{1}{96}.$$

d. The determinant of a product and of a transpose split, so

$$\det(A^{T}A) = \det(A^{T})\det(A) = \det(A)^2 = 9 \neq 0.$$

A nonzero determinant makes $A^{T}A$ invertible, so $A^{T}Ax = b$ has exactly one solution for every $b$. The blanks are **tunggal** (unique) and $9$.