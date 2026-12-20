---
id: "calc2-slides-04-improper-integral-1-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 04 Improper Integral (1)"
paper_slug: "calc2-slides-04-improper-integral-1"
question_number: 1
question_label: "Example 2"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-04-improper-integral-1-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/2. Integral Tak Wajar/04-Improper Integral (1).pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Find $\lim_{x \to 3} \frac{x^2 - 9}{x^2 - x - 6}$ and $\lim_{x \to 2^+} \frac{x^2 + 3x - 10}{x^2 - 4x + 4}$.

## Hint

Both limits have the indeterminate form $0/0$. Differentiate the numerator and the denominator separately, then evaluate.

## Solution

For the first limit, substituting $x = 3$ gives $0/0$, so l'Hôpital's Rule applies:

$$\lim_{x \to 3} \frac{x^2 - 9}{x^2 - x - 6} = \lim_{x \to 3} \frac{2x}{2x - 1} = \frac{6}{5}.$$

For the second limit, substituting $x = 2$ gives $0/0$ as well:

$$\lim_{x \to 2^+} \frac{x^2 + 3x - 10}{x^2 - 4x + 4} = \lim_{x \to 2^+} \frac{2x + 3}{2x - 4}.$$

As $x \to 2^+$, the numerator tends to $7$ and the denominator tends to $0$ through positive values, so the limit is $+\infty$.