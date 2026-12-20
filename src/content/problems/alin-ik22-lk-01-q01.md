---
id: "alin-ik22-lk-01-q01"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-01"
question_number: 1
question_label: "1"
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK1_SPL-Pendahuluan Feb 2023-LS KMJ.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Operasi apa saja yang boleh dilakukan pada persamaan linear sedemikian hingga tidak mengubah solusi sistem persamaan linear?

a. …..

b. ……

c. …….

Berikan contoh penerapannya pada matriks 3x3.

## Hint

Only reversible operations preserve the solution set: swap two equations, scale one equation by a nonzero number, or add a multiple of one equation to another.

## Solution

The three elementary operations on the equations of a linear system are:

a. Interchange two equations.
b. Multiply one equation by a nonzero constant.
c. Add a constant multiple of one equation to another equation.

Each operation is reversible, which is why it cannot change the solution set. A swap is undone by the same swap, multiplication by $c \neq 0$ is undone by multiplication by $1/c$, and adding $k$ times equation $i$ to equation $j$ is undone by subtracting $k$ times equation $i$. Scaling by zero is not allowed, because it destroys information, and replacing an equation by a multiple of another is not allowed, because it discards an equation.

Example with a $3 \times 3$ system:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 2 & -1 & 1 & 2 \\ 1 & 2 & -1 & 2 \end{array}\right]$$

The solution is $x_1 = x_2 = x_3 = 1$. Apply the three operations in turn.

a. Swap $R_1$ and $R_3$:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 2 \\ 2 & -1 & 1 & 2 \\ 1 & 1 & 1 & 3 \end{array}\right]$$

b. Multiply $R_2$ by $\tfrac{1}{2}$:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 2 \\ 1 & -\tfrac{1}{2} & \tfrac{1}{2} & 1 \\ 1 & 1 & 1 & 3 \end{array}\right]$$

c. Replace $R_3$ by $R_3 - R_1$:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 2 \\ 1 & -\tfrac{1}{2} & \tfrac{1}{2} & 1 \\ 0 & -1 & 2 & 1 \end{array}\right]$$

Substituting $(1, 1, 1)$ into the final system gives $1 + 2 - 1 = 2$, $1 - \tfrac{1}{2} + \tfrac{1}{2} = 1$, and $-1 + 2 = 1$, so the same triple is still the solution.
