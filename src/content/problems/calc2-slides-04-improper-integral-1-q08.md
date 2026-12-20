---
id: "calc2-slides-04-improper-integral-1-q08"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 04 Improper Integral (1)"
paper_slug: "calc2-slides-04-improper-integral-1"
question_number: 8
question_label: "Gabriel's Horn"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-04-improper-integral-1-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/2. Integral Tak Wajar/04-Improper Integral (1).pdf (pp. 17-18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
  - "Gabriel's Horn is an unnumbered worked discussion, labeled here by its printed title."
---

## Problem

Let the curve $y = 1/x$ on $[1, \infty)$ be revolved about the $x$-axis, thereby generating a surface called Gabriel's horn (Figure 6). We claim that 1. the volume $V$ of this horn is finite, 2. the surface area $A$ of the horn is infinite.

## Hint

Use the disk method for $V$ and the surface-area formula $A = \int 2\pi y \, ds$ with $ds = \sqrt{1 + (dy/dx)^2}\,dx$. Compare the resulting integrand with $1/x$.

## Solution

For the volume,

$$V = \int_1^{\infty} \pi \left( \frac{1}{x} \right)^2 dx = \lim_{b \to \infty} \pi \int_1^b x^{-2} \, dx = \lim_{b \to \infty} \pi \left[ -\frac{1}{x} \right]_1^b = \lim_{b \to \infty} \pi \left( 1 - \frac{1}{b} \right) = \pi,$$

so the volume is finite. For the surface area, $dy/dx = -1/x^2$ and

$$A = \int_1^{\infty} 2\pi y \, ds = \int_1^{\infty} 2\pi \frac{1}{x} \sqrt{1 + \left( -\frac{1}{x^2} \right)^2} \, dx = 2\pi \int_1^{\infty} \frac{\sqrt{x^4+1}}{x^3} \, dx.$$

For $x \ge 1$,

$$\frac{\sqrt{x^4+1}}{x^3} > \frac{\sqrt{x^4}}{x^3} = \frac{1}{x}.$$

Hence for $b > 1$,

$$\int_1^b \frac{\sqrt{x^4+1}}{x^3} \, dx > \int_1^b \frac{1}{x} \, dx = \ln b,$$

and $\ln b \to \infty$ as $b \to \infty$. Therefore $A$ is infinite.