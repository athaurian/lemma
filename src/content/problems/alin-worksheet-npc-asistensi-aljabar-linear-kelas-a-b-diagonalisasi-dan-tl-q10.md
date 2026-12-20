---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q10"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (Diagonalisasi dan TL)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl"
question_number: 10
question_label: "10"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (Diagonalisasi dan TL).pdf (p. 25-26)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints 'TL dari R^3 ke R^4', but T has only two output components. The statement is kept verbatim and the standard matrix is computed as 2x3, which corresponds to T: R^3 -> R^2."
---

## Problem

Diberikan $T: (a, b, c) = (a - c, 2b + 3c)$ TL dari $\mathbb{R}^3$ ke $\mathbb{R}^4$. Tentukan matriks standarnya.

## Hint

The columns of the standard matrix are the images of the standard basis vectors $e_1, e_2, e_3$ under $T$.

## Solution

Apply $T$ to the standard basis of $\mathbb{R}^3$:
$$T(1,0,0) = (1,0), \qquad T(0,1,0) = (0,2), \qquad T(0,0,1) = (-1,3).$$
Collecting the images as columns,
$$[T] = \begin{pmatrix} 1 & 0 & -1 \\ 0 & 2 & 3 \end{pmatrix}.$$
Equivalently, write every component as a linear combination of $a, b, c$:
$$T\begin{pmatrix} a \\ b \\ c \end{pmatrix} = \begin{pmatrix} a - c \\ 2b + 3c \end{pmatrix} = \begin{pmatrix} a + 0b - c \\ 0a + 2b + 3c \end{pmatrix} = \begin{pmatrix} 1 & 0 & -1 \\ 0 & 2 & 3 \end{pmatrix}\begin{pmatrix} a \\ b \\ c \end{pmatrix}.$$

The printed codomain $\mathbb{R}^4$ does not match the two components of the output. The standard matrix is $2 \times 3$, so the map as written is $T: \mathbb{R}^3 \to \mathbb{R}^2$.