---
id: "alin-npc-lk-08-q09"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 9
question_label: "9"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 11-12)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 11-12)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
---

## Problem

a. Pada pembahasan ini hanya ada rumus dan matriks standar.

b. Misalkan $T : \mathbb{R}^n \to \mathbb{R}^n$ adalah suatu transformasi linear, maka pernyataan berikut ini ekuivalen

i. $[T]$ memiliki invers

ii. $\operatorname{range}(T) = \mathbb{R}^n$

iii. $T$ bersifat satu-satu dan pada (bijektif)

## Hint

For part a, compute the image of $(x,y)$ under each geometric operator or read it off the standard basis. For part b, use that $[T]$ is a square matrix and apply the invertible matrix theorem together with rank-nullity.

## Solution

a. The standard linear operators on $\mathbb{R}^2$ together with their formulas and standard matrices:

- Projection onto the $x$-axis: $T(x,y) = (x,0)$, $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$.
- Projection onto the $y$-axis: $T(x,y) = (0,y)$, $\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$.
- Reflection about the $x$-axis: $T(x,y) = (x,-y)$, $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$.
- Reflection about the $y$-axis: $T(x,y) = (-x,y)$, $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$.
- Reflection about the origin: $T(x,y) = (-x,-y)$, $\begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$.
- Reflection about the line $y = x$: $T(x,y) = (y,x)$, $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$.
- Rotation about the origin by the angle $\theta$ counterclockwise: $T(x,y) = (x\cos\theta - y\sin\theta, x\sin\theta + y\cos\theta)$, $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$.
- Expansion or compression along the $x$-axis: $T(x,y) = (kx,y)$, $\begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}$.
- Shear by $k$ along the $x$-axis: $T(x,y) = (x+ky,y)$, $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$.

Each matrix acts on $\begin{bmatrix} x \\ y \end{bmatrix}$ to give the listed formula.

b. For a linear $T : \mathbb{R}^n \to \mathbb{R}^n$ the standard matrix $[T]$ is square, so the invertible matrix theorem applies:

- $[T]$ is invertible if and only if its column space is all of $\mathbb{R}^n$, that is $\operatorname{range}(T) = \mathbb{R}^n$.
- $[T]$ is invertible if and only if its columns are linearly independent (kernel $\{\mathbf{0}\}$, so $T$ is one-to-one) and they span $\mathbb{R}^n$ (so $T$ is onto), that is $T$ is bijective.

Hence i, ii, and iii are equivalent.

## Rubric Notes

Official answer key (Pembahasan LK 8, pp. 11-12), verbatim:

> a. Pada pembahasan ini hanya ada rumus dan matriks standar.
>
> | Operator Linear | Rumus | Matriks Standar |
> | --- | --- | --- |
> | Proyeksi pada sumbu $x$ | $T(x,y) = (x,0)$ | $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ |
> | Proyeksi pada sumbu $y$ | $T(x,y) = (0,y)$ | $\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$ |
> | Pencerminan terhadap sumbu $x$ | $T(x,y) = (x,-y)$ | $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ |
> | Pencerminan terhadap sumbu $y$ | $T(x,y) = (-x,y)$ | $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ |
> | Pencerminan terhadap titik asal | $T(x,y) = (-x,-y)$ | $\begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$ |
> | Pencerminan terhadap garis $y = x$ | $T(x,y) = (y,x)$ | $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ |
> | Rotasi di sekitar titik asal dengan sudut $\theta$ berlawanan arah jarum jam | $T(x,y) = (x\cos\theta - y\sin\theta, x\sin\theta + y\cos\theta)$ | $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ |
> | Ekspansi atau kompresi ke arah sumbu $x$ | $T(x,y) = (kx,y)$ | $\begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}$ |
> | Shear sebesar $k$ searah sumbu $x$ | $T(x,y) = (x+ky,y)$ | $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$ |
>
> b. Misalkan $T : \mathbb{R}^n \to \mathbb{R}^n$ adalah suatu transformasi linear, maka pernyataan berikut ini ekuivalen
>
> i. $[T]$ memiliki invers
>
> ii. $\operatorname{range}(T) = \mathbb{R}^n$
>
> iii. $T$ bersifat satu-satu dan pada (bijektif)
