---
id: "alin-worksheet-npc-asistensi-5-aljabar-linear-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 5 Aljabar Linear (22 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-5-aljabar-linear"
question_number: 3
question_label: "Slide 6"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-5-aljabar-linear-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 5 Aljabar Linear.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck repeats this statement on the next slide together with the definition of a basis, but prints no explicit True or False answer. The answer was derived and checked with SymPy."
---

## Problem

$A = \{(1,2),(1,3),(3,2)\}$. $A$ merentang $R^2$ tapi $A$ bukan basis dari $R^2$.

## Hint

Spanning is a statement about rank, while being a basis also depends on the number of vectors. How many vectors does a basis of $R^2$ have?

## Solution

True. Put the vectors as columns of

$$M = \begin{pmatrix} 1 & 1 & 3 \\ 2 & 3 & 2 \end{pmatrix}.$$

The first two columns have determinant $1 \cdot 3 - 1 \cdot 2 = 1 \neq 0$, so they are independent and $\operatorname{rank}(M) = 2 = \dim R^2$. Hence $A$ spans $R^2$.

But $A$ has 3 vectors in a 2-dimensional space, so it is linearly dependent, for instance

$$7(1,2) - 4(1,3) = (3,2).$$

A basis must be linearly independent, so $A$ is not a basis of $R^2$. The statement is true.
