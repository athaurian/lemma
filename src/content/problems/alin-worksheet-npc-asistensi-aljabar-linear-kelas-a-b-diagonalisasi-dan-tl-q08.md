---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (Diagonalisasi dan TL)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl"
question_number: 8
question_label: "08"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (Diagonalisasi dan TL).pdf (p. 21-22)"
rubric_files: []
has_diagram: false
---

## Problem

Buktikan kalau ini BUKAN merupakan transformasi linear!

$$f: \mathbb{R}^2 \to \mathbb{R}^2, \qquad \begin{pmatrix} a \\ b \end{pmatrix} \mapsto \begin{pmatrix} a + 2 \\ b \end{pmatrix}$$

## Hint

A linear transformation must send the zero vector to the zero vector. Test $f(0,0)$.

## Solution

Every linear transformation $T$ satisfies $T(\mathbf{0}) = \mathbf{0}$. Here
$$f\begin{pmatrix} 0 \\ 0 \end{pmatrix} = \begin{pmatrix} 2 \\ 0 \end{pmatrix} \neq \begin{pmatrix} 0 \\ 0 \end{pmatrix},$$
so $f$ is not linear.

The additivity axiom fails as well. Take $u = (1,1)$ and $w = (2,3)$. Then
$$f(u) = (3,1), \qquad f(w) = (4,3), \qquad f(u) + f(w) = (7,4),$$
but $u + w = (3,4)$ and
$$f(u + w) = f(3,4) = (5,4) \neq (7,4) = f(u) + f(w).$$
The constant $2$ makes $f$ an affine map, a translation, and not a linear map.