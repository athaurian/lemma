---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q11"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (Diagonalisasi dan TL)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl"
question_number: 11
question_label: "11"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (Diagonalisasi dan TL).pdf (p. 27-28)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan mana yang merupakan Transformasi Linear

a. $T\begin{pmatrix} a \\ b \\ c \end{pmatrix} = \begin{pmatrix} a - c + 1 \\ 2b + 3c \end{pmatrix}$

b. $f\begin{pmatrix} a \\ b \end{pmatrix} = \begin{pmatrix} ab \\ 2a - 3b \end{pmatrix}$

c. $g(a,b,c,d) = (a^2, a + b, -d, 2a)$

d. $T(a,b,c,d) = (2, a + b + c)$

e. $g(a,b,c,d,e) = (a, e)$

## Hint

Test each candidate against $T(\mathbf{0}) = \mathbf{0}$ first. A constant term, a product, or a power of a variable breaks linearity immediately.

## Solution

Only **e** is a linear transformation.

- **a.** Not linear, since $T(0,0,0) = (1,0) \neq (0,0)$ because of the constant $+1$.
- **b.** Not linear, since the first component $ab$ is a product of two variables. For example, $f(1,0) = (0,2)$ and $f(0,1) = (0,-3)$, so $f(1,0) + f(0,1) = (0,-1)$, while $f(1,1) = (1,-1)$.
- **c.** Not linear, since the first component $a^2$ is nonlinear. For example, $g(1,0,0,0) = (1,1,0,2)$ and $g(2,0,0,0) = (4,2,0,4) \neq 2g(1,0,0,0) = (2,2,0,4)$.
- **d.** Not linear, since $T(0,0,0,0) = (2,0) \neq (0,0)$ because of the constant $2$.

For **e**, the map $g(a,b,c,d,e) = (a,e)$ is linear. With $u = (a_1,b_1,c_1,d_1,e_1)$, $v = (a_2,b_2,c_2,d_2,e_2)$, and a scalar $k$,
$$g(u + v) = (a_1 + a_2, e_1 + e_2) = g(u) + g(v), \qquad g(ku) = (ka_1, ke_1) = kg(u).$$
Its standard matrix is
$$[g] = \begin{pmatrix} 1 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 1 \end{pmatrix},$$
a $2 \times 5$ matrix.