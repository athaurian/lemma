---
id: "alin-quiz-npc-asis-pra-uts-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 20
question_label: "Esai 2"
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-asis-pra-uts-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 27)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The official handwritten solution is on the same slide."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
---

## Problem

2. $S = \{(0, 0, 1), (0, 1, 1), (1, 0, 0)\}$ merupakan basis di $R^{3}$.

a. Tentukan vektor $v$ di $R^{3}$ yang memiliki vektor koordinat relatif terhadap basis $S$: $[v]_{S} = \{0, 2, 3\}$.

b. Tentukan vektor koordinat $v = (7, 4, 3)$ relatif terhadap basis $S$. $[v]_{S} = \dots$

## Hint

The coordinate vector lists the coefficients of the basis vectors, so $v = c_1 s_1 + c_2 s_2 + c_3 s_3$. For part b, solve the linear system for the coefficients.

## Solution

Write $s_1 = (0,0,1)$, $s_2 = (0,1,1)$, and $s_3 = (1,0,0)$.

a. $[v]_{S} = (0,2,3)$ means

$$v = 0\,s_1 + 2\,s_2 + 3\,s_3 = (0,0,0) + (0,2,2) + (3,0,0) = (3,2,2).$$

b. For $v = (7,4,3)$, solve $c_1 s_1 + c_2 s_2 + c_3 s_3 = (7,4,3)$, that is

$$(0,0,c_1) + (0,c_2,c_2) + (c_3,0,0) = (7,4,3).$$

Comparing components gives $c_3 = 7$, $c_2 = 4$, and $c_1 + c_2 = 3$, so $c_1 = -1$. Hence

$$[v]_{S} = (c_1, c_2, c_3) = (-1, 4, 7).$$

Check: $-1(0,0,1) + 4(0,1,1) + 7(1,0,0) = (7,4,3)$. The script pipeline/verify/alin-quiz-npc-asis-pra-uts-q20.py checks both answers.
