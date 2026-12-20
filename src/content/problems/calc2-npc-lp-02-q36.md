---
id: "calc2-npc-lp-02-q36"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 36
question_label: "15"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q36.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_0^\infty \frac{\sin(x)}{\sqrt{x}}\,dx$$

## Hint

Split at $1$. Near $0$ use $\sin x \sim x$, and on $[1,\infty)$ use Dirichlet's test with the bounded oscillation of $\int \sin x\,dx$.

## Solution

Convergence:

- Near $0$: $\left|\frac{\sin x}{\sqrt x}\right| \le \frac{|x|}{\sqrt x} = \sqrt{x}$, so $\int_0^1 \frac{\sin x}{\sqrt x}\,dx$ converges.
- On $[1,\infty)$: $\int_1^A \sin x\,dx = \cos 1 - \cos A$ stays bounded, and $\frac{1}{\sqrt{x}}$ decreases to $0$. By Dirichlet's test, $\int_1^\infty \frac{\sin x}{\sqrt x}\,dx$ converges.

The integral is convergent, conditionally because $\int_1^\infty \frac{|\sin x|}{\sqrt x}\,dx$ diverges.

Value: substitute $x = t^2$, $dx = 2t\,dt$:

$$\int_0^\infty \frac{\sin x}{\sqrt x}\,dx = \int_0^\infty \frac{\sin(t^2)}{t}\cdot 2t\,dt = 2\int_0^\infty \sin(t^2)\,dt = 2\cdot\frac{\sqrt{2\pi}}{4} = \boxed{\sqrt{\frac{\pi}{2}}}.$$
