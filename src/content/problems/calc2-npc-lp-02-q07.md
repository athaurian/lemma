---
id: "calc2-npc-lp-02-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to \infty} \frac{x^{1/2} \ln(x)}{x+3}$$

## Hint

Separate the expression as $\frac{\sqrt{x}\,\ln x}{x+3} = \frac{\ln x}{\sqrt{x}}\cdot\frac{x}{x+3}$ and use that $\frac{\ln x}{\sqrt x} \to 0$.

## Solution

$$\frac{x^{1/2}\ln x}{x+3} = \frac{\ln x}{\sqrt{x}}\cdot\frac{x}{x+3}.$$

By l'Hôpital,

$$\lim_{x\to\infty}\frac{\ln x}{\sqrt x} = \lim_{x\to\infty}\frac{1/x}{\frac{1}{2\sqrt x}} = \lim_{x\to\infty}\frac{2}{\sqrt x} = 0,$$

while $\frac{x}{x+3} \to 1$. Therefore

$$\lim_{x\to\infty}\frac{x^{1/2}\ln x}{x+3} = 0\cdot 1 = \boxed{0}.$$
