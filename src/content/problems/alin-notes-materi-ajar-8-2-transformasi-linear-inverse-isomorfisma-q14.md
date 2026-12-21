---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 14
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 28)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints an answer key. It is reproduced in the solution, and each verdict is justified independently."
---

## Problem

Latihan 3

Jawablah BENAR atau SALAH.

1. Setiap transformasi linear satu-satu merupakan isomorfisma.
2. $T: \mathbb{R} \to \mathbb{R}$ dengan $T(x) = 2x$ adalah transformasi linier.
3. Proyeksi pada sumbu-$x$ pada sistem koordinat bidang adalah isomorfisma.
4. $T: \mathbb{R}^2 \to \mathbb{R}^3$ dengan $T(a, b) = (0, a, b)$ adalah isomorfisma.
5. $T: P^3 \to M_{2 \times 2}$ dengan $T(ax^3 + bx^2 + cx + d) = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ adalah isomorfisma.

## Hint

An isomorphism is a linear map that is both one-to-one and onto. Compare the dimensions of the domain and codomain, and look at the kernel for the one-to-one part.

## Solution

The printed answer key is: 1. Salah, 2. Benar, 3. Salah, 4. Salah, 5. Benar.

1. **Salah.** An isomorphism must also be onto (surjektif). For example, $T: \mathbb{R} \to \mathbb{R}^2$ with $T(x) = (x, 0)$ is one-to-one but not onto.

2. **Benar.** $T(x+y) = 2(x+y) = 2x + 2y = T(x) + T(y)$ and $T(cx) = 2cx = c\,T(x)$, so $T$ is linear.

3. **Salah.** Proyeksi pada sumbu-$x$ has kernel the $y$-axis, so it is not one-to-one. For example $(0,1)$ and $(0,2)$ both map to $(0,0)$.

4. **Salah.** $T$ is one-to-one, since $(0,a,b) = (0,0,0)$ forces $a = b = 0$, but it is not onto: the image is the $yz$-plane, not all of $\mathbb{R}^3$.

5. **Benar.** The map is linear, its kernel is $\{\mathbf{0}\}$ because the zero matrix forces every coefficient to vanish, and every matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ is the image of $ax^3 + bx^2 + cx + d$. Both spaces have dimension 4, so it is an isomorphism.
