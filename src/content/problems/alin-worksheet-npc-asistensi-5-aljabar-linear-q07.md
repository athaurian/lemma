---
id: "alin-worksheet-npc-asistensi-5-aljabar-linear-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 5 Aljabar Linear (22 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-5-aljabar-linear"
question_number: 7
question_label: "Slide 14"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-5-aljabar-linear-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 5 Aljabar Linear.pdf (p. 14)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 5 Aljabar Linear.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Part a is on slides 14-18 and part b on slides 19-20, both for the same matrix A, so they are kept in one entry."
  - "The deck writes the null-space basis as {[0, 0, 0]}. The zero vector is not a basis element, so this entry gives the empty set, the basis of the trivial subspace. Checked with SymPy."
---

## Problem

$A = \begin{pmatrix} 2 & -1 & -3 \\ -1 & 2 & 3 \\ 4 & 2 & 4 \end{pmatrix}$

Untuk setiap matriks, tentukan:

a. Basis ruang baris, ruang kolom, dan ruang null-nya.

b. Rank dan nulitas-nya.

## Hint

Compute $\det A$ first. If it is nonzero, the reduced row echelon form is the identity, which settles every subspace of this problem and both integers at once.

## Solution

By Sarrus (or cofactor expansion),

$$\det A = (16 - 12 + 6) - (-24 + 12 + 4) = 10 + 8 = 18 \neq 0.$$

Since $\det A \neq 0$, $A$ is invertible and $EBT(A) = I_3$.

**(a)**

- Ruang baris: the nonzero rows of $EBT(A)$ are $(1,0,0)$, $(0,1,0)$, $(0,0,1)$, so a basis is $\{(1,0,0), (0,1,0), (0,0,1)\}$.
- Ruang kolom: every column has a pivot, so the columns of the original $A$ form a basis: $\{(2,-1,4), (-1,2,2), (-3,3,4)\}$.
- Ruang null: $A\mathbf{x} = \mathbf{0}$ has only the trivial solution, so $\operatorname{Nul} A = \{\mathbf{0}\}$ and its basis is the empty set $\emptyset$. The zero vector is never a basis element, since $\{\mathbf{0}\}$ is linearly dependent.

**(b)** $\operatorname{rank}(A) = 3$ (three pivots) and $\operatorname{nullity}(A) = 0$ (no free variables). Check: $3 + 0 = 3$, the number of columns of $A$.
