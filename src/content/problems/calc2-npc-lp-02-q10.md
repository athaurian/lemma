---
id: "calc2-npc-lp-02-q10"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 10
question_label: "10"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to -\infty} \frac{x^2}{e^{1-x}}$$

## Hint

Rewrite the fraction as $x^2 e^{x-1}$ and substitute $u = -x \to \infty$.

## Solution

$$\frac{x^2}{e^{1-x}} = x^2 e^{x-1}.$$

With $u = -x \to \infty$,

$$x^2 e^{x-1} = u^2 e^{-u-1} = \frac{u^2}{e^{u+1}} \to 0,$$

because the exponential grows faster than any polynomial (apply l'Hôpital twice to $\frac{u^2}{e^u}$). Hence

$$\lim_{x\to-\infty}\frac{x^2}{e^{1-x}} = \boxed{0}.$$
