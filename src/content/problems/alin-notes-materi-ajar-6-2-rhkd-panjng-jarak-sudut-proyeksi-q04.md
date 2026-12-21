---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 4
question_label: "Contoh 2.1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide gives A = [[1, 2], [2, 1]] but its worked computation uses A = [[1, 2], [2, 0]] and reports the length 3. For the matrix as given the length is sqrt(10)."
  - "Academic year and term are not printed on the slides."
---

## Problem

$M^{n\times n}$ ruang vektor terdiri atas matriks $n\times n$. Jika $\mathbf{u} = A$, $\mathbf{v} = B$ matriks-matriks di $M^{n\times n}$, didefinisikan
$$\langle\mathbf{u}, \mathbf{v}\rangle = \operatorname{trace}(A^T B).$$

Diberikan matriks
$$A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}.$$

Tentukan panjang matriks $A$.

## Hint

For $\langle A, B\rangle = \operatorname{trace}(A^T B)$ the squared length $\langle A, A\rangle$ is the sum of the squares of all entries of $A$.

## Solution

Since $\langle A, A\rangle = \operatorname{trace}(A^T A) = \sum_{i,j} a_{ij}a_{ij}$,
$$\langle A, A\rangle = 1^2 + 2^2 + 2^2 + 1^2 = 1 + 4 + 4 + 1 = 10,$$
so
$$\|A\| = \sqrt{\langle A, A\rangle} = \sqrt{10} \approx 3.16.$$

The slide's computation uses a different matrix, $A = \begin{bmatrix} 1 & 2 \\ 2 & 0 \end{bmatrix}$, and obtains $\sqrt{1^2 + 2^2 + 2^2 + 0^2} = \sqrt{9} = 3$. With the matrix as printed in the problem, the length is $\sqrt{10}$.
