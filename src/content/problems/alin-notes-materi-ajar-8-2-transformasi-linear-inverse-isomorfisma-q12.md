---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 12
question_label: "Contoh 16"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 26)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide draws the correspondence as two houses joined by a tilde. The figure is described in the solution instead of being embedded."
  - "The slide writes P^3 with a superscript, and the map is to the space of polynomials of degree at most 3, usually written P_3. The printed notation is kept."
---

## Problem

Contoh 16: Isomorfisma

$T: \mathbb{R}^4 \to P^3$ dengan

$$T\begin{bmatrix} a \\ b \\ c \\ d \end{bmatrix} = ax^3 + bx^2 + cx + d.$$

Tunjukkan bahwa $T$ isomorfisma.

## Hint

Check that $T$ is linear, that its kernel is $\{\mathbf{0}\}$, and that every polynomial of degree at most 3 is an image. The inverse map reads the four coefficients.

## Solution

Linearity: for vectors $(a,b,c,d)$ and $(a',b',c',d')$ and a scalar $k$,

$$T\begin{bmatrix} a + ka' \\ b + kb' \\ c + kc' \\ d + kd' \end{bmatrix} = (a + ka')x^3 + (b + kb')x^2 + (c + kc')x + (d + kd') = T\begin{bmatrix} a \\ b \\ c \\ d \end{bmatrix} + k\,T\begin{bmatrix} a' \\ b' \\ c' \\ d' \end{bmatrix}.$$

One-to-one: if $T(a,b,c,d) = 0$ as a polynomial, then $ax^3 + bx^2 + cx + d$ is identically zero, so all four coefficients are zero, that is $(a, b, c, d) = \mathbf{0}$. Hence $\operatorname{Kernel}(T) = \{\mathbf{0}\}$.

Onto: every polynomial of degree at most 3 has the form $ax^3 + bx^2 + cx + d$, which is the image of $(a,b,c,d)$.

The inverse is

$$T^{-1}\left(ax^3 + bx^2 + cx + d\right) = \begin{bmatrix} a \\ b \\ c \\ d \end{bmatrix},$$

collecting the four coefficients of the polynomial in descending degree order. Both spaces have dimension 4, consistent with the isomorphism $\mathbb{R}^4 \cong P^3$.
