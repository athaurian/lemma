---
id: "alin-uas-jawab-pg-uas-1-q08"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 8
question_label: "8"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Persamaan normal selalu konsisten"
  - key: "b"
    text: "Jika $A\\mathbf{x} = \\mathbf{b}$ konsisten, maka penyelesaian kuadrat terkecilnya sama dengan penyelesaian $A\\mathbf{x} = \\mathbf{b}$."
  - key: "c"
    text: "Jika baris-baris $A$ bebas linear, maka solusi kuadrat terkecilnya tunggal"
  - key: "d"
    text: "Jika kolom-kolom $A$ bebas linear, maka $A^T A$ mempunyai inverse."
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 3)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 3)"
has_diagram: false
---

## Problem

Diberikan $A\mathbf{x} = \mathbf{b}$, berikut ini merupakan pernyataan tentang penyelesaian kuadrat terkecil yang SALAH adalah...

a. Persamaan normal selalu konsisten

b. Jika $A\mathbf{x} = \mathbf{b}$ konsisten, maka penyelesaian kuadrat terkecilnya sama dengan penyelesaian $A\mathbf{x} = \mathbf{b}$.

c. Jika baris-baris $A$ bebas linear, maka solusi kuadrat terkecilnya tunggal

d. Jika kolom-kolom $A$ bebas linear, maka $A^T A$ mempunyai inverse.

## Hint

Uniqueness of the least squares solution comes from linear independence of the columns of $A$, not of the rows.

## Solution

The answer is **c**. The least squares solution solves the normal equations $A^TA\mathbf{x} = A^T\mathbf{b}$, and it is unique exactly when $A^TA$ is invertible, which happens exactly when the columns of $A$ are linearly independent. Independence of the rows does not make $A^TA$ invertible: for a wide matrix with independent rows, $A^TA$ is singular. The normal equations are always consistent because $A^T\mathbf{b} \in \operatorname{Col}(A^T) = \operatorname{Col}(A^TA)$ (a), and when $A\mathbf{x} = \mathbf{b}$ is consistent its solutions coincide with the least squares solutions (b). Statement d is the standard criterion.

## Rubric Notes

Source markings: **c** is highlighted (the intended answer), the saved answer is b. A handwritten note next to c reads: harusnya kolom2 A bebas linear.
