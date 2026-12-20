---
id: "calc2-npc-lp-02-q11"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 11
question_label: "11"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to 1^+} \left[(x-1)\tan\left(\frac{\pi}{2}x\right)\right]$$

## Hint

Set $u = x-1 \to 0^+$ and use $\tan\left(\frac{\pi}{2}+\theta\right) = -\cot\theta$.

## Solution

Let $u = x-1$, so $u \to 0^+$ and $\frac{\pi}{2}x = \frac{\pi}{2}+\frac{\pi}{2}u$. Then

$$(x-1)\tan\left(\frac{\pi}{2}x\right) = u\tan\left(\frac{\pi}{2}+\frac{\pi}{2}u\right) = -u\cot\left(\frac{\pi}{2}u\right) = -\frac{u\cos\left(\frac{\pi}{2}u\right)}{\sin\left(\frac{\pi}{2}u\right)}.$$

Since $\frac{\sin\left(\frac{\pi}{2}u\right)}{u} \to \frac{\pi}{2}$ and $\cos\left(\frac{\pi}{2}u\right) \to 1$,

$$\lim_{x\to1^+}(x-1)\tan\left(\frac{\pi}{2}x\right) = -\frac{1}{\frac{\pi}{2}} = \boxed{-\frac{2}{\pi}}.$$
