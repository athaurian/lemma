---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 19
question_label: "Contoh 3.6"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 33)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide reuses the name S for two different sets. The first S and T are kept as printed, and the second S is labelled S' in the solution to avoid confusion."
  - "Lecture slide worked example from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 3.6. himpunan orthogonal di $M^{2x2}$

Hasil kali dalam di $M^{2x2}$ adalah $\langle A, B \rangle = \operatorname{trace}(A^T B)$ untuk setiap $A$, $B$ matriks $2x2$.

$$S = \left\{ \begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} \right\} \text{ orthogonal}$$

$$T = \left\{ \begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix} \right\} \text{ orthogonal}$$

$$S = \left\{ \begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix}, \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} \right\} \text{ tidak ortogonal}$$

## Hint

For $\langle A, B \rangle = \operatorname{trace}(A^T B)$ the inner product is the sum of the entrywise products, $\sum_{i,j} a_{ij}b_{ij}$. Check every pair in each set.

## Solution

Under $\langle A, B \rangle = \sum_{i,j} a_{ij}b_{ij}$:

- $S$: every pair has disjoint nonzero entries, so all pairwise inner products are $0$. The set is orthogonal.
- $T$: the pairwise products are $2\cdot0 + 0\cdot1 + 0\cdot0 + 0\cdot0 = 0$ for the first pair, and similarly $0$ for the other two pairs. The set is orthogonal.
- The second $S$ (call it $S'$): for $A = \begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}$, $\langle A, B \rangle = 2\cdot 1 + 1\cdot 1 + 1\cdot 0 + 0\cdot 0 = 3 \neq 0$, so $S'$ is not orthogonal.

The slide's three labels are therefore correct.
