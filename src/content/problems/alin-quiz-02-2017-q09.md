---
id: "alin-quiz-02-2017-q09"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-02-2017-kelas-ac"
question_number: 9
question_label: "III.3"
points: 6
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Selasa 12 Desember 2017)."
  - "The problem statement keeps the source's \"i.e.\" verbatim, which the documentation style checker flags."
---

## Problem

3. [6] $T : \mathbb{R}^2 \to \mathbb{R}^2$ adalah dilatasi dengan faktor $k = 2$ (i.e. $T(\vec{x}) = 2\vec{x}$). Tentukan Kernel(T), Range(T), Nulitas(T), dan Rank(T).

## Hint

Dilation by $k$ is multiplication by the scalar matrix $kI_2$. Solve $T(\mathbf{x}) = \mathbf{0}$ for the kernel, then read the range off the columns.

## Solution

The standard matrix is built from the images of the standard basis:

$$T\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 2 \\ 0 \end{pmatrix}, \quad T\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 0 \\ 2 \end{pmatrix}, \quad [T] = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}.$$

Kernel: solve

$$\begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix},$$

which gives $2a = 0$ and $2b = 0$, so $a = b = 0$. Hence $\operatorname{Kernel}(T) = \{\mathbf{0}\}$ and the nullity is $\dim(\operatorname{Kernel}(T)) = 0$.

Range: for any $(a, b)$,

$$T\begin{pmatrix} a \\ b \end{pmatrix} = a\begin{pmatrix} 2 \\ 0 \end{pmatrix} + b\begin{pmatrix} 0 \\ 2 \end{pmatrix},$$

so $\operatorname{Range}(T) = \operatorname{span}\left\{\begin{bmatrix} 2 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 2 \end{bmatrix}\right\} = \mathbb{R}^2$ and the rank is $\dim(\operatorname{Range}(T)) = 2$.

## Rubric Notes

Official solution (verbatim from the rubric, math in KaTeX), organized by the rubric's parts a-d. Printed standard matrix: $[T] = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$.

a. Kernel(T) adalah semua vektor $\begin{pmatrix} a \\ b \end{pmatrix}$ di $\mathbb{R}^2$ sedemikian hingga $T\begin{pmatrix} a \\ b \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$. Atau dalam bentuk perkalian dengan matriks standard, $\begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$. Untuk mendapatkan Kernel(T), selesaikan persamaan homogen yang dihasilkan: $\begin{bmatrix} 2a \\ 2b \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$, $a = 0$, $b = 0$. Hal ini berarti vektor yang dipetakan ke vektor nol merupakan vektor nol. Sehingga, Kernel(T) = {0}.

b. Nulitas(T) merupakan dimensi Kernel(T), yaitu 0

c. Range(T) adalah himpunan semua vektor di $\mathbb{R}^2$ yang diperoleh dari $T\begin{pmatrix} a \\ b \end{pmatrix}$, dengan $\begin{pmatrix} a \\ b \end{pmatrix}$ adalah vektor di $\mathbb{R}^2$. Sehingga, dapat ditulis sebagai $T\begin{pmatrix} a \\ b \end{pmatrix} = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} a \\ b \end{bmatrix} = a\begin{bmatrix} 2 \\ 0 \end{bmatrix} + b\begin{bmatrix} 0 \\ 2 \end{bmatrix}$. Hal ini berarti bahwa Range(T) adalah span(S) = $\mathbb{R}^2$, dengan $S = \left\{\begin{bmatrix} 2 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 2 \end{bmatrix}\right\}$.

d. Rank(T) merupakan dimensi Range(T), yaitu jumlah vektor pada basis range(T). Dari poin c, salah satu basis Range(T) adalah $S = \left\{\begin{bmatrix} 2 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 2 \end{bmatrix}\right\}$. Dengan demikian, Rank(T) = 2.

Point weight printed in the source: [6]. Re-checked with SymPy: $\det(2I_2) = 4 \neq 0$, so the kernel is trivial and the rank is 2.
