---
id: "alin-npc-lk-08-q12"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 12
question_label: "12"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 13-14)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 13-14)"
has_diagram: false
has_illegible: false
rubric_typo_suspected: true
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
---

## Problem

a. Misalkan $T : V \to W$ adalah transformasi linear, maka $T$ adalah suatu isomorfisma apabila ...

b. Jika terdapat suatu isomorfisma dari $V$ ke $W$, maka $V$ dan $W$ dikatakan ...

c. i. $V = \operatorname{span}(\{\sin x, \cos x\}) = \{a\sin x + b\cos x \mid a, b \in \mathbb{R}\}$ dan $T : V \to \mathbb{R}^2$ dengan

$$T(a\sin x + b\cos x) = (a,b)$$

Buktikan bahwa $T$ isomorfisma.

ii. $H : P^2 \to M^{2 \times 2}$ dengan

$$H(p(x)) = \begin{bmatrix} p(0) & p(1) \\ p(1) & p(0) \end{bmatrix}$$

untuk $p(x) \in P^2$ dan $a, b, c \in \mathbb{R}$. Tunjukkan bahwa $H$ bukan isomorfisma.

## Hint

An isomorphism is a linear bijection. Show linearity, then injectivity via the kernel and surjectivity via the range. For $H$, two different polynomials with the same values at $0$ and $1$ have the same image.

## Solution

a. $T$ is an isomorphism when $T$ is linear and bijective (one-to-one and onto).

b. $V$ and $W$ are said to be isomorphic.

c. i. $T$ is linear: for $\mathbf{v}_1 = a_1\sin x + b_1\cos x$, $\mathbf{v}_2 = a_2\sin x + b_2\cos x$ and $k \in \mathbb{R}$,

$$T(\mathbf{v}_1 + \mathbf{v}_2) = (a_1 + a_2, b_1 + b_2) = T(\mathbf{v}_1) + T(\mathbf{v}_2), \qquad T(k\mathbf{v}_1) = (ka_1, kb_1) = kT(\mathbf{v}_1).$$

It is one-to-one: $T(a\sin x + b\cos x) = (0,0)$ gives $a = b = 0$, so the kernel is $\{\mathbf{0}\}$. It is onto: every $(a,b) \in \mathbb{R}^2$ is the image of $a\sin x + b\cos x$. Hence $T$ is a linear bijection, that is, an isomorphism.

ii. $H$ is linear because $p \mapsto p(0)$ and $p \mapsto p(1)$ are linear functionals. But $H$ is not one-to-one: $p(x) = x$ and $q(x) = x^2$ are different polynomials with $p(0) = q(0) = 0$ and $p(1) = q(1) = 1$, so

$$H(p) = H(q) = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$

Since $H$ is not one-to-one, it is not bijective and therefore not an isomorphism.

## Rubric Notes

Official answer key (Pembahasan LK 8, pp. 13-14), verbatim:

> a. Misalkan $T : V \to W$ adalah transformasi linear, maka $T$ adalah suatu isomorfisma apabila memiliki sifat bijektif.
>
> b. Jika terdapat suatu isomorfisma dari $V$ ke $W$, maka $V$ dan $W$ dikatakan isomorfis.
>
> c. i. $V = \operatorname{span}(\{\sin x, \cos x\}) = \{a\sin x + b\cos x \mid a, b \in \mathbb{R}\}$ dan $T : V \to \mathbb{R}^2$ dengan
>
> $$T(a\sin x + b\cos x) = (a,b)$$
>
> Untuk membuktikan isomorfisma, kita harus membuktikan bahwa transformasi linear tersebut bijektif (satu-satu dan pada). Untuk membuktikan bahwa transformasi linear satu-satu, kita harus menunjukkan bahwa $\operatorname{kernel}(T) = \{\mathbf{0}\}$. Pada kasus ini, kernelnya adalah $\{\mathbf{0}\}$. Untuk pembuktiannya mirip seperti pembahasan 7c.i.
>
> Sementara itu, untuk membuktikan bahwa transformasi linear bersifat pada, kita perlu menunjukkan bahwa range transformasi linearnya sama dengan kodomain atau menunjukkan bahwa rank domain memiliki nilai yang sama dengan rank kodomain. Pada kasus ini, rank($V$) = 2 dan rank($\mathbb{R}^2$). Dengan demikian, $T$ merupakan isomorfisma.
>
> ii. $H : P^2 \to M^{2 \times 2}$ dengan
>
> $$H(p(x)) = \begin{bmatrix} p(0) & p(1) \\ p(1) & p(0) \end{bmatrix}$$
>
> $$H(ax^2 + bx + c) = \begin{bmatrix} 0 & a + b + c \\ a + b + c & 0 \end{bmatrix}$$
>
> dengan $p(x) \in P^2$ dan $a, b, c \in \mathbb{R}$ Perhatikan bahwa transformasi linear ini tidak satu-satu. Misalkan kita ambil $p(x) = 0$ dan $q(x) = x - 1$. Berdasarkan transformasi linear di atas, kita dapatkan
>
> $$H(p(x)) = H(0) = \begin{bmatrix} 0 & 0 + 0 + 0 \\ 0 + 0 + 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$$
>
> $$H(q(x)) = H(x - 1) = \begin{bmatrix} 0 & 0 + 1 + (-1) \\ 0 + 1 + (-1) & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$$
>
> Perhatikan bahwa ada lebih dari satu vektor di $P^2$ yang dipetakan ke $\mathbf{0}$ di $M^{2 \times 2}$ sehingga transformasi linear tersebut tidak satu-satu dan bukanlah isomorfisma.

[Verification Note: The printed $H(ax^2 + bx + c) = \begin{bmatrix} 0 & a+b+c \\ a+b+c & 0 \end{bmatrix}$ should have $c$ in the diagonal entries, since $p(0) = c$. Consequently for $q(x) = x - 1$ the image is $\begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$, not the zero matrix. The conclusion is still correct: $p(x) = x$ and $q(x) = x^2$ both map to $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, so $H$ is not one-to-one.]
