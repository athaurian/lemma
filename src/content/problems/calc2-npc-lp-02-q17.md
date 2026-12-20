---
id: "calc2-npc-lp-02-q17"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 17
question_label: "17"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to 0} \frac{\sin x - x}{x^3}$$

## Hint

Expand $\sin x$ to third order, or apply l'Hôpital three times.

## Solution

Since $\sin x = x - \frac{x^3}{6} + O(x^5)$,

$$\frac{\sin x - x}{x^3} = \frac{-\frac{x^3}{6} + O(x^5)}{x^3} \to -\frac{1}{6}.$$

By l'Hôpital the same value appears: $\frac{\cos x - 1}{3x^2}$, then $\frac{-\sin x}{6x}$, then $\frac{-\cos x}{6} \to -\frac{1}{6}$. Hence

$$\lim_{x\to0}\frac{\sin x - x}{x^3} = \boxed{-\frac{1}{6}}.$$
