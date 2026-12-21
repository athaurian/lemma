---
id: "alin-slides-03-1-spl-8-feb-2023-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 9
question_label: "Latihan (slide 32)"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 32)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide exercise from the 03_1 SPL deck."
  - "Each equation of the printed system contains c twice, probably a typo for a fifth variable. It is transcribed verbatim and, as printed, it is inconsistent."
---

## Problem

Selesaikan dengan Eliminasi-Substitusi.
$$\begin{aligned} a + b + c + 2d + 3c &= 6 \\ 2a + b + 2c - d + 111c &= 212 \\ 31a - b - 2c + 3d + 324c &= 1011 \\ 67a + 9b + 122d + 453c &= 60 \\ 8a + 11b + 89d + 113c &= 278 \end{aligned}$$

## Hint

Collect like terms first, then reduce the augmented matrix. A row of the form $[0\ 0\ 0\ 0 \mid k]$ with $k \neq 0$ means the system has no solution.

## Solution

Collect the $c$ terms in each equation:
$$\begin{aligned} a + b + 4c + 2d &= 6 && (1) \\ 2a + b + 113c - d &= 212 && (2) \\ 31a - b + 322c + 3d &= 1011 && (3) \\ 67a + 9b + 453c + 122d &= 60 && (4) \\ 8a + 11b + 113c + 89d &= 278 && (5) \end{aligned}$$

Write the augmented matrix and reduce it:
$$\left[\begin{array}{cccc|c} 1 & 1 & 4 & 2 & 6 \\ 2 & 1 & 113 & -1 & 212 \\ 31 & -1 & 322 & 3 & 1011 \\ 67 & 9 & 453 & 122 & 60 \\ 8 & 11 & 113 & 89 & 278 \end{array}\right] \sim \left[\begin{array}{cccc|c} 1 & 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 1 \end{array}\right]$$

The last row reads $0 = 1$, a contradiction. Equivalently, the coefficient matrix has rank $4$ while the augmented matrix has rank $5$.

So as printed the SPL is inconsistent and has no solution. The repeated $c$ in every equation suggests a typo in the source, most likely a fifth variable written as $c$. With the equations exactly as printed, no quadruple $(a, b, c, d)$ satisfies all five equations.
