---
id: "alin-npc-lk-07-q01"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-07"
question_number: 1
question_label: "1"
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK7 (tidak wajib dikumpulkan)/LK07_TL_Des2025.pdf (pp. 1-2)"
has_diagram: false
---

## Problem

1. Buktikan bahwa fungsi berikut ini merupakan transformasi linear.

a. $T: \mathbb{R}^{2} \to \mathbb{R}^{3}$ dengan $T\left(\begin{bmatrix} x_{1} \\ x_{2} \end{bmatrix}\right) \mapsto \begin{bmatrix} 2x_{1} - x_{2} \\ 8x_{1} \\ x_{1} - 4x_{2} \end{bmatrix}$

b. $T: \mathbb{R}^{3} \to \mathbb{R}^{3}$ dengan $T: \begin{pmatrix} a \\ b \\ c \end{pmatrix} \mapsto \begin{pmatrix} 2a \\ b + c \\ 0 \end{pmatrix}$

c. $T: P^{3} \to P^{2}$ dengan $T(a + bx + cx^{2} + dx^{3}) = (a + b + c) + (a - b + 2c)x + 2dx^{2}$

d. $T: M_{2\times2} \to M_{2\times2}$ dengan $T\left(\begin{bmatrix} a & b \\ c & d \end{bmatrix}\right) = \begin{bmatrix} 2a - b + c & a + d \\ 3b - c & a - c + 2d \end{bmatrix}$

Meninjau dari pembuktian yang telah dilakukan, buktikan kebenaran pernyataan berikut:

"Setiap transformasi linear $T: \mathbb{R}^{n} \to \mathbb{R}^{m}$ dapat disajikan sebagai perkalian dengan suatu matriks $A_{m\times n}$, yaitu $T(x) = Ax$ untuk suatu matriks $A$."

## Hint

Check both defining properties, additivity $T(u+v) = T(u)+T(v)$ and homogeneity $T(\alpha u) = \alpha T(u)$, for each map. For the final statement, expand $x$ in the standard basis and collect the images $T(e_j)$ as the columns of $A$.

## Solution

a. Let $u = (u_{1},u_{2})$, $v = (v_{1},v_{2})$ and $\alpha \in \mathbb{R}$. Then
$$T(u+v) = \begin{bmatrix} 2(u_{1}+v_{1}) - (u_{2}+v_{2}) \\ 8(u_{1}+v_{1}) \\ (u_{1}+v_{1}) - 4(u_{2}+v_{2}) \end{bmatrix} = \begin{bmatrix} 2u_{1}-u_{2} \\ 8u_{1} \\ u_{1}-4u_{2} \end{bmatrix} + \begin{bmatrix} 2v_{1}-v_{2} \\ 8v_{1} \\ v_{1}-4v_{2} \end{bmatrix} = T(u)+T(v),$$
and
$$T(\alpha u) = \begin{bmatrix} 2\alpha u_{1} - \alpha u_{2} \\ 8\alpha u_{1} \\ \alpha u_{1} - 4\alpha u_{2} \end{bmatrix} = \alpha \begin{bmatrix} 2u_{1}-u_{2} \\ 8u_{1} \\ u_{1}-4u_{2} \end{bmatrix} = \alpha T(u).$$
Hence $T$ is linear. Equivalently, $T(x) = Ax$ with $A = \begin{bmatrix} 2 & -1 \\ 8 & 0 \\ 1 & -4 \end{bmatrix}$.

b. With $u = (u_{1},u_{2},u_{3})$, $v = (v_{1},v_{2},v_{3})$ and $\alpha \in \mathbb{R}$,
$$T(u+v) = \begin{pmatrix} 2(u_{1}+v_{1}) \\ (u_{2}+v_{2}) + (u_{3}+v_{3}) \\ 0 \end{pmatrix} = \begin{pmatrix} 2u_{1} \\ u_{2}+u_{3} \\ 0 \end{pmatrix} + \begin{pmatrix} 2v_{1} \\ v_{2}+v_{3} \\ 0 \end{pmatrix} = T(u)+T(v),$$
and $T(\alpha u) = (2\alpha u_{1}, \alpha u_{2} + \alpha u_{3}, 0) = \alpha T(u)$. Hence $T$ is linear, with standard matrix $\begin{bmatrix} 2 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$.

c. For $p = a + bx + cx^{2} + dx^{3}$ and $q = a' + b'x + c'x^{2} + d'x^{3}$, the image
$$T(p) = (a+b+c) + (a-b+2c)x + 2dx^{2}$$
has coefficients that are linear forms in $(a,b,c,d)$. Hence
$$T(p+q) = \big((a+a')+(b+b')+(c+c')\big) + \big((a+a')-(b+b')+2(c+c')\big)x + 2(d+d')x^{2} = T(p)+T(q),$$
and $T(\alpha p) = (\alpha a + \alpha b + \alpha c) + (\alpha a - \alpha b + 2\alpha c)x + 2\alpha d x^{2} = \alpha T(p)$. Relative to the standard bases $\{1,x,x^{2},x^{3}\}$ and $\{1,x,x^{2}\}$ the matrix is $\begin{bmatrix} 1 & 1 & 1 & 0 \\ 1 & -1 & 2 & 0 \\ 0 & 0 & 0 & 2 \end{bmatrix}$.

d. Write $X = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and $Y = \begin{bmatrix} a' & b' \\ c' & d' \end{bmatrix}$. Every entry of $T(X)$ is a linear combination of $a,b,c,d$ with constant coefficients, so
$$T(X+Y) = \begin{bmatrix} 2(a+a') - (b+b') + (c+c') & (a+a') + (d+d') \\ 3(b+b') - (c+c') & (a+a') - (c+c') + 2(d+d') \end{bmatrix} = T(X)+T(Y),$$
and $T(\alpha X) = \begin{bmatrix} 2\alpha a - \alpha b + \alpha c & \alpha a + \alpha d \\ 3\alpha b - \alpha c & \alpha a - \alpha c + 2\alpha d \end{bmatrix} = \alpha T(X)$.

Final statement. Let $T: \mathbb{R}^{n} \to \mathbb{R}^{m}$ be linear and let $e_{1}, \dots, e_{n}$ be the standard basis of $\mathbb{R}^{n}$. Define the $m \times n$ matrix
$$A = \begin{bmatrix} T(e_{1}) & T(e_{2}) & \cdots & T(e_{n}) \end{bmatrix}.$$
Any $x = (x_{1}, \dots, x_{n})^{T}$ satisfies $x = x_{1}e_{1} + \cdots + x_{n}e_{n}$, so by additivity and homogeneity
$$T(x) = x_{1}T(e_{1}) + \cdots + x_{n}T(e_{n}) = \begin{bmatrix} T(e_{1}) & \cdots & T(e_{n}) \end{bmatrix} \begin{bmatrix} x_{1} \\ \vdots \\ x_{n} \end{bmatrix} = Ax.$$
Conversely, for any matrix $A$ the map $x \mapsto Ax$ is linear, so the linear maps $\mathbb{R}^{n} \to \mathbb{R}^{m}$ are exactly the maps of the form $T(x) = Ax$.