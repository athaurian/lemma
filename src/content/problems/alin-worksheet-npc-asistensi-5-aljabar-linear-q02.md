---
id: "alin-worksheet-npc-asistensi-5-aljabar-linear-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 5 Aljabar Linear (22 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-5-aljabar-linear"
question_number: 2
question_label: "Slide 4"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\{(1, 1, 0), (1, 1, 1,)\ (2, 0, 0)\}$'
  - key: "b"
    text: '$\{(1, 2, 1), (2, 0, 2), (0, 3, 0)\}$'
  - key: "c"
    text: '$\{(1, 2, 0), (0, 1, 0), (0, 0, 1)\}$'
  - key: "d"
    text: '$\{(2, 0, 0), (0, 3, 0), (0, 0, 3)\}$'
correct_choice: "b"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-5-aljabar-linear-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 5 Aljabar Linear.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Option a is printed with a typo: a trailing comma inside (1, 1, 1,) and no comma before (2, 0, 0). It is transcribed verbatim, the intended set is {(1, 1, 0), (1, 1, 1), (2, 0, 0)}."
  - "The presenter circles b on the next slide, which agrees with the determinant check."
---

## Problem

Yang mana yang tidak membentuk basis $r^3$

a. $\{(1, 1, 0), (1, 1, 1,)\ (2, 0, 0)\}$

b. $\{(1, 2, 1), (2, 0, 2), (0, 3, 0)\}$

c. $\{(1, 2, 0), (0, 1, 0), (0, 0, 1)\}$

d. $\{(2, 0, 0), (0, 3, 0), (0, 0, 3)\}$

## Hint

Three vectors in $\mathbb{R}^3$ form a basis exactly when they are linearly independent. Put them in a $3 \times 3$ matrix and compare the determinant with zero, or look for a non-trivial combination that gives the zero vector.

## Solution

The answer is **b**.

For three vectors in $\mathbb{R}^3$, being a basis is the same as being linearly independent, which holds exactly when the determinant of the matrix with those vectors as columns is nonzero. The four determinants are

$$\det M_a = 2, \qquad \det M_b = 0, \qquad \det M_c = 1, \qquad \det M_d = 18.$$

Option b is the only dependent one, with the explicit relation

$$6(1,2,1) - 3(2,0,2) - 4(0,3,0) = (6,12,6) - (6,0,6) - (0,12,0) = (0,0,0).$$

So b does not form a basis of $\mathbb{R}^3$. Options a, c, and d have nonzero determinant, so each of them is a basis.
