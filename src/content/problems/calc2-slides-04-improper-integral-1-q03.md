---
id: "calc2-slides-04-improper-integral-1-q03"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 04 Improper Integral (1)"
paper_slug: "calc2-slides-04-improper-integral-1"
question_number: 3
question_label: "Example 2"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-04-improper-integral-1-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/2. Integral Tak Wajar/04-Improper Integral (1).pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
  - "The section restarts example numbering, so the printed label Example 2 repeats on another page."
---

## Problem

Show that, if $a$ is any positive real number, $\lim_{x \to \infty} \frac{x^a}{e^x} = 0$.

## Hint

Apply l'Hôpital's Rule repeatedly. Each application lowers the power of $x$ by one, and after finitely many steps the numerator is either a constant or a negative power of $x$.

## Solution

First consider the special case $a = 2.5$. Three applications of l'Hôpital's Rule give

$$\lim_{x \to \infty} \frac{x^{2.5}}{e^x} = \lim_{x \to \infty} \frac{2.5x^{1.5}}{e^x} = \lim_{x \to \infty} \frac{(2.5)(1.5)x^{0.5}}{e^x} = \lim_{x \to \infty} \frac{(2.5)(1.5)(0.5)}{x^{0.5}e^x} = 0.$$

For general $a > 0$, let $m$ be the greatest integer less than $a$. Then $a - (m+1) \le 0$, and $m+1$ applications of l'Hôpital's Rule give

$$\lim_{x \to \infty} \frac{x^a}{e^x} = \lim_{x \to \infty} \frac{a(a-1)\cdots(a-m)\,x^{a-m-1}}{e^x}.$$

If $a - m - 1 < 0$, the power $x^{a-m-1}$ tends to $0$ as $x \to \infty$. If $a - m - 1 = 0$, it equals $1$. In both cases the numerator is bounded while $e^x \to \infty$, so the limit is $0$.