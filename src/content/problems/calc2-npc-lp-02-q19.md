---
id: "calc2-npc-lp-02-q19"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 19
question_label: "19"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to 0} \frac{\int_0^x \sqrt{1+\cos(t)}\,dt}{x}$$

## Hint

Use $1+\cos t = 2\cos^2\left(\frac{t}{2}\right)$, then either evaluate the integral or apply the fundamental theorem of calculus.

## Solution

Since $1+\cos t = 2\cos^2\left(\frac{t}{2}\right)$ and $\cos\left(\frac{t}{2}\right) > 0$ for $t$ near $0$,

$$\sqrt{1+\cos t} = \sqrt{2}\cos\left(\frac{t}{2}\right)$$

near $0$, so for small $x$

$$\int_0^x \sqrt{1+\cos t}\,dt = \sqrt{2}\int_0^x \cos\left(\frac{t}{2}\right)dt = 2\sqrt{2}\sin\left(\frac{x}{2}\right).$$

Then

$$\lim_{x\to0}\frac{2\sqrt{2}\sin\left(\frac{x}{2}\right)}{x} = 2\sqrt{2}\cdot\frac{1}{2} = \boxed{\sqrt{2}}.$$

Alternatively, by the fundamental theorem of calculus the quotient is the average value of $\sqrt{1+\cos t}$ on $[0,x]$, which approaches $\sqrt{1+\cos 0} = \sqrt2$.
