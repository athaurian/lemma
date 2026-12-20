---
id: "calc2-npc-lp-02-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to \infty} (5x)^{\frac{7}{2x}}$$

## Hint

Take logarithms: for a limit of the form $\infty^0$, write $y = (5x)^{7/(2x)}$ and compute $\ln y$.

## Solution

Let $y = (5x)^{\frac{7}{2x}}$. Then

$$\ln y = \frac{7}{2x}\ln(5x).$$

As $x \to \infty$, by l'Hôpital applied to $\frac{\ln(5x)}{x}$,

$$\frac{\ln(5x)}{x} = \frac{\ln 5 + \ln x}{x} \to 0,$$

so $\ln y = \frac{7}{2}\cdot\frac{\ln(5x)}{x} \to 0$. Hence $y \to e^0$:

$$\lim_{x \to \infty} (5x)^{\frac{7}{2x}} = \boxed{1}.$$
