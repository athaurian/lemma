---
id: "alin-ik22-lk-04-q11"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Basis, Ruang Baris, Ruang Kolom, Ruang Null (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-04"
question_number: 11
question_label: "B6"
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK4_Basis CollRowNull April 2023 revKMJ.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ adalah matriks berordo $n \times n$, $A\mathbf{x} = \mathbf{b}$ memiliki solusi, maka $\mathbf{b}$ merupakan elemen $Coll(A)$.

## Hint

Write $A\mathbf{x}$ as a linear combination of the columns of $A$.

## Solution

**BENAR.** If $\mathbf{x} = (x_1, \dots, x_n)$ satisfies $A\mathbf{x} = \mathbf{b}$, then

$$\mathbf{b} = A\mathbf{x} = x_1\mathbf{c}_1 + x_2\mathbf{c}_2 + \dots + x_n\mathbf{c}_n,$$

where $\mathbf{c}_j$ is the $j$-th column of $A$. So $\mathbf{b}$ is a linear combination of the columns of $A$, which is exactly the definition of $\mathbf{b} \in Coll(A)$. The converse also holds, so $A\mathbf{x} = \mathbf{b}$ has a solution iff $\mathbf{b} \in Coll(A)$.
