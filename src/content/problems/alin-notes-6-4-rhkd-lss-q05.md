---
id: "alin-notes-6-4-rhkd-lss-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.4 Ruang Hasil Kali Dalam (Kuadrat Terkecil)"
paper_slug: "alin-notes-6-4-rhkd-lss"
question_number: 5
question_label: "Contoh 17"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-6-4-rhkd-lss-q05.py"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/6.4 RHKD LSS.pdf (p. 22)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slides print a = -3, b = 5, c = 2 for the parabola, but that vector does not satisfy the normal equations. SymPy gives a = 2/3, b = -11/6, c = 1."
---

## Problem

Berikan titik-titik $(0, 1)$, $(2, 0)$, $(3, 1)$, dan $(3, 2)$.

Persamaan umum parabola: $y = ax^2 + bx + c$

Substitusikan data pada persamaan untuk mendapatkan spl, kemudian tentukan persamaan normalnya.

## Hint

Write the four data equations as $A\begin{bmatrix} a \\ b \\ c \end{bmatrix} = y$, then form $A^T A$ and $A^T y$.

## Solution

Substituting the four points into $y = ax^2 + bx + c$ gives

$$1 = a(0)^2 + b(0) + c, \quad 0 = a(2)^2 + b(2) + c, \quad 1 = a(3)^2 + b(3) + c, \quad 2 = a(3)^2 + b(3) + c,$$

that is,

$$A = \begin{bmatrix} 0 & 0 & 1 \\ 4 & 2 & 1 \\ 9 & 3 & 1 \\ 9 & 3 & 1 \end{bmatrix}, \qquad y = \begin{bmatrix} 1 \\ 0 \\ 1 \\ 2 \end{bmatrix}.$$

The normal system is $A^T A \begin{bmatrix} a \\ b \\ c \end{bmatrix} = A^T y$ with

$$A^T A = \begin{bmatrix} 178 & 62 & 22 \\ 62 & 22 & 8 \\ 22 & 8 & 4 \end{bmatrix}, \qquad A^T y = \begin{bmatrix} 27 \\ 9 \\ 4 \end{bmatrix}.$$

So the normal system is

$$\begin{bmatrix} 178 & 62 & 22 \\ 62 & 22 & 8 \\ 22 & 8 & 4 \end{bmatrix} \begin{bmatrix} a \\ b \\ c \end{bmatrix} = \begin{bmatrix} 27 \\ 9 \\ 4 \end{bmatrix}.$$

Solving it gives

$$a = \frac{2}{3}, \qquad b = -\frac{11}{6}, \qquad c = 1,$$

so the least squares parabola is

$$\boxed{y = \frac{2}{3}x^2 - \frac{11}{6}x + 1}.$$

Check: the points at $x = 0$ and $x = 2$ are fitted exactly, and the two points at $x = 3$ have residuals $\frac{1}{2}$ and $-\frac{1}{2}$.

The slides print $a = -3$, $b = 5$, $c = 2$, giving $y = -3x^2 + 5x + 2$. That vector does not satisfy the normal system: its residuals are $1$, $0$, $-11$, $-12$ and its sum of squared errors is $266$ instead of $\frac{1}{2}$.