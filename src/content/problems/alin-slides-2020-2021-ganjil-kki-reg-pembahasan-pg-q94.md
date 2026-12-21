---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q94"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 34
question_label: "34"
points: 1
language: "id"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Hasil kali semua nilai eigen matriks $A$ adalah nol.'
  - key: "b"
    text: 'Jika $f : R^{n} \longrightarrow R^{n}$ dan $f(x) = Ax$, maka $\operatorname{Range}(f) = R^{n} - \{0\}$.'
  - key: "c"
    text: 'Persamaan $Ax = 0$ mempunyai tak hingga banyak solusi.'
  - key: "d"
    text: 'Himpunan kolom-kolom $A$ merupakan basis $R^{n}$.'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 31)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: d is selected and highlighted."
---

## Problem

$A$ adalah matriks persegi sedemikian hingga persamaan $A\mathbf{x} = \mathbf{b}$ konsisten untuk setiap $\mathbf{b} \in R^{n}$. Maka...

a. Hasil kali semua nilai eigen matriks $A$ adalah nol.

b. Jika $f : R^{n} \longrightarrow R^{n}$ dan $f(x) = Ax$, maka $\operatorname{Range}(f) = R^{n} - \{0\}$.

c. Persamaan $Ax = 0$ mempunyai tak hingga banyak solusi.

d. Himpunan kolom-kolom $A$ merupakan basis $R^{n}$.

## Hint

Consistency for every right-hand side means the columns of $A$ span $R^{n}$, and $A$ is square.

## Solution

If $A\mathbf{x} = \mathbf{b}$ has a solution for every $\mathbf{b} \in R^{n}$, then $\operatorname{Coll}(A) = R^{n}$, so $A$ is invertible.

- d. is true: the $n$ columns span $R^{n}$ and are independent, hence form a basis.
- a. is false: the product of the eigenvalues is $\det(A) \neq 0$.
- b. is false: the range is all of $R^{n}$, including $0$.
- c. is false: $A\mathbf{x} = 0$ has only the trivial solution.

The answer is **d**.
