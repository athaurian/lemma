---
id: "alin-ik22-lk-01-q02"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-01"
question_number: 2
question_label: "2"
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-01-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK1_SPL-Pendahuluan Feb 2023-LS KMJ.pdf (p. 2)"
rubric_files: []
has_diagram: true
audit_notes:
  - "The three blank coordinate axes printed in the source are drawing space for the geometric representation. They are reproduced as one three-panel monochrome TikZ figure with the same axis convention (x1 vertical, x2 horizontal)."
---

## Problem

Berikan representasi geometris setiap sistem persamaan linear berikut.

a. $$\begin{aligned} 2x_1 + x_2 &= 1 \\ 4x_1 + 2x_2 &= 3 \end{aligned}$$

b. $$\begin{aligned} x_1 + x_2 &= 4 \\ 3x_1 + 3x_2 &= 12 \end{aligned}$$

c. $$\begin{aligned} x_1 + x_2 &= 2 \\ -x_1 + 2x_2 &= 2 \end{aligned}$$

![Three blank coordinate planes labelled a, b and c, with the x1 axis vertical and the x2 axis horizontal](/diagrams/alin-ik22-lk-01-q02-fig1.svg)

## Hint

Each equation is a line in the $x_1x_2$-plane. Two lines either cross at one point, are parallel, or coincide.

## Solution

The worksheet draws $x_1$ on the vertical axis and $x_2$ on the horizontal axis. Solve each equation for $x_1$ in terms of $x_2$.

a. The equations give

$$x_1 = \tfrac{1}{2} - \tfrac{1}{2}x_2, \qquad x_1 = \tfrac{3}{4} - \tfrac{1}{2}x_2.$$

Both lines have slope $-\tfrac{1}{2}$ but different intercepts, so they are parallel and distinct. The system has no solution.

b. Dividing $3x_1 + 3x_2 = 12$ by $3$ gives $x_1 = 4 - x_2$, which is exactly the first equation. The two equations describe one and the same line, so the system has infinitely many solutions, one for every point of that line.

c. The equations give

$$x_1 = 2 - x_2, \qquad x_1 = 2x_2 - 2.$$

Equating them, $2 - x_2 = 2x_2 - 2$ gives $x_2 = \tfrac{4}{3}$ and then $x_1 = \tfrac{2}{3}$. The lines cross at the single point $\left(\tfrac{2}{3}, \tfrac{4}{3}\right)$, so the system has a unique solution.

Geometrically: a is a pair of parallel lines, b is a single line counted twice, and c is a pair of lines meeting at one point.
