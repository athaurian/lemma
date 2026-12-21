---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 5
question_label: "Contoh himpunan perentang (5)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2b-himpunan-perentang-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 7)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh himpunan perentang (5)

**1.** $S = \{x, 1 + 2x^2\}$

$\operatorname{Span}(S) =$

**2.** $P = \{2 + x, \sin x, \cos x\}$

$\operatorname{Span}(P) =$

**3.** $T = \{2, x, x^2, x^3\}$

$\operatorname{Span}(T) = \dots$

## Hint

A span is the set of all linear combinations. For polynomials, collect the result by powers of $x$ and read off which coefficients are free.

## Solution

**1.** A combination is $a(1+2x^2) + bx = a + bx + 2ax^2$, so

$$\operatorname{Span}(S) = \{a + bx + 2ax^2 \mid a, b \in \mathbb{R}\},$$

the polynomials of degree at most 2 whose $x^2$ coefficient is twice their constant term. This is the answer handwritten on the slide.

**2.** A combination is $a(2+x) + b\sin x + c\cos x$, so

$$\operatorname{Span}(P) = \{a(2+x) + b\sin x + c\cos x \mid a, b, c \in \mathbb{R}\},$$

a 3-dimensional subspace of the space of continuous functions. The three functions are linearly independent: if $a(2+x) + b\sin x + c\cos x = 0$ for all $x$, then $x = 0$ gives $2a + c = 0$ and $x = \pi$ gives $a(2+\pi) - c = 0$, which force $a = c = 0$, and then $b\sin x = 0$ forces $b = 0$.

**3.** Since $T$ contains the constant $2$ and a power of $x$ for each degree $0, 1, 2, 3$,

$$\operatorname{Span}(T) = \{a + bx + cx^2 + dx^3 \mid a, b, c, d \in \mathbb{R}\} = P^3,$$

the space of all polynomials of degree at most 3.
