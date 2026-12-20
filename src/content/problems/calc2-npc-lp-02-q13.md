---
id: "calc2-npc-lp-02-q13"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 13
question_label: "13"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to 0} \frac{\cot^2(6x)}{\csc^2(7x)}$$

## Hint

Rewrite everything in terms of sine and cosine.

## Solution

$$\frac{\cot^2(6x)}{\csc^2(7x)} = \frac{\cos^2(6x)}{\sin^2(6x)}\cdot\sin^2(7x) = \cos^2(6x)\left(\frac{\sin(7x)}{\sin(6x)}\right)^2.$$

Now

$$\frac{\sin(7x)}{\sin(6x)} = \frac{7x}{6x}\cdot\frac{\sin(7x)/(7x)}{\sin(6x)/(6x)} \to \frac{7}{6},$$

and $\cos^2(6x) \to 1$. Hence

$$\lim_{x\to0}\frac{\cot^2(6x)}{\csc^2(7x)} = \left(\frac{7}{6}\right)^2 = \boxed{\frac{49}{36}}.$$
