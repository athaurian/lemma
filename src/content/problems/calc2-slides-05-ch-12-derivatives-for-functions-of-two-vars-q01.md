---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 1
question_label: "Example 4 (Section 12.1)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 8)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Draw contour maps for the surfaces corresponding to $z = \frac{1}{3}\sqrt{36 - 9x^2 - 4y^2}$ and $z = y^2 - x^2$ (see Examples 2 and 3, and Figures 4 and 5).

## Hint

A contour map is a family of level curves $z = k$. Solve $f(x,y) = k$ for each value of $k$ and identify the curve it produces.

## Solution

For $z = \frac{1}{3}\sqrt{36 - 9x^2 - 4y^2}$, squaring gives $9z^2 = 36 - 9x^2 - 4y^2$, so the level curve at height $z = k$ is

$$9x^2 + 4y^2 = 9(4 - k^2), \qquad 0 \le k \le 2,$$

that is,

$$\frac{x^2}{4\left(1 - k^2/4\right)} + \frac{y^2}{9\left(1 - k^2/4\right)} = 1.$$

These are ellipses with semi-axes $2\sqrt{1 - k^2/4}$ and $3\sqrt{1 - k^2/4}$, centred at the origin and shrinking from the ellipse $x^2/4 + y^2/9 = 1$ at $k = 0$ to the point $(0,0)$ as $k \to 2$. The surface is defined only inside that largest ellipse, $9x^2 + 4y^2 \le 36$.

For $z = y^2 - x^2$, the level curve at height $z = k$ is

$$y^2 - x^2 = k.$$

For $k > 0$ these are hyperbolas opening along the $y$-axis, for $k < 0$ hyperbolas opening along the $x$-axis, and for $k = 0$ the pair of intersecting lines $y = \pm x$. The contour map is the family of hyperbolas with the two lines as the transition.

![Two contour maps: nested ellipses for z = sqrt(36 - 9x^2 - 4y^2)/3 and a family of hyperbolas for z = y^2 - x^2](/diagrams/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q01-fig1.svg)
