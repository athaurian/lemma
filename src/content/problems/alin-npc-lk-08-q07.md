---
id: "alin-npc-lk-08-q07"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 8-10)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 8-10)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
---

## Problem

a. Jika $T : V \to W$ adalah suatu transformasi linear, maka:

i. Himpunan $\{\mathbf{u} \in V : T(\mathbf{u}) = \mathbf{0}\}$ disebut ...

ii. Himpunan $\{T(\mathbf{u}) : \mathbf{u} \in V\}$ disebut ...

iii. Dimensi dari $\{\mathbf{u} \in V : T(\mathbf{u}) = \mathbf{0}\}$ disebut ...

iv. Dimensi dari $\{T(\mathbf{u}) : \mathbf{u} \in V\}$ disebut ...

b. Definisikan $T : \mathbb{R}^3 \to \mathbb{R}^2$ dengan

$$T(x_1, x_2, x_3) = (x_1 + x_3, 2x_1 + x_2 + 3x_3)$$

Tentukanlah

i. $\operatorname{range}(T)$ dan $\operatorname{kernel}(T)$

ii. $\operatorname{rank}(T)$ dan $\operatorname{nulitas}(T)$

c. Diberikan $T : P^2 \to P^3$ dengan

$$T(p(x)) = xp(x)$$

untuk setiap $p(x) \in P^2$. Tentukanlah

i. $\operatorname{range}(T)$ dan $\operatorname{kernel}(T)$

ii. $\operatorname{rank}(T)$ dan $\operatorname{nulitas}(T)$

## Hint

The kernel is the null space of the standard matrix and the range is its column space. Build $[T]$ column by column from the images of a basis, then use row reduction for the kernel.

## Solution

a. i. the kernel of $T$, written $\operatorname{kernel}(T)$. ii. the range of $T$, written $\operatorname{range}(T)$. iii. the nullity of $T$, written $\operatorname{nulitas}(T)$. iv. the rank of $T$, written $\operatorname{rank}(T)$.

b. The standard matrix is built from $T(1,0,0) = (1,2)$, $T(0,1,0) = (0,1)$, $T(0,0,1) = (1,3)$:

$$[T] = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 1 & 3 \end{bmatrix}.$$

i. The range is the column space of $[T]$. The first two columns $(1,2)$ and $(0,1)$ are linearly independent in $\mathbb{R}^2$, so $\operatorname{range}(T) = \mathbb{R}^2$. For the kernel, solve $x_1 + x_3 = 0$ and $2x_1 + x_2 + 3x_3 = 0$: with $x_3 = s$ we get $x_1 = -s$ and $x_2 = -s$. Hence

$$\operatorname{kernel}(T) = \{(-s, -s, s) \mid s \in \mathbb{R}\}.$$

ii. $\operatorname{rank}(T) = \dim(\operatorname{range}(T)) = 2$ and $\operatorname{nulitas}(T) = \dim(\operatorname{kernel}(T)) = 1$. Note $2 + 1 = 3 = \dim(\mathbb{R}^3)$.

c. i. For $p(x) = ax^2 + bx + c$,

$$\operatorname{range}(T) = \{xp(x) \mid p(x) \in P^2\} = \{ax^3 + bx^2 + cx \mid a, b, c \in \mathbb{R}\} = \operatorname{span}\{x, x^2, x^3\}.$$

Also $xp(x) = ax^3 + bx^2 + cx = 0$ for all $x$ forces $a = b = c = 0$, so $\operatorname{kernel}(T) = \{0\}$.

ii. $\operatorname{rank}(T) = \dim(\operatorname{range}(T)) = 3$ and $\operatorname{nulitas}(T) = \dim(\operatorname{kernel}(T)) = 0$. Note $3 + 0 = 3 = \dim(P^2)$.

## Rubric Notes

Official answer key (Pembahasan LK 8, pp. 8-10), verbatim:

> a. Jika $T : V \to W$ adalah suatu transformasi linear, maka:
>
> i. Himpunan $\{\mathbf{u} \in V : T(\mathbf{u}) = \mathbf{0}\}$ disebut kernel dari $T$ dan dinotasikan dengan $\operatorname{kernel}(T)$
>
> ii. Himpunan $\{T(\mathbf{u}) : \mathbf{u} \in V\}$ disebut range dari $T$ dan dinotasikan dengan $\operatorname{range}(T)$
>
> iii. Dimensi dari $\{\mathbf{u} \in V : T(\mathbf{u}) = \mathbf{0}\}$ disebut nulitas dari $T$ dan dinotasikan dengan $\operatorname{nulitas}(T)$
>
> iv. Dimensi dari $\{T(\mathbf{u}) : \mathbf{u} \in V\}$ disebut rank dari $T$ dan dinotasikan dengan $\operatorname{rank}(T)$
>
> b. [...] Menggunakan cara pembahasan 2c, kita dapatkan
>
> $$[T] = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 1 & 3 \end{bmatrix}$$
>
> i. $\operatorname{range}(T) = \operatorname{coll}([T]) = \mathbb{R}^2$
>
> $\operatorname{kernel}(T) = \operatorname{null}([T]) = \{(-s, -s, s) \mid s \in \mathbb{R}\}$
>
> ii. $\operatorname{rank}(T) = \dim(\operatorname{range}(T)) = 2$
>
> $\operatorname{nulitas}(T) = \dim(\operatorname{kernel}(T)) = 1$
>
> c. [...] Misalkan $p(x) = ax^2 + bx + c$, $a, b, c \in \mathbb{R}$ adalah sembarang vektor di $P^2$, maka
>
> $$\operatorname{range}(T) = \{xp(x) \mid p(x) \in P^2\} = \{x(ax^2 + bx + c) \mid a, b, c \in \mathbb{R}\} = \{ax^3 + bx^2 + cx \mid a, b, c \in \mathbb{R}\}$$
>
> Untuk mencari $\operatorname{kernel}(T)$, kita harus mencari $p(x) \in P^2$ sedemikian sehingga $xp(x) = 0$.
>
> $$xp(x) = 0$$
>
> $$x(ax^2 + bx + c) = 0$$
>
> $$ax^3 + bx^2 + cx = 0$$
>
> Sekarang, kita harus mencari nilai $a, b, c$ sehingga $ax^3 + bx^2 + cx = 0$. Kita dapatkan solusinya $\{0, 0, 0\}$ sehingga $p(x) = 0x^2 + 0x + 0 = 0$ saja yang memenuhi. Dengan demikian, $\operatorname{kernel}(T) = \{\mathbf{0}\}$.
>
> ii. $\operatorname{rank}(T) = \dim(\operatorname{range}(T)) = 3$
>
> $\operatorname{nulitas}(T) = \dim(\operatorname{kernel}(T)) = 0$
