---
id: "alin-npc-lk-05-q27"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05-rhkd"
question_number: 10
question_label: "C4"
language: "id"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Persamaan normal selalu konsisten'
  - key: "b"
    text: 'Jika $A\boldsymbol{x} = \boldsymbol{b}$ konsisten, maka penyelesaian kuadrat terkecilnya sama dengan penyelesaian $A\boldsymbol{x} = \boldsymbol{b}$'
  - key: "c"
    text: 'Jika baris-baris $A$ bebas linear, maka solusi kuadrat terkecilnya tunggal'
  - key: "d"
    text: 'Jika kolom-kolom $A$ bebas linear, maka $A^{T}A$ mempunyai invers'
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK5/LK05_RHKD_Rev01_Nov2025.pdf (p. 8)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan $A\boldsymbol{x} = \boldsymbol{b}$, berikut ini merupakan pernyataan tentang penyelesaian kuadrat terkecil yang SALAH adalah...

a. Persamaan normal selalu konsisten

b. Jika $A\boldsymbol{x} = \boldsymbol{b}$ konsisten, maka penyelesaian kuadrat terkecilnya sama dengan penyelesaian $A\boldsymbol{x} = \boldsymbol{b}$

c. Jika baris-baris A bebas linear, maka solusi kuadrat terkecilnya tunggal

d. Jika kolom-kolom A bebas linear, maka $A^{T}A$ mempunyai invers

Alasan/penjelasan:

## Hint

Uniqueness of the least squares solution comes from invertibility of $A^{T}A$, which depends on the columns of $A$, not its rows.

## Solution

- **a. True.** $A^{T}\boldsymbol{b} \in Coll(A^{T}) = Coll(A^{T}A)$, so $A^{T}A\boldsymbol{x} = A^{T}\boldsymbol{b}$ is always consistent.
- **b. True.** If $A\boldsymbol{x} = \boldsymbol{b}$ is consistent, the minimum residual $\|A\boldsymbol{x} - \boldsymbol{b}\|$ is 0, attained by every exact solution. Hence every exact solution is a least squares solution.
- **c. False.** Uniqueness requires the columns of $A$ to be linearly independent, which makes $A^{T}A$ invertible. Independent rows only give $rank(A) = m$ and do not prevent a nontrivial null space when $n > m$. Example: $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$ has independent rows, but $A^{T}A = \operatorname{diag}(1,1,0)$ is singular, and the least squares solutions are not unique ($x_{3}$ is free).
- **d. True.** If the columns are independent, then $A\boldsymbol{x} = 0$ forces $\boldsymbol{x} = 0$, so $\boldsymbol{x}^{T}A^{T}A\boldsymbol{x} = \|A\boldsymbol{x}\|^{2} > 0$ for every $\boldsymbol{x} \neq 0$. Thus $A^{T}A$ is positive definite, hence invertible.

The false statement is **c**.
