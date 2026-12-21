---
id: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Matriks Ortogonal, Proses Gram-Schmidt, Dekomposisi QR (Materi Ajar 6_3, Jan 2023)"
paper_slug: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1"
question_number: 9
question_label: "Latihan: sifat-sifat matriks ortogonal"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/22_Materi Ajar 6_3 RHKD Matriks Ortogonal Proses G-S Dekomposisi Jan2023 (1).pdf (p. 27)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Lecture slide exercise from the Ruang Hasil Kali Dalam (bagian 3) deck. No rubric or answer key exists."
---

## Problem

1. Invers matriks ortogonal adalah matriks ortogonal.
2. Hasil kali matriks-matriks ortogonal akan menghasilkan matriks ortogonal.
3. Jika $A$ ortogonal, maka $\det(A) = 1$ atau $\det(A) = -1$.
4. Matriks ortogonal memiliki kolom-kolom yang ortonormal (buktikan).

$$A = [\mathbf{a}_1\ \mathbf{a}_2\ \ldots\ \mathbf{a}_n]$$

$$[I]_{ij} = [A^T A]_{ij} = \mathbf{a}_i^T \mathbf{a}_j = \begin{cases} 1, & \text{jika } i = j \\ 0, & \text{jika } i \neq j \end{cases}$$

Buktikan sifat-sifat di atas sebagai latihan.

## Hint

A square matrix is orthogonal exactly when $A^T = A^{-1}$. For properties 1 and 2, transpose the inverse and the product. For property 4, read the entries of $A^T A$.

## Solution

Throughout, $A$ is orthogonal means $A^T = A^{-1}$, equivalently $A^T A = I = A A^T$.

1. Let $A$ be orthogonal. Then $(A^{-1})^T = (A^T)^T = A = (A^{-1})^{-1}$, so the inverse also satisfies the defining relation and $A^{-1}$ is orthogonal.

2. Let $A$ and $B$ be orthogonal. Then $(AB)^T = B^T A^T = B^{-1} A^{-1} = (AB)^{-1}$, so $AB$ is orthogonal.

3. If $A$ is orthogonal, then $\det(A) = \det(A^T) = \det(A^{-1}) = 1/\det(A)$. Multiplying by $\det(A)$ gives $\det(A)^2 = 1$, so $\det(A) = 1$ or $\det(A) = -1$.

4. Write $A = [\mathbf{a}_1\ \mathbf{a}_2\ \ldots\ \mathbf{a}_n]$ and compute the $(i,j)$ entry of $A^T A$.
$$[I]_{ij} = [A^T A]_{ij} = \mathbf{a}_i^T \mathbf{a}_j = \mathbf{a}_i \cdot \mathbf{a}_j = \begin{cases} 1, & \text{jika } i = j \\ 0, & \text{jika } i \neq j \end{cases}$$
For $i = j$ this says $\|\mathbf{a}_i\|^2 = 1$. For $i \neq j$ it says the columns are pairwise orthogonal. Hence the columns are orthonormal. Applying the same argument to $A A^T = I$ shows the rows are orthonormal too.
