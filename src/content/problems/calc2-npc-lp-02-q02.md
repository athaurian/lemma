---
id: "calc2-npc-lp-02-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to \infty} x \sin\left(\frac{1}{x}\right)$$

## Hint

Substitute $u = 1/x$ and use $\frac{\sin u}{u} \to 1$ as $u \to 0$.

## Solution

Let $u = 1/x$. As $x \to \infty$, $u \to 0^+$, and

$$x \sin\left(\frac{1}{x}\right) = \frac{\sin u}{u} \to 1.$$

Hence

$$\lim_{x \to \infty} x \sin\left(\frac{1}{x}\right) = \boxed{1}.$$
