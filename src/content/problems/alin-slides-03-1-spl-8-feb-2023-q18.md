---
id: "alin-slides-03-1-spl-8-feb-2023-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 18
question_label: "Konsisten?"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 73)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the 03_1 SPL deck."
---

## Problem

Konsisten? Diberikan SPL
$$\begin{aligned} x_1 + x_2 + 5x_3 &= 0 \\ 2x_1 + 2x_2 + 10x_3 &= 10 \\ 2x_1 + x_2 + 2x_3 &= -4 \end{aligned}$$

Tentukan apakah SPL tersebut konsisten, dan tuliskan bentuk eselon baris matriks augmented-nya.

## Hint

Reduce the augmented matrix. A row $[0\ 0\ 0 \mid k]$ with $k \neq 0$ is a contradiction, so the system is inconsistent.

## Solution

The augmented matrix is
$$\left[\begin{array}{ccc|c} 1 & 1 & 5 & 0 \\ 2 & 2 & 10 & 10 \\ 2 & 1 & 2 & -4 \end{array}\right].$$

$R_2 \leftarrow R_2 - 2R_1$:
$$\left[\begin{array}{ccc|c} 1 & 1 & 5 & 0 \\ 0 & 0 & 0 & 10 \\ 2 & 1 & 2 & -4 \end{array}\right].$$

$R_3 \leftarrow R_3 - 2R_1$:
$$\left[\begin{array}{ccc|c} 1 & 1 & 5 & 0 \\ 0 & 0 & 0 & 10 \\ 0 & -1 & -8 & -4 \end{array}\right].$$

Swap $R_2$ and $R_3$, then multiply by suitable nonzero constants:
$$\left[\begin{array}{ccc|c} 1 & 1 & 5 & 0 \\ 0 & 1 & 8 & 4 \\ 0 & 0 & 0 & 1 \end{array}\right].$$

The last row says $0 = 1$, which is impossible. Therefore the SPL is not consistent (tidak konsisten) and has no solution.
