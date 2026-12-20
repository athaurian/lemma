---
id: "alin-npc-lk-08-q04"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 4-5)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 4-5)"
has_diagram: false
has_illegible: false
rubric_typo_suspected: true
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
---

## Problem

Pertama, kita tentukan matriks transformasi $[T]$. Caranya sama seperti pembahasan 2c. Kita dapatkan

$$[T] = \begin{bmatrix} 2 & 1 \\ 2 & 3 \end{bmatrix}$$

a. Cari nilai eigen $[T]$ dengan mencari solusi dari persamaan karakteristik (solusi $\det(\lambda I - [T]) = 0$).

b. Sudah ditemukan di soal sebelumnya.

c. Akan dicari himpunan vektor eigen untuk nilai eigen $\lambda = 1$. Silakan cari himpunan vektor eigen untuk nilai eigen satunya lagi sebagai latihan. Pembahasan yang ada di sini juga bisa dijadikan referensi untuk mencari himpunan vektor eigen lainnya.

d. Untuk mencari determinan, kita bisa menggunakan cara biasanya. Namun, untuk kali ini, kebetulan kita sudah mendapatkan persamaan karakteristiknya sehingga kita bisa memanfaatkannya untuk menghitung determinan $[T]$.

## Hint

Solve $\det(\lambda I - [T]) = 0$ for the eigenvalues. For each eigenvalue, find a basis of the null space of $\lambda I - [T]$, and remember that the determinant is the product of the eigenvalues counted with algebraic multiplicity.

## Solution

With $[T] = \begin{bmatrix} 2 & 1 \\ 2 & 3 \end{bmatrix}$:

a. The characteristic equation is

$$\det(\lambda I - [T]) = \begin{vmatrix} \lambda - 2 & -1 \\ -2 & \lambda - 3 \end{vmatrix} = (\lambda - 2)(\lambda - 3) - (-1)(-2) = \lambda^2 - 5\lambda + 4 = (\lambda - 4)(\lambda - 1) = 0,$$

so the eigenvalues are $\lambda_1 = 4$ and $\lambda_2 = 1$. In particular $4$ is an eigenvalue of $[T]$.

b. Nothing new is needed here.

c. For $\lambda = 1$,

$$E_1 = \operatorname{Null}(I - [T]) = \operatorname{Null}\left(\begin{bmatrix} -1 & -1 \\ -2 & -2 \end{bmatrix}\right) = \{(-s, s) \mid s \in \mathbb{R}\} = \operatorname{span}\{(-1,1)\}.$$

The set of eigenvectors for $\lambda = 1$ is $E_1 \setminus \{\mathbf{0}\}$. For the other eigenvalue, $E_4 = \operatorname{Null}(4I - [T]) = \operatorname{Null}\left(\begin{bmatrix} 2 & -1 \\ -2 & 1 \end{bmatrix}\right) = \operatorname{span}\{(1,2)\}$.

d. The characteristic polynomial factors as $p(\lambda) = (\lambda - 4)(\lambda - 1)$, so

$$\det([T]) = 4^1 \cdot 1^1 = 4.$$

Directly, $\det([T]) = 2 \cdot 3 - 1 \cdot 2 = 4$.

## Rubric Notes

Official answer key (Pembahasan LK 8, pp. 4-5), verbatim:

> a. [...] $\det(\lambda I - [T]) = 0$
>
> $$\begin{vmatrix} \lambda - 2 & -1 \\ -2 & \lambda - 3 \end{vmatrix} = 0$$
>
> $$(\lambda - 2)(\lambda - 3) - (-1)(-2) = 0$$
>
> $$\lambda^2 - 5\lambda + 6 - 2 = 0$$
>
> $$\lambda^2 - 5\lambda + 4 = 0$$
>
> $$(\lambda - 4)(\lambda - 1) = 0$$
>
> Kita dapatkan nilai eigennya $\lambda_1 = 4$ dan $\lambda_2 = 1$. Terbukti 4 adalah salah satu nilai eigen dari $[T]$.
>
> b. Sudah ditemukan di soal soal sebelumnya.
>
> c. [...] Untuk mencari himpunan vektor eigen yang bersesuaian dengan $\lambda = 1$, kita harus mencari ruang eigen yang bersesuaian ($E_1$) terlebih dahulu.
>
> $$E_1 = \operatorname{Null}(I - [T]) = \operatorname{Null}\left(\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} - \begin{bmatrix} 2 & 1 \\ 2 & 3 \end{bmatrix}\right) = \operatorname{Null}\left(\begin{bmatrix} -1 & -1 \\ -2 & -2 \end{bmatrix}\right)$$
>
> Kita cari ruang null matriks di atas, kita dapatkan $E_2 = \{(-s,s) \mid s \in \mathbb{R}\}$. Untuk mendapatkan himpunan vektor eigen yang bersesuaian dengan $\lambda = 1$, kita cukup membuang vektor nol di $E_1$. Kita dapatkan himpunan vektor eigen yang bersesuaian dengan $\lambda = 1$ adalah $E_2 - \{\mathbf{0}\}$.
>
> d. [...] Secara umum, jika matriks $A$ mempunyai persamaan karakteristik
>
> $$p(\lambda) = (\lambda - \lambda_1)^{a_1}(\lambda - \lambda_2)^{a_2} \ldots (\lambda - \lambda_n)^{a_n}$$
>
> maka
>
> $$\det(A) = \lambda_1^{a_1}\lambda_2^{a_2} \ldots \lambda_3^{a_3}$$
>
> Dengan demikian,
>
> $$\det([T]) = 4^1 \times 1^1 = 4$$

[Verification Note: The eigenspace for $\lambda = 1$ is $E_1$, so the printed "$E_2$" in part c is a labelling slip. The general determinant formula should end with $\lambda_n^{a_n}$, not $\lambda_3^{a_3}$. SymPy confirms $\det([T]) = 4$ and the eigenvalues $\{4, 1\}$.]
