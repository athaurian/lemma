---
id: "calc2-slides-08-multiple-integrals-q09"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 9
question_label: "Example 5 (Section 13.4)"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 31)"
rubric_files: []
references:
  - kind: "problem"
    label: "Example 4 (Section 13.4)"
    id: "calc2-slides-08-multiple-integrals-q08"
    excerpt: '$I = \int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}$.'
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Show that

$$\int_{-\infty}^\infty \frac{1}{\sqrt{2\pi}}e^{-x^2/2}\,dx = 1.$$

## Hint

By symmetry the integral is twice the integral over $[0,\infty)$. Substitute $u=x/\sqrt{2}$ and use the result of Example 4.

## Solution

By symmetry,

$$\int_{-\infty}^\infty \frac{1}{\sqrt{2\pi}}e^{-x^2/2}\,dx = 2\int_0^\infty \frac{1}{\sqrt{2\pi}}e^{-x^2/2}\,dx.$$

Substitute $u = x/\sqrt{2}$, which gives $dx = \sqrt{2}\,du$. The limits on the integral remain the same, so we have

$$2\int_0^\infty \frac{1}{\sqrt{2\pi}}e^{-x^2/2}\,dx = 2\int_0^\infty \frac{1}{\sqrt{2\pi}}e^{-u^2}\sqrt{2}\,du = \frac{2\sqrt{2}}{\sqrt{2\pi}}\int_0^\infty e^{-u^2}\,du = \frac{2\sqrt{2}}{\sqrt{2\pi}}\cdot\frac{\sqrt{\pi}}{2} = 1.$$

To get the last line, we used the result of Example 4, $\int_0^\infty e^{-u^2}\,du = \frac{\sqrt{\pi}}{2}$.
