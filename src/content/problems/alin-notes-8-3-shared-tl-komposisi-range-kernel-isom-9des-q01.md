---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
question_number: 1
question_label: "Contoh 8"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (p. 10)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide writes P^3 for the codomain of T1 although a + bx + (a + 2b)x^2 has degree at most 2. P^3 is read as the space of polynomials of degree at most 3."
  - "The printed T2 formula uses c_3, which the input c_0 + c_1x + c_2x^2 does not determine. The composition displayed on the slide matches T2(c_0 + c_1x + c_2x^2) = [[c_0, c_1], [0, c_0 + 2c_2]]."
---

## Problem

Contoh 8: komposisi dua transformasi linier

$$T_1 : R^2 \to P^3, \quad T_1 : \begin{pmatrix} a \\ b \end{pmatrix} \mapsto a + bx + (a + 2b)x^2$$

$$T_2 : P^3 \to M^{2\times2}, \quad T_2 : c_0 + c_1x + c_2x^2 \mapsto \begin{bmatrix} c_1 & c_2 \\ 0 & c_1 + 2c_3 \end{bmatrix}$$

Tentukan $T_2 \circ T_1$ dan hitung $(T_2 \circ T_1)\begin{pmatrix} 2 \\ 1 \end{pmatrix}$.

## Hint

Apply $T_1$ first: it sends $\begin{pmatrix} a \\ b \end{pmatrix}$ to the polynomial $c_0 + c_1x + c_2x^2$ with $c_0 = a$, $c_1 = b$ and $c_2 = a + 2b$. Then feed those coefficients into $T_2$.

## Solution

The image of $T_1$ is $c_0 + c_1x + c_2x^2$ with

$$c_0 = a, \qquad c_1 = b, \qquad c_2 = a + 2b.$$

As printed, $T_2$ also involves $c_3$, but the polynomial $c_0 + c_1x + c_2x^2$ has no $x^3$ term, so $c_3$ is not determined by the input. The answer printed on the slide corresponds to

$$T_2(c_0 + c_1x + c_2x^2) = \begin{bmatrix} c_0 & c_1 \\ 0 & c_0 + 2c_2 \end{bmatrix},$$

that is, to the printed entries $c_1$, $c_2$, $c_1 + 2c_3$ shifted by one index. With this formula,

$$(T_2 \circ T_1)\begin{pmatrix} a \\ b \end{pmatrix} = \begin{bmatrix} a & b \\ 0 & a + 2(a + 2b) \end{bmatrix}$$

and

$$(T_2 \circ T_1)\begin{pmatrix} 2 \\ 1 \end{pmatrix} = \begin{bmatrix} 2 & 1 \\ 0 & 2 + 2(2 + 2 \cdot 1) \end{bmatrix} = \begin{bmatrix} 2 & 1 \\ 0 & 10 \end{bmatrix},$$

which is the value printed on the slide.

Read literally with $c_3 = 0$, the printed $T_2$ gives $\begin{bmatrix} c_1 & c_2 \\ 0 & c_1 \end{bmatrix}$ and the composition would be $\begin{bmatrix} b & a + 2b \\ 0 & b \end{bmatrix}$, evaluated as $\begin{bmatrix} 1 & 4 \\ 0 & 1 \end{bmatrix}$ at $\begin{pmatrix} 2 \\ 1 \end{pmatrix}$. This contradicts the printed answer, so the typo is in the $T_2$ formula, not in the composition.

Note also that $T_1$ maps into polynomials of degree at most 2. The slide's $P^3$ is read as the space of polynomials of degree at most 3.
