---
id: "alin-worksheet-npc-asistensi-6-aljabar-linear-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 6 Aljabar Linear (30 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-6-aljabar-linear"
question_number: 9
question_label: "Slide 21"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Row}(A) = \operatorname{Row}(A^T)$'
  - key: "b"
    text: '$\operatorname{Row}(A) = \operatorname{Col}(A)$'
  - key: "c"
    text: "All answers MAY be true"
  - key: "d"
    text: '$\operatorname{Row}(A^T) = \operatorname{Col}(A)$'
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 6 Aljabar Linear.pdf (p. 21)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck's explanation slide (p. 22) stresses that the word MAY allows options a and b in special matrix cases but does not print a chosen option. The answer c is derived from that reasoning plus Row(A^T) = Col(A) holding for every matrix."
---

## Problem

If A is a square matrix, then the statement that MAY be true is…

a. $\operatorname{Row}(A) = \operatorname{Row}(A^T)$

b. $\operatorname{Row}(A) = \operatorname{Col}(A)$

c. All answers MAY be true

d. $\operatorname{Row}(A^T) = \operatorname{Col}(A)$

## Hint

Distinguish "always true" from "may be true". Transposing swaps rows and columns, and symmetric matrices make the row and column spaces coincide.

## Solution

Option d is true for every matrix: transposing turns columns into rows, so

$$\operatorname{Row}(A^T) = \operatorname{Col}(A).$$

Options a and b are not forced, but they can be true. If $A = A^T$ is symmetric, then

$$\operatorname{Row}(A) = \operatorname{Row}(A^T) = \operatorname{Col}(A).$$

For example $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ satisfies both a and b.

They can also fail. For $A = \begin{bmatrix} 1 & 0 \\ 1 & 0 \end{bmatrix}$,

$$\operatorname{Row}(A) = \operatorname{span}\{(1,0)\}, \qquad \operatorname{Col}(A) = \operatorname{Row}(A^T) = \operatorname{span}\{(1,1)\}.$$

Since each option may be true in at least one case, the statement covering them all is c.