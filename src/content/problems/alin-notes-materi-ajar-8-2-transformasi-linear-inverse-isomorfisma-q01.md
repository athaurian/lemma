---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 1
question_label: "Contoh 8"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide works the example without printing a task sentence. The task is taken from the slide title and from the computation displayed on it."
  - "The printed definition of T2 and the composite computed on the slide do not agree, see the Verification Note in the solution."
  - "The slide writes P^3 for the polynomial space even though T1 produces only degree-2 polynomials."
---

## Problem

Contoh 8: komposisi dua transformasi linear

Diberikan transformasi-transformasi

$$T_1: \mathbb{R}^2 \to P^3, \qquad T_1: \begin{bmatrix} a \\ b \end{bmatrix} \mapsto a + bx + (a + 2b)x^2$$

dan

$$T_2: P^3 \to M^{2 \times 2}, \qquad T_2: c_0 + c_1x + c_2x^2 \mapsto \begin{bmatrix} c_1 & c_2 \\ 0 & c_1 + 2c_3 \end{bmatrix}.$$

Tentukan rumus $T_2 \circ T_1$ dan hitung $\left(T_2 \circ T_1\right)\begin{bmatrix} 2 \\ 1 \end{bmatrix}$.

## Hint

Apply $T_1$ first to get a polynomial, read its coefficients as $c_0, c_1, c_2$, and note that $c_3 = 0$ because the polynomial has degree at most 2. Then apply $T_2$ to those coefficients.

## Solution

For an input $\begin{bmatrix} a \\ b \end{bmatrix}$,

$$p(x) = T_1\begin{bmatrix} a \\ b \end{bmatrix} = a + bx + (a + 2b)x^2,$$

so $c_0 = a$ and $c_1 = b$, while $c_2 = a + 2b$. The coefficient $c_3$ is zero because $p$ has no $x^3$ term. With the definition of $T_2$ printed on the slide,

$$T_2\left(p(x)\right) = \begin{bmatrix} c_1 & c_2 \\ 0 & c_1 + 2c_3 \end{bmatrix} = \begin{bmatrix} b & a + 2b \\ 0 & b \end{bmatrix},$$

hence

$$\left(T_2 \circ T_1\right)\begin{bmatrix} 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 & 4 \\ 0 & 1 \end{bmatrix}.$$

[Verification Note: the slide computes $T_2 \circ T_1: \begin{bmatrix} a \\ b \end{bmatrix} \mapsto \begin{bmatrix} a & b \\ 0 & a + 2(a+2b) \end{bmatrix}$ and $\left(T_2 \circ T_1\right)\begin{bmatrix} 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 2 & 1 \\ 0 & 10 \end{bmatrix}$. Those values correspond to $T_2: \begin{bmatrix} c_0 & c_1 \\ 0 & c_0 + 2c_2 \end{bmatrix}$, not to the printed $\begin{bmatrix} c_1 & c_2 \\ 0 & c_1 + 2c_3 \end{bmatrix}$. With the printed definition the composite is $\begin{bmatrix} b & a + 2b \\ 0 & b \end{bmatrix}$, as computed above.]
