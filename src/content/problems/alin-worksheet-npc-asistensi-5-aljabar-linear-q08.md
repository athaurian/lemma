---
id: "alin-worksheet-npc-asistensi-5-aljabar-linear-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 5 Aljabar Linear (22 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-5-aljabar-linear"
question_number: 8
question_label: "Slide 21"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-5-aljabar-linear-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 5 Aljabar Linear.pdf (p. 21)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 5 Aljabar Linear.pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Part a is on slides 21-24 and part b on slides 25-26, both for the same matrix B, so they are kept in one entry."
  - "The deck writes the column-space basis as {(0,1,2,-2), (2,0,3,1), (4,-3,0,-2)}. The fourth column of B is (4,-3,1,-2), so this entry uses the correct value. Checked with SymPy."
---

## Problem

$B = \begin{pmatrix} 0 & 2 & 2 & 4 \\ 1 & 0 & -1 & -3 \\ 2 & 3 & 1 & 1 \\ -2 & 1 & 3 & -2 \end{pmatrix}$

Untuk setiap matriks, tentukan:

a. Basis ruang baris, ruang kolom, dan ruang null-nya.

b. Rank dan nulitas-nya.

## Hint

Reduce $B$ to row echelon form. The nonzero rows give the row space, the pivot columns point back to a column-space basis in $B$, and the free variables parametrize the null space.

## Solution

Row reduction gives

$$EB(B) = \begin{pmatrix} 1 & 0 & -1 & 0 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}.$$

It has three nonzero rows and pivots in columns 1, 2, and 4.

**(a)**

- Ruang baris: a basis is $\{(1,0,-1,0), (0,1,1,0), (0,0,0,1)\}$, the nonzero rows of $EB(B)$.
- Ruang kolom: take columns 1, 2, and 4 of the original $B$: $\{(0,1,2,-2), (2,0,3,1), (4,-3,1,-2)\}$.
- Ruang null: solve $EB(B)\mathbf{x} = \mathbf{0}$. Take $x_3 = s$ as the free variable and back-substitute: $x_1 = s$, $x_2 = -s$, and $x_4 = 0$.

The general solution and a basis are then

$$\mathbf{x} = \begin{pmatrix} s \\ -s \\ s \\ 0 \end{pmatrix} = s\begin{pmatrix} 1 \\ -1 \\ 1 \\ 0 \end{pmatrix}, \qquad s \in \mathbb{R}, \qquad \text{basis } \{(1,-1,1,0)\}.$$

**(b)** $\operatorname{rank}(B) = 3$ and $\operatorname{nullity}(B) = 1$. Check: $3 + 1 = 4$, the number of columns of $B$.
