---
id: "alin-npc-lk-01-q04"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-01"
question_number: 4
question_label: "4"
points: 6
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-01-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 2)"
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

$$\begin{cases} 4p + 5q - r + s = 13 \\ -4p - 2q + 3s = -7 \\ q + 3r - s = 3 \end{cases}$$

a. Apakah SPL di atas dapat diselesaikan dengan metode eliminasi-substitusi atau geometris? Apakah metode tersebut paling efektif untuk penyelesaian SPL di atas? Jelaskan jawaban Anda!
b. Apakah SPL di atas memiliki tepat satu solusi? Jelaskan alasan jawaban Anda secara singkat!

## Hint

Compare the number of unknowns with the number of independent equations. A system with a free variable cannot have exactly one solution.

## Solution

a. Eliminasi-substitusi can be applied: solve one equation for one unknown, substitute it into the others, and repeat. It is correct but gets messy with four unknowns.

Metode geometris is not practical here. Each equation describes a hyperplane in $\mathbb{R}^4$, one dimension lower than the space itself, and a hyperplane in four dimensions cannot be drawn.

The most effective method is Gauss-Jordan elimination on the augmented matrix, because it handles any number of unknowns, detects inconsistency, and exposes the free variables in a systematic way.

b. No, the system does not have exactly one solution. It has more unknowns (four) than equations (three), so the coefficient matrix has rank at most $3 < 4$. If the system is consistent, at least one unknown is free and there are infinitely many solutions.

Gauss-Jordan elimination confirms both facts:

$$\left[\begin{array}{cccc|c} 4 & 5 & -1 & 1 & 13 \\ -4 & -2 & 0 & 3 & -7 \\ 0 & 1 & 3 & -1 & 3 \end{array}\right]$$

With $R_2 \leftarrow R_2 + R_1$, then swapping $R_2$ and $R_3$:

$$\left[\begin{array}{cccc|c} 4 & 5 & -1 & 1 & 13 \\ 0 & 1 & 3 & -1 & 3 \\ 0 & 3 & -1 & 4 & 6 \end{array}\right]$$

Next $R_1 \leftarrow R_1 - 5R_2$, $R_3 \leftarrow R_3 - 3R_2$, $R_3 \leftarrow -\frac{1}{10}R_3$, $R_2 \leftarrow R_2 - 3R_3$, $R_1 \leftarrow R_1 + 16R_3$ and $R_1 \leftarrow \frac{1}{4}R_1$ give

$$\left[\begin{array}{cccc|c} 1 & 0 & 0 & -\frac{13}{10} & \frac{7}{10} \\ 0 & 1 & 0 & \frac{11}{10} & \frac{21}{10} \\ 0 & 0 & 1 & -\frac{7}{10} & \frac{3}{10} \end{array}\right]$$

Hence $s$ is free and

$$p = \frac{13}{10}s + \frac{7}{10}, \qquad q = \frac{21}{10} - \frac{11}{10}s, \qquad r = \frac{7}{10}s + \frac{3}{10}.$$

The system is consistent with a free variable, so it has infinitely many solutions and not exactly one.
