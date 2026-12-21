---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 18
question_label: "Post-test A"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 37)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The post-test has no printed answer key, so every verdict is derived in the solution."
  - "Statement 3 is printed with the doubled word 'adalah adalah'. It is kept verbatim."
---

## Problem

Post-test A

Jawablah BENAR atau SALAH.

1. Proyeksi pada sumbu-$x$ adalah operator linear satu-satu.
2. $T$ satu-satu jika dan hanya jika nulitas$(T) = 0$.
3. Pencerminan terhadap garis $y = x$ adalah adalah transformasi linear satu-satu.
4. Rotasi sebesar $\alpha$ merupakan transformasi linear satu-satu.
5. Dua matriks saling similar, maka nilai-nilai eigennya sama.
6. Dua matriks mempunyai determinan dan trace yang sama, maka mereka saling similar.

## Hint

For one-to-one questions, look at the kernel. For similarity questions, recall which quantities are preserved by $B = P^{-1}AP$, and try a small counterexample for the converse.

## Solution

1. **Salah.** Proyeksi pada sumbu-$x$ has kernel the $y$-axis, so distinct vectors such as $(0,1)$ and $(0,2)$ both map to $\mathbf{0}$. It is not one-to-one.

2. **Benar.** For a linear transformation, $T$ is one-to-one exactly when $\operatorname{Kernel}(T) = \{\mathbf{0}\}$, that is, when $\operatorname{nulitas}(T) = \dim\{\mathbf{0}\} = 0$.

3. **Benar.** Reflection across $y = x$ is $(x,y) \mapsto (y,x)$, with matrix $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ and determinant $-1 \neq 0$. It is invertible, hence one-to-one (and onto).

4. **Benar.** The rotation matrix $\begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}$ has determinant $\cos^2\alpha + \sin^2\alpha = 1 \neq 0$, so it is invertible for every $\alpha$.

5. **Benar.** If $B = P^{-1}AP$, then $B$ and $A$ have the same characteristic polynomial, since $\det(B - \lambda I) = \det(P^{-1}(A - \lambda I)P) = \det(A - \lambda I)$. Hence they have the same eigenvalues (with the same algebraic multiplicities).

6. **Salah.** Equal determinant and trace do not force similarity. For example, $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ both have determinant $0$ and trace $0$, but $\operatorname{rank}(A) = 1 \neq 0 = \operatorname{rank}(B)$, and rank is preserved under similarity.
