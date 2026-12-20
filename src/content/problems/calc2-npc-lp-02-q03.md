---
id: "calc2-npc-lp-02-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to 0} \frac{\sin x - \tan x}{x^2}$$

## Hint

Express $\tan x = \frac{\sin x}{\cos x}$ and factor out $\sin x$.

## Solution

$$\frac{\sin x - \tan x}{x^2} = \frac{\sin x}{x} \cdot \frac{1 - \frac{1}{\cos x}}{x} = \frac{\sin x}{x} \cdot \frac{\cos x - 1}{x \cos x}.$$

Since $\frac{\sin x}{x} \to 1$, $\frac{\cos x - 1}{x} \to 0$, and $\cos x \to 1$, so

$$\lim_{x \to 0} \frac{\sin x - \tan x}{x^2} = 1 \cdot 0 \cdot 1 = \boxed{0}.$$
