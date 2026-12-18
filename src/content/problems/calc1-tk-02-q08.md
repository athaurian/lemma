---
id: "calc1-tk-02-q08"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tugas Kelompok 2 Kalkulus 1"
paper_slug: "calc1-tk-02"
question_number: 8
question_label: "Topik 8"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "calc_01/assignments/tk_02.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The drawn radical covers only the 2, and the Rev0.1 note says a moved outside the root, so the bound reads sqrt(2)*a."
---

## Problem

Tentukan, jika ada, kurva $y = f(x)$ yang continuously differentiable dan yang panjangnya selalu $\sqrt{2}\,a$ pada interval $0 \le x \le a$.

## Hint

Write the arc length up to $x = a$ as $L(a) = \int_0^a\sqrt{1+(f'(x))^2}\,dx$ and differentiate $L(a) = \sqrt{2}\,a$.

## Solution

Yes, such curves exist, and they are exactly the lines of slope $\pm 1$.

Let

$$L(a) = \int_0^a\sqrt{1+(f'(x))^2}\,dx.$$

The requirement is $L(a) = \sqrt{2}\,a$ for every $a \ge 0$. Since $f$ is continuously differentiable, the integrand is continuous, and the fundamental theorem of calculus states $L'(a) = \sqrt{1+(f'(a))^2}$. Differentiating $L(a) = \sqrt{2}\,a$,

$$\sqrt{1+(f'(a))^2} = \sqrt{2} \iff (f'(a))^2 = 1 \iff f'(a) = \pm 1.$$

The derivative $f'$ is continuous on $[0, \infty)$, so it cannot jump between $1$ and $-1$. It is constant, either $f'(x) = 1$ for all $x$ or $f'(x) = -1$ for all $x$. Integrating,

$$\boxed{f(x) = x+C \quad \text{or} \quad f(x) = -x+C}.$$

In the other direction, each of these lines has length $\sqrt{1+1}\cdot a = \sqrt{2}\,a$ on $[0, a]$, so both families satisfy the condition.

If the letter $a$ denotes one fixed number instead of an identity valid for every $a$, the condition is only the single equation $\int_0^a\sqrt{1+(f')^2}\,dx = \sqrt{2}\,a$, which every curve with average speed $\sqrt{2}$ satisfies, for example $f(x) = x$.
