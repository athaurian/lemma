---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q09"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (p. 31)"
rubric_files: []
references:
  - kind: "problem"
    label: "Example 4 (Section 13.4)"
    id: "calc2-slides-06-ch-13-multiple-integrals-v2-q08"
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Show that
$$\int_{-\infty}^{\infty}\frac{1}{\sqrt{2\pi}}e^{-x^2/2}\,dx = 1.$$

## Hint

Use symmetry about the $y$-axis, then substitute $u=x/\sqrt{2}$ to reduce the integral to the one from Example 4.

## Solution

By symmetry,
$$\int_{-\infty}^{\infty}\frac{1}{\sqrt{2\pi}}e^{-x^2/2}\,dx = 2\int_0^\infty\frac{1}{\sqrt{2\pi}}e^{-x^2/2}\,dx.$$
Now make the substitution $u=x/\sqrt{2}$, so $dx=\sqrt{2}\,du$. The limits on the integral remain the same, so we have
$$\int_{-\infty}^{\infty}\frac{1}{\sqrt{2\pi}}e^{-x^2/2}\,dx = 2\int_0^\infty\frac{1}{\sqrt{2\pi}}e^{-u^2}\sqrt{2}\,du = \frac{2\sqrt{2}}{\sqrt{2\pi}}\int_0^\infty e^{-u^2}\,du = \frac{2\sqrt{2}}{\sqrt{2\pi}}\cdot\frac{\sqrt{\pi}}{2} = 1.$$
To get the last line, we used the result of Example 4.
