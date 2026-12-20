---
id: "alin-npc-lk-07-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-07"
question_number: 3
question_label: "3"
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-07-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK7 (tidak wajib dikumpulkan)/LK07_TL_Des2025.pdf (pp. 4-5)"
has_diagram: false
---

## Problem

3. Jawablah pertanyaan-pertanyaan terkait komposisi transformasi linear berikut:

a. Tunjukkan bahwa komposisi transformasi linear merupakan transformasi linear juga

b. Diketahui bahwa $T_{1}$ dan $T_{2}$ merupakan operator linear pada $\mathbb{R}^{2}$, dengan $T_{1}$ berupa proyeksi ortogonal terhadap sumbu-$y$ dan $T_{2}$ berupa shear searah sumbu-$x$ sebesar $\frac{3}{5}$. Tentukan $T_{1}\left(T_{2}\left(\begin{bmatrix} 3 \\ 2 \end{bmatrix}\right)\right)$ dan $T_{2}\left(T_{1}\left(\begin{bmatrix} 3 \\ 2 \end{bmatrix}\right)\right)$.

c. Meninjau soal (b), apakah komposisi transformasi linear bersifat komutatif? Berikan pendapat Anda.

## Hint

Use the definition of composition and the linearity of each map for part (a). For part (b), write both operators as matrices and multiply.

## Solution

a. Let $U, V, W$ be vector spaces and let $T: U \to V$ and $S: V \to W$ be linear. For $u, v \in U$ and $\alpha \in \mathbb{R}$,
$$(S \circ T)(u+v) = S\big(T(u+v)\big) = S\big(T(u)+T(v)\big) = S(T(u)) + S(T(v)) = (S \circ T)(u) + (S \circ T)(v),$$
and
$$(S \circ T)(\alpha u) = S\big(T(\alpha u)\big) = S\big(\alpha T(u)\big) = \alpha S(T(u)) = \alpha (S \circ T)(u).$$
So $S \circ T$ satisfies both defining properties and is a linear transformation.

b. Projection onto the $y$-axis is $T_{1}(x,y) = (0,y)$, with matrix $[T_{1}] = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$. Shear in the $x$-direction by $\frac{3}{5}$ is $T_{2}(x,y) = \left(x + \frac{3}{5}y,\ y\right)$, with matrix $[T_{2}] = \begin{bmatrix} 1 & 3/5 \\ 0 & 1 \end{bmatrix}$.

First,
$$T_{2}\begin{bmatrix} 3 \\ 2 \end{bmatrix} = \begin{bmatrix} 3 + \frac{6}{5} \\ 2 \end{bmatrix} = \begin{bmatrix} 21/5 \\ 2 \end{bmatrix}, \qquad T_{1}\begin{bmatrix} 21/5 \\ 2 \end{bmatrix} = \begin{bmatrix} 0 \\ 2 \end{bmatrix}.$$
Then
$$T_{1}\begin{bmatrix} 3 \\ 2 \end{bmatrix} = \begin{bmatrix} 0 \\ 2 \end{bmatrix}, \qquad T_{2}\begin{bmatrix} 0 \\ 2 \end{bmatrix} = \begin{bmatrix} \frac{6}{5} \\ 2 \end{bmatrix}.$$
So $T_{1}\left(T_{2}\left(\begin{bmatrix} 3 \\ 2 \end{bmatrix}\right)\right) = \begin{bmatrix} 0 \\ 2 \end{bmatrix}$ and $T_{2}\left(T_{1}\left(\begin{bmatrix} 3 \\ 2 \end{bmatrix}\right)\right) = \begin{bmatrix} 6/5 \\ 2 \end{bmatrix}$.

c. No. The two results in part (b) differ, so $T_{1} \circ T_{2} \neq T_{2} \circ T_{1}$: composition of linear transformations is associative but not commutative in general. It is commutative exactly when the corresponding matrices commute, $[T_{1}][T_{2}] = [T_{2}][T_{1}]$, which fails here since
$$[T_{1}][T_{2}] = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 3/5 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}, \qquad [T_{2}][T_{1}] = \begin{bmatrix} 1 & 3/5 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 3/5 \\ 0 & 1 \end{bmatrix}.$$