---
id: "alin-notes-materi-ajar-5-2a-deplin-q01"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2a Dependensi Linear"
paper_slug: "alin-notes-materi-ajar-5-2a-deplin"
question_number: 1
question_label: "Bebas atau bergantung linear"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2a-deplin-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2a DepLin.pdf (p. 6)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Item 8 is a handwritten addition on slide 6."
---

## Problem

Bebas atau bergantung linear

1. $(2, 3, -1)$ dan $(-4, -6, 2)$
2. $2x + 3$ dan $40x + 60$
3. $x$ dan $x^2$
4. $2x + 3$ dan $2x^2 + 3x$
5. $\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ dan $\begin{pmatrix} 4 & 2 \\ 2 & 1 \end{pmatrix}$
6. $2 + x^2$ dan $\sin x$
7. $\sin 2x$ dan $4 \sin x \cos x$
8. $27$ dan $\sin^2 x + \cos^2 x$

## Hint

For a pair, check whether one element is a scalar multiple of the other, which is the same as asking whether $k_1v_1 + k_2v_2 = 0$ has a solution with some coefficient nonzero.

## Solution

A pair $\{v_1, v_2\}$ is linearly dependent exactly when one vector is a scalar multiple of the other.

1. $(-4, -6, 2) = -2\,(2, 3, -1)$, so the pair is **bergantung linear** (dependent).
2. $40x + 60 = 20\,(2x + 3)$, so the pair is **bergantung linear**.
3. $x$ and $x^2$ have different degrees, so neither is a scalar multiple of the other. If $x^2 = kx$ as polynomials, comparing the $x^2$ coefficients gives $1 = 0$. The pair is **bebas linear** (independent).
4. If $2x^2 + 3x = k(2x + 3)$, comparing the $x^2$ coefficients gives $2 = 0$, impossible. The pair is **bebas linear**.
5. If $\begin{pmatrix} 4 & 2 \\ 2 & 1 \end{pmatrix} = k\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, the $(1,1)$ entry gives $k = 4$ but the $(1,2)$ entry then needs $2 = 4 \cdot 2 = 8$, impossible. The pair is **bebas linear**.
6. Suppose $a(2 + x^2) + b\sin x = 0$ for every $x$. At $x = 0$ this gives $2a = 0$, so $a = 0$. At $x = \pi/2$ it gives $b = 0$. Both coefficients vanish, so the pair is **bebas linear**.
7. Using $\sin 2x = 2\sin x\cos x$, we get $4\sin x\cos x = 2\sin 2x$. The pair is **bergantung linear**.
8. Using $\sin^2 x + \cos^2 x = 1$, we get $27 = 27\cdot(\sin^2 x + \cos^2 x)$. The pair is **bergantung linear**.
