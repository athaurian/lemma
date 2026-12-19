---
id: "calc2-uts-2026-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Kalkulus 2 (Semester Genap 2025/2026)"
paper_slug: "calc2-uts-2026"
question_number: 2
question_label: "2"
points: 10
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uts-2026-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UTS)/CamScanner 07-07-2026 23.09.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan apakah integral tak wajar berikut ini konvergen atau divergen. Jika konvergen, berapakah hasilnya?

$$\int_6^8 \frac{4}{(x-6)^3}\,dx$$

## Hint

The integrand blows up at the lower limit $x = 6$. Integrate from $a > 6$ to $8$ and let $a\to 6^+$, or substitute $u = x - 6$ and use the $p$-test.

## Solution

The integrand $\dfrac{4}{(x-6)^3}$ is unbounded as $x\to 6^+$, so this is an improper integral of the second kind at the lower limit:

$$\int_6^8 \frac{4}{(x-6)^3}\,dx = \lim_{a\to 6^+} \int_a^8 4(x-6)^{-3}\,dx.$$

Since $\int 4u^{-3}\,du = -2u^{-2}$,

$$\int_a^8 4(x-6)^{-3}\,dx = \left[-2(x-6)^{-2}\right]_a^8 = -\frac12 + \frac{2}{(a-6)^2}.$$

As $a\to 6^+$ the term $\dfrac{2}{(a-6)^2}$ grows without bound, so the limit is $+\infty$ and the integral **diverges**.

The same conclusion follows from the substitution $u = x - 6$: the integral becomes $\int_0^2 4u^{-3}\,du$, which diverges by the $p$-test because $p = 3 \ge 1$.
