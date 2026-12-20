---
id: "calc2-npc-lp-02-q20"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 20
question_label: "20"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to \infty} \left(1^x + 3^x\right)^{\frac{1}{x}}$$

## Hint

Factor out $3^x$ and use $1^x = 1$.

## Solution

$$\left(1+3^x\right)^{\frac{1}{x}} = \left(3^x\left(1+3^{-x}\right)\right)^{\frac{1}{x}} = 3\left(1+3^{-x}\right)^{\frac{1}{x}}.$$

Since $3^{-x} \to 0$, $\ln\left(1+3^{-x}\right) \sim 3^{-x}$, so $\frac{\ln(1+3^{-x})}{x} \to 0$ and $\left(1+3^{-x}\right)^{1/x} \to e^0 = 1$. Therefore

$$\lim_{x\to\infty}\left(1^x+3^x\right)^{\frac{1}{x}} = \boxed{3}.$$
