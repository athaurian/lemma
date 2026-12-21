---
id: "alin-notes-materi-ajar-6-4-rhkd-lsspkt-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.4 RHKD LSSPKT"
paper_slug: "alin-notes-materi-ajar-6-4-rhkd-lsspkt"
question_number: 8
question_label: "Contoh 17"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-4-rhkd-lsspkt-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_4 RHKD LSSPKT.pdf (pp. 32-34)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints the solution a = -3, b = 5, c = 2 on p. 33. That triple does not satisfy the printed normal system, whose actual solution is a = 2/3, b = -11/6, c = 1."
---

## Problem

Berikan titik-titik $(0, 1)$, $(2, 0)$, $(3, 1)$, dan $(3, 2)$.

Persamaan umum parabola: $y = ax^2 + bx + c$. Substitusikan data pada persamaan untuk mendapatkan SPL, kemudian tentukan persamaan normalnya.

## Hint

Each point gives one equation in $a$, $b$, $c$. The system is inconsistent, so form the normal system $A^T A v = A^T y$ and solve it.

## Solution

Substituting the four points into $y = ax^2 + bx + c$ gives

$$1 = c, \qquad 0 = 4a + 2b + c, \qquad 1 = 9a + 3b + c, \qquad 2 = 9a + 3b + c.$$

The last two equations have the same left side and different right sides, so the system is inconsistent. In matrix form,

$$\begin{bmatrix} 0 & 0 & 1 \\ 4 & 2 & 1 \\ 9 & 3 & 1 \\ 9 & 3 & 1 \end{bmatrix} \begin{bmatrix} a \\ b \\ c \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \\ 1 \\ 2 \end{bmatrix}.$$

For the normal system $A^T A v = A^T y$:

$$A^T A = \begin{bmatrix} 178 & 62 & 22 \\ 62 & 22 & 8 \\ 22 & 8 & 4 \end{bmatrix}, \qquad A^T y = \begin{bmatrix} 27 \\ 9 \\ 4 \end{bmatrix}.$$

Solving

$$178a + 62b + 22c = 27, \qquad 62a + 22b + 8c = 9, \qquad 22a + 8b + 4c = 4$$

gives $a = \frac{2}{3}$, $b = -\frac{11}{6}$, $c = 1$:

$$\boxed{y = \frac{2}{3}x^2 - \frac{11}{6}x + 1}$$

The residuals are $0$, $0$, $\frac{1}{2}$, $-\frac{1}{2}$, so the sum of squared errors is $\frac{1}{2}$.

The slide prints $a = -3$, $b = 5$, $c = 2$. That triple does not satisfy the normal system above, since $A^T A \begin{bmatrix} -3 \\ 5 \\ 2 \end{bmatrix} = \begin{bmatrix} -180 \\ -60 \\ -18 \end{bmatrix} \neq \begin{bmatrix} 27 \\ 9 \\ 4 \end{bmatrix}$, so it is not the least squares solution. [Verification Note: SymPy solves the normal system as $a = 2/3$, $b = -11/6$, $c = 1$.]
