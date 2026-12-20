---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
question_number: 8
question_label: "Contoh 13"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (p. 27)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 13: kernel, range, nullitas, dan rank

3. Transformasi $T_3: R^2 \to R^2$ proyeksi pada sumbu-x

Tentukan kernel, range, nullitas, dan rank $T_3$.

## Hint

Use $T_3\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} x \\ 0 \end{pmatrix}$ and the standard matrix $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$.

## Solution

The standard matrix is $[T_3] = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $T_3\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} x \\ 0 \end{pmatrix}$.

- $\operatorname{Ker}(T_3) = \left\{\begin{pmatrix} 0 \\ y \end{pmatrix} : y \in R\right\}$, the $y$-axis $L_1$, so $\operatorname{nullity}(T_3) = 1$.
- $\operatorname{Range}(T_3) = \left\{\begin{pmatrix} x \\ 0 \end{pmatrix} : x \in R\right\}$, the $x$-axis $L_2$, so $\operatorname{rank}(T_3) = 1$.

These are the printed answers: $Kernel(T_3) = L_1$, $nulitas(T_3) = 1$, $Range(T_3) = L_2$, $rank(T_3) = 1$. The rank-nullity theorem gives $1 + 1 = 2 = \dim(R^2)$.
