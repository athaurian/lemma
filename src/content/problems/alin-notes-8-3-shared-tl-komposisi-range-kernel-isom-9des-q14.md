---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
question_number: 14
question_label: "LATIHAN A"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (p. 41)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide reads 'adalah adalah' in item 3 (duplicated word). It is transcribed once."
---

## Problem

LATIHAN

A Jawablah BENAR atau SALAH

1. Proyeksi pada sumbu-x adalah operator linier satu-satu.
2. $T$ satu-satu jika dan hanya jika nullitas $(T) = 0$.
3. Pencerminan terhadap garis $y = x$ adalah transformasi linier satu-satu.
4. Rotasi sebesar $\alpha$ merupakan transformasi linier satu-satu.
5. Dua matriks saling similar, maka nilai-nilai eigennya sama.
6. Dua matriks mempunyai determinan dan trace yang sama, maka mereka saling similar.

## Hint

For items 1 to 4 use the kernel criterion for one-to-one linear maps. For items 5 and 6 use the characteristic polynomial and look for a counterexample.

## Solution

1. **SALAH.** The projection $\begin{pmatrix} x \\ y \end{pmatrix} \mapsto \begin{pmatrix} x \\ 0 \end{pmatrix}$ has the $y$-axis as kernel, so it is not one-to-one.
2. **BENAR.** For a linear map $T$, $T(u) = T(v)$ exactly when $T(u - v) = 0$, so $T$ is one-to-one exactly when $\operatorname{Ker}(T) = \{0\}$, that is, when nullity$(T) = 0$.
3. **BENAR.** Reflection about $y = x$ has matrix $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, whose determinant is $-1 \neq 0$, so it is invertible and hence one-to-one.
4. **BENAR.** Rotation by $\alpha$ has matrix $\begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}$, whose determinant is $\cos^2\alpha + \sin^2\alpha = 1 \neq 0$, so it is invertible and hence one-to-one.
5. **BENAR.** Similar matrices satisfy $B = P^{-1}AP$, so $\det(\lambda I - B) = \det(P^{-1}(\lambda I - A)P) = \det(\lambda I - A)$. They have the same characteristic polynomial and therefore the same eigenvalues with the same algebraic multiplicities.
6. **SALAH.** Equal determinant and trace are necessary but not sufficient for similarity. The matrices $I_2$ and $J = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ both have determinant $1$ and trace $2$, but $I_2$ is similar only to itself and $J \neq I_2$.
