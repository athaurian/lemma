---
id: "alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 3 Aljabar Linear (17 September 2025)"
paper_slug: "alin-worksheet-npc-asistensi-3-aljabar-linear"
question_number: 5
question_label: "Slide 10"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 3 Aljabar Linear.pdf.pdf (pp. 10-11)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Slide 11 is the handwritten answer slide. It gives the same counterexample used in the solution."
---

## Problem

A dan B berordo sama, $A^n = B^n$ untuk suatu bilangan bulat $n$, maka dapat dipastikan $A = B$.

True/False

## Hint

A single counterexample is enough to refute a "dapat dipastikan" claim. Look for two different matrices whose square is the same matrix.

## Solution

Salah (False). Take $n = 2$ and the two $2 \times 2$ matrices

$$A = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}, \qquad B = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}.$$

They are clearly different, $A \neq B$, but

$$A^2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = B^2.$$

So $A^n = B^n$ for some integer $n$ does not force $A = B$. (Both matrices are also invertible, so the same pair refutes the claim for negative powers such as $n = -2$.)