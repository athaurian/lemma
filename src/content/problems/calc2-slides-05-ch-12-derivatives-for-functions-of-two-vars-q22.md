---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q22"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 22
question_label: "Example 4 (Section 12.8)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q22.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 69)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find the minimum distance between the origin and the surface $z^2 = x^2y + 4$.

## Hint

Minimize the squared distance $d^2 = x^2 + y^2 + z^2$ subject to the surface equation, and classify the critical points with the Second Partials Test.

## Solution

Let $P(x,y,z)$ be a point on the surface. The square of the distance between the origin and $P$ is $d^2 = x^2 + y^2 + z^2$. Substituting $z^2 = x^2y + 4$ turns this into a function of two variables:

$$d^2 = f(x,y) = x^2 + y^2 + x^2y + 4.$$

To find the critical points, set $f_x = 0$ and $f_y = 0$:

$$2x + 2xy = 0 \qquad \text{and} \qquad 2y + x^2 = 0.$$

The first equation factors as $2x(1+y) = 0$, so $x = 0$ or $y = -1$. If $x = 0$, the second equation gives $y = 0$. If $y = -1$, it gives $x^2 = 2$, so $x = \pm\sqrt{2}$. The critical points are $(0,0)$, $(\sqrt{2},-1)$ and $(-\sqrt{2},-1)$. There are no boundary points.

To test them, $f_{xx} = 2 + 2y$, $f_{yy} = 2$ and $f_{xy} = 2x$, so

$$D(x,y) = f_{xx}f_{yy} - f_{xy}^2 = 4 + 4y - 4x^2.$$

Since $D(\pm\sqrt{2},-1) = 4 - 4 - 8 = -8 < 0$, neither $(\sqrt{2},-1)$ nor $(-\sqrt{2},-1)$ yields an extremum. However $D(0,0) = 4 > 0$ and $f_{xx}(0,0) = 2 > 0$, so $(0,0)$ yields the minimum, with $d^2 = f(0,0) = 4$.

No smaller value occurs elsewhere: if $y \ge -1$, then $d^2 = x^2(1+y) + y^2 + 4 \ge 4$, and if $y = -v < -1$, the constraint $x^2y + 4 \ge 0$ gives $x^2 \le 4/v$, so $d^2 = x^2(1-v) + v^2 + 4 \ge \frac{4}{v}(1-v) + v^2 + 4 = v^2 + \frac{4}{v} > 4$ for $v > 1$.

The minimum distance between the origin and the given surface is therefore $\boxed{2}$, attained at $(0,0,\pm 2)$.
