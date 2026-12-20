---
id: "alin-npc-lk-08-q11"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 11
question_label: "11"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 12-13)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 12-13)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
  - "Part c prints T(x,y) = T(2x,2y), read as T(x,y) = (2x,2y), which matches the rubric matrix [T] = [[2,0],[0,2]]."
  - "The rubric proof of d is circular at one step; the Solution gives the rigorous uniqueness argument."
---

## Problem

a. $T^{-1}$ adalah invers transformasi linear $T$ jika dan hanya jika ...

b. Syarat transformasi linear mempunyai invers adalah ...

c. Misalkan $T(x,y) = T(2x,2y)$. Tentukan $T^{-1}(x,y)$.

d. Buktikan bahwa $[T^{-1}] = [T]^{-1}$.

## Hint

Two maps are inverses when both compositions are the identity. For c, build the standard matrix and invert it. For d, use that the matrix of a composition is the product of the matrices.

## Solution

a. $(T \circ T^{-1})(\mathbf{y}) = \mathbf{y}$ for every $\mathbf{y}$ in the codomain and $(T^{-1} \circ T)(\mathbf{x}) = \mathbf{x}$ for every $\mathbf{x}$ in the domain.

b. $T$ must be one-to-one and onto (bijective).

c. Reading the printed formula as $T(x,y) = (2x,2y)$, the standard matrix is $[T] = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$, whose inverse is

$$[T^{-1}] = [T]^{-1} = \begin{bmatrix} \tfrac{1}{2} & 0 \\ 0 & \tfrac{1}{2} \end{bmatrix}, \qquad T^{-1}(x,y) = \left(\tfrac{1}{2}x, \tfrac{1}{2}y\right).$$

d. Since $T \circ T^{-1} = I$ and $T^{-1} \circ T = I$, taking standard matrices gives

$$[T][T^{-1}] = I \quad \text{and} \quad [T^{-1}][T] = I.$$

So $[T^{-1}]$ is a matrix inverse of $[T]$. Matrix inverses are unique (if $AB = I$ and $CA = I$ then $B = IB = (CA)B = C(AB) = C$), hence $[T^{-1}] = [T]^{-1}$.

## Rubric Notes

Official answer key (Pembahasan LK 8, pp. 12-13), verbatim:

> a. $T^{-1}$ adalah invers transformasi linear $T$ jika dan hanya jika $(T \circ T^{-1})(\mathbf{y}) = \mathbf{y}$ dan $(T^{-1} \circ T)(\mathbf{x}) = \mathbf{x}$
>
> b. Syarat transformasi linear mempunyai invers adalah satu-satu dan pada (bijektif)
>
> c. Misalkan $T(x,y) = T(2x,2y)$. Menggunakan cara di pembahasan 2c, kita dapatkan
>
> $$[T] = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$$
>
> Perhatikan bahwa $[T]$ invertibel sehingga kita bisa dapatkan fungsi inversnya
>
> $$[T^{-1}] = [T]^{-1} = \begin{bmatrix} 1/2 & 0 \\ 0 & 1/2 \end{bmatrix}$$
>
> $$T^{-1}(x,y) = \left(\frac{1}{2}x, \frac{1}{2}y\right)$$
>
> d. Komposisi suatu transformasi linear dengan inversnya $(T \circ T^{-1})$ menghasilkan transformasi identitas. Dengan demikian, kita bisa nyatakan komposisi tersebut sebagai berikut.
>
> $$[T][T^{-1}] = I$$
>
> Transformasi linear yang memiliki invers pasti memiliki matriks transformasi linear yang invertibel sehingga
>
> $$[T][T^{-1}] = I$$
>
> $$[T][T^{-1}] = [T][T]^{-1}$$
>
> $$[T^{-1}] = [T]^{-1}$$
>
> Terbukti, $[T^{-1}] = [T]^{-1}$.
