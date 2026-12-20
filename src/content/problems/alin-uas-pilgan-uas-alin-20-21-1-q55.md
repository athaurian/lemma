---
id: "alin-uas-pilgan-uas-alin-20-21-1-q55"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 55
question_label: "55"
points: 1
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$T : \begin{pmatrix} 1 & b \\ c & d \end{pmatrix} \mapsto 0$'
  - key: "b"
    text: '$T : \begin{pmatrix} 1 & b \\ c & d \end{pmatrix} \mapsto a + b + 3c - 2d$'
  - key: "c"
    text: '$T(A) = \det(A)$'
  - key: "d"
    text: '$T : A \mapsto \operatorname{trace}(2A)$'
correct_choice:
  - "c"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'The source prints 1 in the (1,1) entry of the matrix in options a and b, although the rule uses a. Kept verbatim.'
---

## Problem

Diberikan fungsi $T$ yang memetakan matriks $2 \times 2$ ke himpunan bilangan nyata. Berikut ini yang **bukan** transformasi linier adalah...

## Hint

Test $T(A + B) = T(A) + T(B)$ and $T(kA) = kT(A)$. The determinant fails both on a simple example.

## Solution

- **a:** the zero map is linear.
- **b:** $a + b + 3c - 2d$ is a linear form in the entries, hence linear (the source prints $1$ in the $(1,1)$ entry where $a$ is meant, since the expression uses $a$).
- **d:** $\operatorname{trace}(2A) = 2\operatorname{trace}(A)$ is linear.
- **c:** the determinant is not linear: with $A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, $\det(A + B) = \det\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix} = 2$, while $\det A + \det B = 1 + 0 = 1$. Also $\det(2I) = 4 \neq 2\det(I) = 2$.

The answer is **c**.
