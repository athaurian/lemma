---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q04"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 4
question_label: "Example 3 (Section 12.2)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

The surface $z = f(x,y) = \sqrt{9 - 2x^2 - y^2}$ and the plane $y = 1$ intersect in a curve as in Figure 1. Find parametric equations for the tangent line at $(\sqrt{2}, 1, 2)$.

## Hint

On the plane $y = 1$ the intersection curve is the graph of $z = f(x,1)$. The slope of its tangent line at the point is $f_x(\sqrt{2},1)$ in the $xz$-direction.

## Solution

Differentiate $f$ with respect to $x$, holding $y$ fixed:

$$f_x(x,y) = \frac{1}{2}(9 - 2x^2 - y^2)^{-1/2}(-4x) = -\frac{2x}{\sqrt{9 - 2x^2 - y^2}}.$$

At $(\sqrt{2},1)$ we have $\sqrt{9 - 4 - 1} = 2$, so

$$f_x(\sqrt{2},1) = -\frac{2\sqrt{2}}{2} = -\sqrt{2}.$$

This is the slope of the tangent line to the curve at $(\sqrt{2},1,2)$, that is, $-\sqrt{2}/1$ is the ratio of rise to run along the tangent line. The line therefore has direction vector $\langle 1, 0, -\sqrt{2}\rangle$, and since it passes through $(\sqrt{2},1,2)$,

$$x = \sqrt{2} + t, \qquad y = 1, \qquad z = 2 - \sqrt{2}t.$$

$$\boxed{x = \sqrt{2} + t, \qquad y = 1, \qquad z = 2 - \sqrt{2}t}$$
