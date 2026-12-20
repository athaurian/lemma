---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q07"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 7
question_label: "Example 1 (Section 12.3)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 27)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Evaluate the following limits if they exist:

(a) $\displaystyle\lim_{(x,y)\to(1,2)} (x^2y + 3y)$ and (b) $\displaystyle\lim_{(x,y)\to(0,0)} \frac{x^2 + y^2 + 1}{x^2 - y^2}$

## Hint

A polynomial limit is just evaluation at the point. For the rational function, compare the limit of the numerator with the limit of the denominator.

## Solution

(a) The function $x^2y + 3y$ is a polynomial, so by Theorem A the limit is its value at $(1,2)$:

$$\lim_{(x,y)\to(1,2)} (x^2y + 3y) = 1^2 \cdot 2 + 3 \cdot 2 = 8.$$

(b) The second function is a rational function. The numerator tends to $0^2 + 0^2 + 1 = 1$, while the denominator tends to $0$. Along the path $y = 0$ the quotient is $(x^2+1)/x^2 \to +\infty$ as $x \to 0$, while along $x = 0$ it is $(y^2+1)/(-y^2) \to -\infty$ as $y \to 0$. So the quotient is unbounded with different signs along different paths, and by Theorem A the limit does not exist.

$$\boxed{\text{(a) } 8, \qquad \text{(b) does not exist}}$$
