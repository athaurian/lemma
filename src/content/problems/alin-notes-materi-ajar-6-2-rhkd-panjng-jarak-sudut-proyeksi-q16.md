---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 16
question_label: "Contoh 3.1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 31)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide writes ||u|| = sqrt(2.2 + 3.3 + 1.1 + 1.1) without squares. The values are unchanged because each entry is 1, 2 or 3, but the formula should square the entries."
  - "Academic year and term are not printed on the slides."
---

## Problem

Didefinisikan hasil kali dalam di $M^{n\times n}$:
$$\langle\mathbf{u}, \mathbf{v}\rangle = \operatorname{trace}(A^T B).$$
Diberikan dua vektor:
$$A = \begin{bmatrix} 2 & 3 \\ 1 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}.$$
Tentukan cosinus sudut dua matriks tersebut.

## Hint

With this inner product $\langle A, B\rangle$ is the sum of the entrywise products $a_{ij}b_{ij}$, and $\|A\| = \sqrt{\sum a_{ij}^2}$. Use $\cos\alpha = \dfrac{\langle A,B\rangle}{\|A\|\,\|B\|}$.

## Solution

$$\langle A, B\rangle = \operatorname{trace}(A^T B) = 2\cdot 2 + 3\cdot 1 + 1\cdot 1 + 1\cdot 3 = 4 + 3 + 1 + 3 = 11.$$
The norms are
$$\|A\| = \sqrt{2^2 + 3^2 + 1^2 + 1^2} = \sqrt{15}, \qquad \|B\| = \sqrt{2^2 + 1^2 + 1^2 + 3^2} = \sqrt{15}.$$
Hence
$$\cos\alpha = \frac{\langle A,B\rangle}{\|A\|\,\|B\|} = \frac{11}{\sqrt{15}\cdot\sqrt{15}} = \frac{11}{15}.$$
