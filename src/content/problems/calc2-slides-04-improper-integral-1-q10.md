---
id: "calc2-slides-04-improper-integral-1-q10"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 04 Improper Integral (1)"
paper_slug: "calc2-slides-04-improper-integral-1"
question_number: 10
question_label: "Example 1"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-04-improper-integral-1-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/2. Integral Tak Wajar/04-Improper Integral (1).pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
  - "The section restarts example numbering, so the printed label Example 1 repeats on another page."
---

## Problem

Evaluate, if possible, the improper integral $\int_0^2 \frac{dx}{\sqrt{4-x^2}}$.

## Hint

The integrand is infinite at $x = 2$. Replace the upper limit by $t \to 2^-$ and use $\int \frac{dx}{\sqrt{4-x^2}} = \sin^{-1}(x/2)$.

## Solution

The integrand tends to infinity as $x \to 2^-$, so

$$\int_0^2 \frac{dx}{\sqrt{4-x^2}} = \lim_{t \to 2^-} \int_0^t \frac{dx}{\sqrt{4-x^2}} = \lim_{t \to 2^-} \left[ \sin^{-1}\left( \frac{x}{2} \right) \right]_0^t = \lim_{t \to 2^-} \left( \sin^{-1}\left( \frac{t}{2} \right) - \sin^{-1} 0 \right) = \frac{\pi}{2}.$$

The integral converges to $\pi/2$.