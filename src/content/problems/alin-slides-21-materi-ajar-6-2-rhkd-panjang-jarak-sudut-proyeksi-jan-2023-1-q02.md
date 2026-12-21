---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 2
question_label: "Contoh 2.1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints A = [[1, 2], [2, 1]] under \"Diberikan matriks\" but then recomputes with A = [[1, 2], [2, 0]] and concludes the length is 3. Both readings are worked out in the solution."
  - "Lecture slide worked example from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 2.1: panjang matriks

$M^{n \times n}$ ruang vektor terdiri atas matriks $n \times n$. Jika $\mathbf{u} = A$, $\mathbf{v} = B$ matriks-matriks di $M^{n \times n}$, didefinisikan $\langle \mathbf{u}, \mathbf{v} \rangle = \operatorname{trace}(A^T B)$.

Diberikan matriks:
$$A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$$

Tentukan panjang matriks $A$.

## Hint

For $\langle A, B \rangle = \operatorname{trace}(A^T B)$ the norm is the Frobenius norm, $\lVert A \rVert = \sqrt{\sum_{i,j} a_{ij}^2}$. Square every entry of $A$, add, and take the square root.

## Solution

With $A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$,
$$\langle A, A \rangle = a_{11}^2 + a_{12}^2 + a_{21}^2 + a_{22}^2 = 1^2 + 2^2 + 2^2 + 1^2 = 10,$$
so $\lVert A \rVert = \sqrt{10}$.

The slide then rewrites $A = \begin{bmatrix} 1 & 2 \\ 2 & 0 \end{bmatrix} = \mathbf{u}$ and computes
$$\sqrt{1^2 + 2^2 + 2^2 + 0^2} = 3,$$
printing "Panjang matriks A adalah 3." That value belongs to the second matrix. For the matrix printed under "Diberikan matriks" the length is $\sqrt{10}$.
