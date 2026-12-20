---
id: "alin-npc-lk-08-q02"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 2
question_label: "2"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 1-3)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 1-3)"
has_diagram: false
has_illegible: false
rubric_typo_suspected: true
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
---

## Problem

Contoh-contoh transformasi linear di ruang Euclid

a. $H : \mathbb{R}^2 \to \mathbb{R}^3$ dengan

$$H\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = \begin{bmatrix} x_1 + 2x_2 \\ -x_2 \\ 2x_2 - x_1 \end{bmatrix}$$

Bukti

b. Langkah pengerjaannya sama seperti soal sebelumnya

c. Berikut langkah-langkah untuk menentukan matriks transformasi linear. Pada kali ini, soal yang digunakan adalah soal 2a.

i. Tentukan basis standar domain.

ii. Cari hasil transformasi vektor basis standar

iii. Bentuk matriks transformasi $[H]$ dengan vektor kolomnya vektor-vektor hasil transformasi tadi

## Hint

Check the two linearity conditions component by component, then apply $H$ to the standard basis vectors of $\mathbb{R}^2$ and use their images as the columns of the matrix.

## Solution

a. Let $\mathbf{u} = (u_1, u_2)$, $\mathbf{v} = (v_1, v_2)$ and $k \in \mathbb{R}$. Then

$$H(\mathbf{u} + \mathbf{v}) = H\left(\begin{bmatrix} u_1 + v_1 \\ u_2 + v_2 \end{bmatrix}\right) = \begin{bmatrix} u_1 + v_1 + 2u_2 + 2v_2 \\ -u_2 - v_2 \\ 2u_2 + 2v_2 - u_1 - v_1 \end{bmatrix}$$

and

$$H(\mathbf{u}) + H(\mathbf{v}) = \begin{bmatrix} u_1 + 2u_2 \\ -u_2 \\ 2u_2 - u_1 \end{bmatrix} + \begin{bmatrix} v_1 + 2v_2 \\ -v_2 \\ 2v_2 - v_1 \end{bmatrix} = \begin{bmatrix} u_1 + v_1 + 2u_2 + 2v_2 \\ -u_2 - v_2 \\ 2u_2 + 2v_2 - u_1 - v_1 \end{bmatrix},$$

so $H(\mathbf{u} + \mathbf{v}) = H(\mathbf{u}) + H(\mathbf{v})$. Also

$$H(k\mathbf{u}) = H\left(\begin{bmatrix} ku_1 \\ ku_2 \end{bmatrix}\right) = \begin{bmatrix} ku_1 + 2ku_2 \\ -ku_2 \\ 2ku_2 - ku_1 \end{bmatrix} = k\begin{bmatrix} u_1 + 2u_2 \\ -u_2 \\ 2u_2 - u_1 \end{bmatrix} = kH(\mathbf{u}).$$

Both conditions hold, so $H$ is a linear transformation.

b. The same computation verbatim applies to any other example given in the worksheet.

c. The standard basis of the domain is $\{\mathbf{e}_1, \mathbf{e}_2\} = \{(1,0), (0,1)\}$. Applying $H$:

$$H(\mathbf{e}_1) = \begin{bmatrix} 1 \\ 0 \\ -1 \end{bmatrix}, \qquad H(\mathbf{e}_2) = \begin{bmatrix} 2 \\ -1 \\ 2 \end{bmatrix}.$$

Therefore

$$[H] = \begin{bmatrix} H(\mathbf{e}_1) & H(\mathbf{e}_2) \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 0 & -1 \\ -1 & 2 \end{bmatrix}.$$

## Rubric Notes

Official answer key (Pembahasan LK 8, pp. 1-3), verbatim with derivations elided as [...], since the full computation is reproduced in the Solution:

> a. [...] Terbukti, $H(\mathbf{u} + \mathbf{v}) = H(\mathbf{u}) + H(\mathbf{v})$ berlaku
>
> - $T(k\mathbf{u}) = kT(\mathbf{u})$ [...] Terbukti, $T(k\mathbf{u}) = kT(\mathbf{u})$ berlaku
>
> Karena kedua syarat transformasi linear terpenuhi, maka $H$ merupakan transformasi linear
>
> b. Langkah pengerjaannya sama seperti soal sebelumnya
>
> c. [...] Kita dapatkan $\mathbf{e}_1 = (1,0)$ dan $\mathbf{e}_2 = (0,1)$
>
> ii Cari hasil transformasi vektor basis standar
>
> $$H(\mathbf{e}_1) = \begin{bmatrix} 0 \\ 0 \\ -1 \end{bmatrix}, \qquad H(\mathbf{e}_2) = \begin{bmatrix} 2 \\ -1 \\ 2 \end{bmatrix}$$
>
> iii Bentuk matriks transformasi $[H]$ dengan vektor kolomnya vektor-vektor hasil transformasi tadi
>
> $$[H] = \begin{bmatrix} H(\mathbf{e}_1) & H(\mathbf{e}_2) \end{bmatrix} = \begin{bmatrix} 0 & 2 \\ 0 & -1 \\ -1 & 2 \end{bmatrix}$$
>
> Kesimpulan
>
> - Pada contoh-contoh di atas, dapat diamati bahwa transformasi linear mempertahankan operasi penjumlahan dua vektor dan perkalian vektor dengan skalar
> - Setiap transformasi linear $T : \mathbb{R}^m \to \mathbb{R}^n$ dapat disajikan sebagai perkalian dengan suatu matriks, yaitu $T(\mathbf{x}) = A\mathbf{x}$ untuk suatu matriks $A$ berordo $n \times m$

[Verification Note: The printed $H(\mathbf{e}_1) = (0,0,-1)$ and the resulting first column of $[H]$ are wrong. Since $H(x_1,x_2) = (x_1 + 2x_2, -x_2, 2x_2 - x_1)$, we get $H(1,0) = (1,0,-1)$, so $[H] = \begin{bmatrix} 1 & 2 \\ 0 & -1 \\ -1 & 2 \end{bmatrix}$, as confirmed with SymPy.]
