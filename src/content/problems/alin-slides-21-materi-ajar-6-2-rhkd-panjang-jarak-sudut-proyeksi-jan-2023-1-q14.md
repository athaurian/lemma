---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 14
question_label: "Contoh 3.1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 27)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 3.1: Cosinus sudut antara dua matriks

Didefinisikan hasil kali dalam di $M^{n \times n}$: $\langle \mathbf{u}, \mathbf{v} \rangle = \operatorname{trace}(A^T B)$.

Diberikan dua vektor:
$$A = \begin{bmatrix} 2 & 3 \\ 1 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$$

Tentukan cosinus sudut dua matriks tersebut.

## Hint

Compute $\langle A, B \rangle = \sum_{i,j} a_{ij}b_{ij}$, then divide by $\lVert A \rVert\,\lVert B \rVert = \sqrt{\langle A,A \rangle}\sqrt{\langle B,B \rangle}$.

## Solution

The numerator is
$$\langle A, B \rangle = 2\cdot 2 + 3\cdot 1 + 1\cdot 1 + 1\cdot 3 = 4+3+1+3 = 11.$$

For the norms, $\langle A, A \rangle = 2^2+3^2+1^2+1^2 = 15$ and $\langle B, B \rangle = 2^2+1^2+1^2+3^2 = 15$, so $\lVert A \rVert = \lVert B \rVert = \sqrt{15}$. Hence
$$\cos\alpha = \frac{11}{\sqrt{15}\sqrt{15}} = \frac{11}{15}.$$

The slide prints $\frac{11}{(\sqrt{15})^2} = \frac{11}{15}$.
