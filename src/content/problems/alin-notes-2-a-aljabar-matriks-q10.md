---
id: "alin-notes-2-a-aljabar-matriks-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.a Aljabar Matriks"
paper_slug: "alin-notes-2-a-aljabar-matriks"
question_number: 10
question_label: "Contoh: AB = O, bisa jadi A ≠ O dan B ≠ O"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-2-a-aljabar-matriks-q10.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.a Aljabar Matriks.pdf (p. 35)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh: $AB = O$, bisa jadi $A \neq O$ dan $B \neq O$

$$A \times B = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O$$

## Hint

Compute the product entry by entry. A matrix equals $O$ only when every entry is zero.

## Solution

The $(1,1)$ entry is $2 \cdot 0 + 0 \cdot 4 = 0$, the $(1,2)$ entry is $2 \cdot 0 + 0 \cdot 5 = 0$, the $(2,1)$ entry is $1 \cdot 0 + 0 \cdot 4 = 0$, and the $(2,2)$ entry is $1 \cdot 0 + 0 \cdot 5 = 0$. Hence $AB = O$.

Still, $A \neq O$ because $a_{11} = 2$, and $B \neq O$ because $b_{22} = 5$. So $AB = O$ does not force $A = O$ or $B = O$.
