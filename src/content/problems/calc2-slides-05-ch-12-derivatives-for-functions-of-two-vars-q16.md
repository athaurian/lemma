---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q16"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 16
question_label: "Example 6 (Section 12.6)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 55)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find $dy/dx$ if $x^3 + x^2y - 10y^4 = 0$ using

(a) the Chain Rule, and

(b) implicit differentiation.

## Hint

With $F(x,y) = x^3 + x^2y - 10y^4$ the chain rule gives $\dfrac{dy}{dx} = -\dfrac{F_x}{F_y}$.

## Solution

(a) Let $F(x,y) = x^3 + x^2y - 10y^4$. Then $F_x = 3x^2 + 2xy$ and $F_y = x^2 - 40y^3$, so

$$\frac{dy}{dx} = -\frac{F_x}{F_y} = -\frac{3x^2 + 2xy}{x^2 - 40y^3}.$$

(b) Differentiate both sides of $x^3 + x^2y - 10y^4 = 0$ with respect to $x$, treating $y$ as a function of $x$:

$$3x^2 + x^2\frac{dy}{dx} + 2xy - 40y^3\frac{dy}{dx} = 0.$$

Solving for $dy/dx$:

$$(x^2 - 40y^3)\frac{dy}{dx} = -(3x^2 + 2xy),$$

so

$$\frac{dy}{dx} = -\frac{3x^2 + 2xy}{x^2 - 40y^3},$$

the same result as in (a).

$$\boxed{\frac{dy}{dx} = -\frac{3x^2 + 2xy}{x^2 - 40y^3}}$$
