---
id: "calc2-uts-2026-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Kalkulus 2 (Semester Genap 2025/2026)"
paper_slug: "calc2-uts-2026"
question_number: 1
question_label: "1"
points: 15
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uts-2026-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UTS)/CamScanner 07-07-2026 23.09.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed limit (b) has a negative base for x > 1/2, where the power is not real-valued. The solution states this and also treats the modulus reading."
---

## Problem

Evaluasi limit-limit berikut ini dengan aturan L'Hopital. Penalti diberikan bila aturan L'Hopital tidak digunakan sama sekali.

(a) $\lim_{x\to\infty} \frac{5x}{\ln(25x + e^x)}$

(b) $\lim_{x\to\infty} (\cos(x) - 2x)^{1/x}$

## Hint

For (a) both numerator and denominator grow without bound, which calls for L'Hôpital's rule and then a simplification of the resulting quotient. For (b) take logarithms, but first check whether the base is positive.

## Solution

**(a)** As $x\to\infty$ both $5x\to\infty$ and $\ln(25x+e^x)\to\infty$, so the limit is an $\frac{\infty}{\infty}$ indeterminate form and L'Hôpital's rule applies:

$$\lim_{x\to\infty} \frac{5x}{\ln(25x+e^x)} = \lim_{x\to\infty} \frac{5}{\dfrac{25+e^x}{25x+e^x}} = \lim_{x\to\infty} \frac{5(25x+e^x)}{25+e^x}.$$

The new quotient is again $\frac{\infty}{\infty}$. Dividing numerator and denominator by $e^x$,

$$\lim_{x\to\infty} \frac{5\left(\dfrac{25x}{e^x} + 1\right)}{\dfrac{25}{e^x} + 1} = \frac{5(0+1)}{0+1} = 5,$$

since $\dfrac{x}{e^x}\to 0$. Hence the limit equals $\boxed{5}$.

**(b)** For every $x > \tfrac12$ we have $\cos x \le 1 < 2x$, which forces $\cos x - 2x < 0$. Therefore $\ln(\cos x - 2x)$ is undefined, and a negative base raised to the real exponent $1/x$ is not a real number for most $x$. The expression is not defined on any deleted neighbourhood of $+\infty$, so the limit as printed does not exist in the real numbers.

If the intended reading is $|\cos x - 2x|^{1/x}$ (the only reading under which the logarithm trick is valid), then from
$$2x - 1 \le |\cos x - 2x| \le 2x + 1$$
we get
$$\frac{\ln(2x-1)}{x} \le \frac{\ln|\cos x - 2x|}{x} \le \frac{\ln(2x+1)}{x}.$$
Both outer quotients have limit $0$ by L'Hôpital's rule. It follows that $\frac{\ln|\cos x - 2x|}{x} \to 0$ and
$$\lim_{x\to\infty} |\cos x - 2x|^{1/x} = e^0 = 1.$$
