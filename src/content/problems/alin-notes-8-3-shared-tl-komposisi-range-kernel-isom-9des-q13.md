---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
question_number: 13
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (p. 40)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 3

Jawablah BENAR atau SALAH:

1. Setiap transformasi linier satu-satu merupakan isomorfisma.
2. $T : R \to R$ dengan $T(x) = 2x$ adalah transformasi linier.
3. Proyeksi pada sumbu-x pada sistem koordinat bidang adalah isomorfisma.
4. $T : R^2 \to R^3$ dengan $T(a, b) = (0, a, b)$ adalah isomorfisma.
5. $T : P^3 \to M_{2\times2}$ dengan $T(ax^3 + bx^2 + cx + d) = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ adalah isomorfisma.

## Hint

An isomorphism must be linear, one-to-one and onto. Check each property separately, and remember that for finite-dimensional spaces of the same dimension one-to-one already implies onto.

## Solution

1. **SALAH.** A one-to-one linear map need not be onto. For example $T : R \to R^2$ with $T(x) = (x, 0)$ is one-to-one, but its range is only the $x$-axis, not $R^2$.
2. **BENAR.** $T(x + y) = 2(x + y) = 2x + 2y = T(x) + T(y)$ and $T(cx) = 2cx = cT(x)$.
3. **SALAH.** The projection is not one-to-one, since $\begin{pmatrix} 1 \\ 1 \end{pmatrix}$ and $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$ both map to $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$. It is also not onto $R^2$, because its range is only the $x$-axis.
4. **SALAH.** $T$ is one-to-one, but it is not onto: every image has first coordinate $0$, so $(1, 0, 0)$ is not in the range.
5. **BENAR.** $T$ is linear and one-to-one, because a matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ is zero exactly when $a = b = c = d = 0$. Since $\dim(P^3) = 4 = \dim(M_{2\times2})$, a one-to-one linear map between spaces of the same dimension is onto, so $T$ is an isomorphism. Its inverse sends a matrix to its coefficient polynomial.

These agree with the printed Kunci Jawaban: 1. Salah, 2. Benar, 3. Salah, 4. Salah, 5. Benar.
