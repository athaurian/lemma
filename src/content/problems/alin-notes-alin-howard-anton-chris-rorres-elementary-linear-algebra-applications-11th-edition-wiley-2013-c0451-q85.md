---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q85.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

19. Consider the basis $S = \{v_1, v_2\}$ for $\mathbb{R}^2$, where $v_1 = (1, 1)$ and $v_2 = (1, 0)$, and let $T : \mathbb{R}^2 \to \mathbb{R}^2$ be the linear operator for which
$$T(v_1) = (1, -2) \quad \text{and} \quad T(v_2) = (-4, 1)$$
Find a formula for $T(x_1, x_2)$, and use that formula to find $T(5, -3)$.

## Hint

Write $(x_1, x_2) = \alpha v_1 + \beta v_2$, then use linearity: $T(x_1, x_2) = \alpha T(v_1) + \beta T(v_2)$.

## Solution

Solving $(x_1, x_2) = \alpha(1,1) + \beta(1,0) = (\alpha + \beta, \alpha)$ gives $\alpha = x_2$ and $\beta = x_1 - x_2$. Therefore
$$T(x_1, x_2) = x_2(1, -2) + (x_1 - x_2)(-4, 1) = (-4x_1 + 5x_2, x_1 - 3x_2).$$
As a check, $T(1,1) = (1, -2)$ and $T(1,0) = (-4, 1)$. Finally,
$$T(5, -3) = (-20 - 15, 5 + 9) = (-35, 14).$$
