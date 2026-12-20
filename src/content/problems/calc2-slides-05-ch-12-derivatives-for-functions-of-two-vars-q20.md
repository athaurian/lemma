---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q20"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 20
question_label: "Example 1 (Section 12.8)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 66)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find the local maximum or minimum values of $f(x,y) = x^2 - 2x + y^2/4$.

## Hint

Locate the stationary points, then complete the square (or use the Second Partials Test) to classify them.

## Solution

$f_x = 2x - 2$ and $f_y = y/2$ are zero only when $x = 1$ and $y = 0$, so $(1,0)$ is the only critical point. Completing the square,

$$f(x,y) = x^2 - 2x + \frac{y^2}{4} = (x-1)^2 - 1 + \frac{y^2}{4} = (x-1)^2 + \frac{y^2}{4} - 1 \ge -1,$$

with equality exactly at $(1,0)$. Thus $f(1,0) = -1$ is a global minimum, and there is no local maximum.

The Second Partials Test agrees: $f_{xx} = 2$, $f_{yy} = 1/2$ and $f_{xy} = 0$, so $D = 1 > 0$ with $f_{xx} > 0$ at $(1,0)$.

$$\boxed{f(1,0) = -1 \text{ is a global minimum, no local maximum}}$$
