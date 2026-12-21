---
id: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.1 Transformasi Linear di Ruang Euclid"
paper_slug: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re"
question_number: 2
question_label: "Contoh 2c"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 13)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 2c: Transformasi Linear

$$T_1: \mathbb{R}^3 \to \mathbb{R}^2, \qquad T_1: \begin{bmatrix} a \\ b \\ c \end{bmatrix} \mapsto \begin{bmatrix} a + 2c \\ 3b \end{bmatrix}.$$

$T_1$ adalah transformasi linear. Buktikan (sebagai latihan).

## Hint

Check additivity and homogeneity on general vectors $u = (a_1, b_1, c_1)$ and $v = (a_2, b_2, c_2)$ with a scalar $k$. Each output component is a linear combination of the input components.

## Solution

Let $u = (a_1, b_1, c_1)$, $v = (a_2, b_2, c_2)$, and let $k$ be a scalar.

Additivity:

$$T_1(u + v) = T_1(a_1 + a_2, b_1 + b_2, c_1 + c_2) = \begin{bmatrix} (a_1 + a_2) + 2(c_1 + c_2) \\ 3(b_1 + b_2) \end{bmatrix} = \begin{bmatrix} a_1 + 2c_1 \\ 3b_1 \end{bmatrix} + \begin{bmatrix} a_2 + 2c_2 \\ 3b_2 \end{bmatrix} = T_1(u) + T_1(v).$$

Homogeneity:

$$T_1(ku) = T_1(ka_1, kb_1, kc_1) = \begin{bmatrix} ka_1 + 2kc_1 \\ 3kb_1 \end{bmatrix} = k\begin{bmatrix} a_1 + 2c_1 \\ 3b_1 \end{bmatrix} = kT_1(u).$$

Both properties hold, so $T_1$ is a linear transformation. Equivalently, $T_1$ is multiplication by the $2 \times 3$ matrix $A = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 3 & 0 \end{bmatrix}$, since

$$A\begin{bmatrix} a \\ b \\ c \end{bmatrix} = \begin{bmatrix} a + 2c \\ 3b \end{bmatrix} = T_1\begin{bmatrix} a \\ b \\ c \end{bmatrix},$$

and every matrix multiplication is linear.
