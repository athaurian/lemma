---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q21"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 21
question_label: "Example 3 (Section 12.8)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 68)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find the extrema, if any, of the function $F$ defined by $F(x,y) = 3x^3 + y^2 - 9x + 4y$.

## Hint

Solve $F_x = F_y = 0$ for the critical points, then apply the Second Partials Test.

## Solution

$F_x = 9x^2 - 9$ and $F_y = 2y + 4$, so the critical points are $(1,-2)$ and $(-1,-2)$, obtained by solving the simultaneous equations $F_x = F_y = 0$. Also

$$F_{xx} = 18x, \qquad F_{yy} = 2, \qquad F_{xy} = 0.$$

At $(1,-2)$:

$$D = F_{xx}(1,-2)F_{yy}(1,-2) - F_{xy}^2(1,-2) = 18(2) - 0 = 36 > 0.$$

Since moreover $F_{xx}(1,-2) = 18 > 0$, the value $F(1,-2) = 3 - 4 - 9 - 8 = -10$ is a local minimum.

At $(-1,-2)$: $F_{xx} = -18$, $F_{yy} = 2$ and $F_{xy} = 0$, which makes $D = -36 < 0$. Thus $(-1,-2)$ is a saddle point and $F(-1,-2)$ is not an extremum.

$$\boxed{F(1,-2) = -10 \text{ is a local minimum, } (-1,-2) \text{ is a saddle point}}$$
