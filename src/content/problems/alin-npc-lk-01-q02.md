---
id: "alin-npc-lk-01-q02"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-01"
question_number: 2
question_label: "2"
points: 3
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-01-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan solusi SPL berikut ini dengan metode geometris dan gambarkan representasi geometrisnya!

a. $$\begin{aligned} 4x - y &= 6 \\ -x + 5y &= 8 \end{aligned}$$

b. $$\begin{aligned} 7x - 2y &= 12 \\ -\frac{2}{7}y + x &= \frac{12}{7} \end{aligned}$$

c. $$\begin{aligned} x + y &= 6.5 \\ 2x - 3y &= 0.5 \\ 3x - 3y &= 5 \end{aligned}$$

## Hint

Every equation is a line in the plane, which makes a solution a common point. Compare the slopes and intercepts, and remember that two lines can also coincide or be parallel and distinct.

## Solution

The geometric method draws each equation as a line and reads the intersection.

a. The lines are $y = 4x - 6$ and $y = \frac{1}{5}x + \frac{8}{5}$. Their slopes $4$ and $\frac{1}{5}$ differ, hence the lines meet in exactly one point. Substituting $y = 4x - 6$ into $-x + 5y = 8$ gives $19x = 38$, which means $x = 2$ and $y = 2$. The lines cross at $(2, 2)$, which is the unique solution.

b. Multiplying $-\frac{2}{7}y + x = \frac{12}{7}$ by $7$ gives $-2y + 7x = 12$, exactly the first equation. The two lines coincide, hence every point of $7x - 2y = 12$ is a solution, for example $\left(\frac{12}{7} + \frac{2}{7}t, t\right)$ for any real $t$. The solution set is the whole line.

c. The first two lines meet at $\left(4, \frac{5}{2}\right)$: from $y = 6.5 - x$ we get $2x - 3(6.5 - x) = 0.5$, hence $5x = 20$. That point is not on the third line, since $3(4) - 3(2.5) = 4.5 \neq 5$. Pairwise, the first and third lines meet at $\left(\frac{49}{12}, \frac{29}{12}\right)$ and the second and third at $\left(\frac{9}{2}, \frac{17}{6}\right)$, so the three lines form a triangle with no common point. The system has no solution.

Geometric representation: a is two lines crossing at one point, b is one line counted twice, and c is three lines whose pairwise intersections are three different points, with no common intersection.
