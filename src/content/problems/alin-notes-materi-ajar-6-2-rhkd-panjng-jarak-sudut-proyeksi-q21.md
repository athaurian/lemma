---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 21
question_label: "Contoh 3.6"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 37)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide labels both the first and the third set S. The sets are indexed (i), (ii), (iii) here to keep them apart."
  - "Set (i) contains the zero matrix, so it is orthogonal but not linearly independent."
  - "Academic year and term are not printed on the slides."
---

## Problem

Hasil kali dalam di $M^{2\times2}$ adalah $\langle A, B\rangle = \operatorname{trace}(A^T B)$ untuk setiap $A$, $B$ matriks $2\times2$. Tentukan himpunan mana yang ortogonal.

(i)
$$S = \left\{\begin{bmatrix}2&0\\0&0\end{bmatrix}, \begin{bmatrix}0&1\\0&0\end{bmatrix}, \begin{bmatrix}0&0\\0&0\end{bmatrix}\right\}$$

(ii)
$$T = \left\{\begin{bmatrix}2&0\\0&0\end{bmatrix}, \begin{bmatrix}0&1\\0&0\end{bmatrix}, \begin{bmatrix}0&0\\1&1\end{bmatrix}\right\}$$

(iii)
$$S = \left\{\begin{bmatrix}2&1\\1&0\end{bmatrix}, \begin{bmatrix}1&1\\0&0\end{bmatrix}, \begin{bmatrix}0&1\\1&0\end{bmatrix}\right\}$$

## Hint

For $\langle A, B\rangle = \operatorname{trace}(A^T B)$ the inner product is the sum of the entrywise products $a_{ij}b_{ij}$. A set is orthogonal when every pair of distinct members has inner product zero.

## Solution

(i) Every pair has inner product zero. For example,
$$\left\langle\begin{bmatrix}2&0\\0&0\end{bmatrix}, \begin{bmatrix}0&1\\0&0\end{bmatrix}\right\rangle = 2\cdot 0 + 0\cdot 1 + 0\cdot 0 + 0\cdot 0 = 0,$$
and the zero matrix is orthogonal to everything. So (i) is orthogonal. It is not linearly independent, since it contains the zero matrix.

(ii) Again every pair has inner product zero:
$$\left\langle\begin{bmatrix}2&0\\0&0\end{bmatrix}, \begin{bmatrix}0&0\\1&1\end{bmatrix}\right\rangle = 0, \qquad \left\langle\begin{bmatrix}0&1\\0&0\end{bmatrix}, \begin{bmatrix}0&0\\1&1\end{bmatrix}\right\rangle = 0,$$
and the first pair was checked in (i). So (ii) is orthogonal.

(iii) This set is not orthogonal, because
$$\left\langle\begin{bmatrix}2&1\\1&0\end{bmatrix}, \begin{bmatrix}1&1\\0&0\end{bmatrix}\right\rangle = 2\cdot 1 + 1\cdot 1 + 1\cdot 0 + 0\cdot 0 = 3 \neq 0.$$
