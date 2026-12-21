---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 20
question_label: "Contoh 3.7"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The bullet \"p(x) = 2 ... subruang yang dibangkitkan oleh {x, x^2} di R^2\" names the wrong space and does not state the inner product. The claim is discussed in the solution."
  - "Lecture slide worked example from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 3.7: vektor orthogonal subruang

- $W = \{(a, b, c, 0) \mid a, b, c \in R\}$ adalah subruang dari ruang Euclid $R^4$. Vektor $\mathbf{a} = (0, 0, 0, 2)$ orthogonal dengan $W$ karena $\mathbf{a}$ orthogonal dengan setiap vektor di $W$.
- $p(x) = 2$ adalah vektor yang tegak lurus dengan subruang yang dibangkitkan oleh $\{x, x^2\}$ di $R^2$.

Apakah $(1, 1)$ tegak lurus dengan subruang $\{(0, 0)\}$?

Apakah vektor nol di ruang hasil kali dalam $V$ orthogonal dengan setiap subruang dari $V$?

## Hint

A vector is orthogonal to a subspace when it is orthogonal to every vector in it, and it suffices to check a spanning set. The zero vector has inner product zero with everything.

## Solution

- For $\mathbf{w} = (a,b,c,0) \in W$: $\langle \mathbf{a}, \mathbf{w} \rangle = 0\cdot a + 0\cdot b + 0\cdot c + 2\cdot 0 = 0$, so $\mathbf{a}$ is orthogonal to every vector of $W$.
- With the coefficient inner product, $\langle 2, x \rangle = 0$ and $\langle 2, x^2 \rangle = 0$, so $p(x) = 2$ is orthogonal to $\operatorname{span}\{x, x^2\}$. Two caveats: $\{x, x^2\}$ lives in a polynomial space (degree at most 2), not in $\mathbb{R}^2$, and the slide does not state the inner product. With the integral inner product on $[-1,1]$, $\langle 2, x^2 \rangle = \int_{-1}^{1} 2x^2\,dx = \frac{4}{3} \neq 0$, so the claim fails there.
- Yes. The only vector of $\{(0,0)\}$ is $\mathbf{0}$, and $\langle (1,1), \mathbf{0} \rangle = 0$.
- Yes. For any subspace $W$ and any $\mathbf{w} \in W$, $\langle \mathbf{0}, \mathbf{w} \rangle = 0$, so the zero vector is orthogonal to every subspace.
