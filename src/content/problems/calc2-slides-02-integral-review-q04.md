---
id: "calc2-slides-02-integral-review-q04"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 02 Integral Review"
paper_slug: "calc2-slides-02-integral-review"
question_number: 4
question_label: "Example 5"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-02-integral-review-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/02-Integral Review.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Evaluate

$$
\int_1^8 \left(x^{1/3} + x^{4/3}\right)\,dx.
$$

## Hint

Integrate term by term with the power rule $\int x^r\,dx = \frac{x^{r+1}}{r+1}$ for $r \neq -1$.

## Solution

$$
\begin{aligned}
\int_1^8 \left(x^{1/3} + x^{4/3}\right)\,dx
&= \left[\frac{3}{4}x^{4/3} + \frac{3}{7}x^{7/3}\right]_1^8 \\
&= \left(\frac{3}{4}\cdot 16 + \frac{3}{7}\cdot 128\right) - \left(\frac{3}{4}\cdot 1 + \frac{3}{7}\cdot 1\right) \\
&= \frac{45}{4} + \frac{381}{7} \approx 65.68.
\end{aligned}
$$

The evaluations use $8^{4/3} = 16$ and $8^{7/3} = 128$.
