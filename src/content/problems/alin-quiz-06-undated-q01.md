---
id: "alin-quiz-06-undated-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Kuis 6 Aljabar Linear Kelas D"
paper_slug: "alin-quiz-06-undated"
question_number: 1
question_label: "1"
points: 25
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Kuis 6 Kelas D.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The paper prints no academic year or term, so both are Unknown."
---

## Problem

1. [25 poin] Definisikan fungsi $T: \mathbb{R}^{3} \to \mathbb{R}^{2}$, dengan

$$T((a, b, c)) = (ac, a + 2c)$$

Apakah $T$ adalah transformasi linear? Jika tidak, jelaskan alasannya lalu modifikasilah $T$ agar dapat menjadi suatu transformasi linear.

## Hint

A map is linear only if it preserves sums and scalar multiples, $T(u+v) = T(u) + T(v)$ and $T(ku) = kT(u)$. Test the first component $ac$ with explicit vectors. A product of two coordinates is what breaks linearity, and replacing it with a linear expression repairs the map.

## Solution

$T$ is **not** a linear transformation. Its first component is the product $ac$, which mixes two input coordinates.

Take $u = (1,0,1)$ and $v = (1,0,1)$. Then $T(u) = (1 \cdot 1,\ 1 + 2 \cdot 1) = (1,3)$, and

$$T(u+v) = T((2,0,2)) = (2 \cdot 2,\ 2 + 2 \cdot 2) = (4,6),$$

while $T(u) + T(v) = (1,3) + (1,3) = (2,6)$. Since $T(u+v) \neq T(u) + T(v)$, additivity fails and $T$ is not linear. Homogeneity fails as well: $T(2u) = (4,6) \neq 2T(u) = (2,6)$.

To repair it, replace the nonlinear product by a linear expression in the coordinates. One clean choice is

$$\tilde{T}((a,b,c)) = (a + c,\ a + 2c).$$

It is linear because each component is a linear combination of the coordinates,

$$\tilde{T}((a,b,c)) = a(1,1) + b(0,0) + c(1,2),$$

equivalently it has standard matrix $\begin{bmatrix} 1 & 0 & 1 \\ 1 & 0 & 2 \end{bmatrix}$. Explicitly, for $u=(a_1,b_1,c_1)$, $v=(a_2,b_2,c_2)$ and a scalar $k$,

$$\tilde{T}(u+v) = \bigl((a_1+a_2)+(c_1+c_2),\ (a_1+a_2)+2(c_1+c_2)\bigr) = \tilde{T}(u)+\tilde{T}(v),$$

$$\tilde{T}(ku) = (ka_1+kc_1,\ ka_1+2kc_1) = k\tilde{T}(u).$$

Any modification whose two components are linear in $a,b,c$ works. For example, $\tilde{T}((a,b,c)) = (a,\ a+2c)$ is the simplest.
