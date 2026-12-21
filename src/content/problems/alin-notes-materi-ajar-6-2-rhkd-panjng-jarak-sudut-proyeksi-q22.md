---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 22
question_label: "Contoh 3.7"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 39)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide writes that p(x) = 2 is perpendicular to the span of {x, x^2} di R^2. Polynomials live in a polynomial space, so the statement is read as P^2, and the solution checks which inner product makes it true."
  - "Academic year and term are not printed on the slides."
---

## Problem

1. $W = \{(a, b, c, 0) \mid a, b, c \in R\}$ adalah subruang dari ruang Euclid $R^4$. Tunjukkan bahwa vektor $\mathbf{a} = (0, 0, 0, 2)$ ortogonal dengan $W$
2. $p(x) = 2$ adalah vektor yang tegak lurus dengan subruang yang dibangkitkan oleh $\{x, x^2\}$ di $R^2$. Periksa pernyataan ini
3. Apakah $(1, 1)$ tegak lurus dengan subruang $\{(0, 0)\}$?
4. Apakah vektor nol di ruang hasil kali dalam $V$ ortogonal dengan setiap subruang dari $V$?

## Hint

A vector is orthogonal to a subspace when its inner product with every vector of the subspace is zero. For item 2, test the statement with two inner products on polynomials, the coefficient dot product and the integral.

## Solution

1. Every $\mathbf{w} \in W$ has the form $(x, y, z, 0)$. Then
   $$\langle\mathbf{a}, \mathbf{w}\rangle = 0\cdot x + 0\cdot y + 0\cdot z + 2\cdot 0 = 0.$$
   Since this holds for every $\mathbf{w} \in W$, the vector $\mathbf{a}$ is orthogonal to $W$.

2. Read the space as $P^2$ (the slide writes $R^2$). With the coefficient inner product $\langle p,q\rangle = a_0b_0 + a_1b_1 + a_2b_2$, $p = 2$ has coefficients $(2,0,0)$, while $x$ has $(0,1,0)$ and $x^2$ has $(0,0,1)$. Both inner products are zero, so the statement is true for this inner product. It is false for the integral inner product on $[-1,1]$: $\langle 2, x\rangle = 0$ but $\langle 2, x^2\rangle = \int_{-1}^{1} 2x^2\,dx = \frac{4}{3} \neq 0$. The statement depends on which inner product is used.

3. Ya. Subruang $\{(0,0)\}$ hanya berisi vektor nol, dan $\langle(1,1),(0,0)\rangle = 0$.

4. Ya. $\langle\mathbf{0}, \mathbf{w}\rangle = 0$ untuk setiap vektor $\mathbf{w}$ di subruang mana pun, karena $\langle\mathbf{0}, \mathbf{w}\rangle = 0\cdot w_1 + 0\cdot w_2 + \cdots = 0$.
