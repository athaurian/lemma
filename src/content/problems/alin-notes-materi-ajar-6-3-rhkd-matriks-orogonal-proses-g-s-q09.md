---
id: "alin-notes-materi-ajar-6-3-rhkd-matriks-orogonal-proses-g-s-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.3 RHKD Matriks Ortogonal, Proses G-S"
paper_slug: "alin-notes-materi-ajar-6-3-rhkd-matriks-orogonal-proses-g-s"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_3 RHKD Matriks Orogonal, Proses G-S.pdf (p. 29)"
rubric_files: []
has_diagram: false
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

4. Write $A = [\mathbf{a}_1\ \mathbf{a}_2\ \ldots\ \mathbf{a}_n]$. Since $A^T A = I$, we can compute the $(i,j)$ entry.
$$[I]_{ij} = [A^T A]_{ij} = \mathbf{a}_i^T \mathbf{a}_j = \mathbf{a}_i \cdot \mathbf{a}_j = \begin{cases} 1, & \text{jika } i = j \\ 0, & \text{jika } i \neq j \end{cases}$$
For $i = j$ this says $\|\mathbf{a}_i\|^2 = 1$. For $i \neq j$ it says the columns are pairwise orthogonal. Hence the columns are orthonormal. (The same argument applied to $A A^T = I$ shows the rows are orthonormal too.)
