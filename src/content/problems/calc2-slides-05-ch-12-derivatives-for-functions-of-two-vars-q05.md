---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q05"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 5
question_label: "Example 5 (Section 12.2)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find the four second partial derivatives of

$$f(x,y) = xe^y - \sin(x/y) + x^3y^2.$$

## Hint

Compute $f_x$ and $f_y$ first, then differentiate each of them once more with respect to $x$ and to $y$.

## Solution

The first partial derivatives are

$$f_x(x,y) = e^y - \frac{1}{y}\cos\left(\frac{x}{y}\right) + 3x^2y^2, \qquad f_y(x,y) = xe^y + \frac{x}{y^2}\cos\left(\frac{x}{y}\right) + 2x^3y.$$

Differentiating once more gives the four second partials:

$$f_{xx}(x,y) = \frac{1}{y^2}\sin\left(\frac{x}{y}\right) + 6xy^2,$$

$$f_{yy}(x,y) = xe^y + \frac{x^2}{y^4}\sin\left(\frac{x}{y}\right) - \frac{2x}{y^3}\cos\left(\frac{x}{y}\right) + 2x^3,$$

$$f_{xy}(x,y) = f_{yx}(x,y) = e^y - \frac{x}{y^3}\sin\left(\frac{x}{y}\right) + \frac{1}{y^2}\cos\left(\frac{x}{y}\right) + 6x^2y.$$

The mixed partials agree, as they must wherever the second partials are continuous (away from $y = 0$).
