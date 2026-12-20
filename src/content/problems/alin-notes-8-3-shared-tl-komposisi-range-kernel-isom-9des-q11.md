---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
question_number: 11
question_label: "Contoh 16"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (p. 38)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 16: $T: R^4 \to P^3$ dengan $T\begin{pmatrix} a \\ b \\ c \\ d \end{pmatrix} = ax^3 + bx^2 + cx + d$

Tunjukkan bahwa $T$ adalah isomorfisma.

## Hint

A linear map between spaces of the same finite dimension is an isomorphism exactly when its kernel is $\{0\}$. Equivalently, show that it is one-to-one and onto.

## Solution

$T$ is linear, because adding vectors adds the corresponding coefficients and scaling a vector scales the polynomial.

One-to-one: suppose $T(a, b, c, d) = ax^3 + bx^2 + cx + d$ is the zero polynomial. Two polynomials are equal exactly when their coefficients agree, so $a = b = c = d = 0$. Hence $\operatorname{Ker}(T) = \{0\}$.

Onto: every polynomial in $P^3$ has the form $ax^3 + bx^2 + cx + d$ for some coefficients, and it is $T(a, b, c, d)$.

So $T$ is a linear bijection, that is, an isomorphism. Its inverse is the coefficient map $T^{-1}(ax^3 + bx^2 + cx + d) = (a, b, c, d)$, which is also an isomorphism. This is consistent with $\dim(R^4) = 4 = \dim(P^3)$.
