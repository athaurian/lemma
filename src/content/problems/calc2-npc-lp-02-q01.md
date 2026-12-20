---
id: "calc2-npc-lp-02-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to 0} \frac{e^{2x} - 1}{\sin x}$$

## Hint

Both numerator and denominator are zero at $x = 0$. Split the expression into the standard limits $\frac{e^{2x} - 1}{x} \to 2$ and $\frac{\sin x}{x} \to 1$.

## Solution

Write

$$\frac{e^{2x} - 1}{\sin x} = \frac{e^{2x} - 1}{x} \cdot \frac{x}{\sin x}.$$

Since $\frac{e^{u} - 1}{u} \to 1$ as $u \to 0$, with $u = 2x$ we get $\frac{e^{2x} - 1}{x} = 2 \cdot \frac{e^{2x} - 1}{2x} \to 2$, and $\frac{x}{\sin x} \to 1$. Hence

$$\lim_{x \to 0} \frac{e^{2x} - 1}{\sin x} = 2 \cdot 1 = \boxed{2}.$$

L'Hôpital gives the same result: $\frac{2e^{2x}}{\cos x} \to 2$.
