---
id: "calc2-uts-2026-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Kalkulus 2 (Semester Genap 2025/2026)"
paper_slug: "calc2-uts-2026"
question_number: 4
question_label: "4"
points: 10
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uts-2026-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UTS)/CamScanner 07-07-2026 23.09.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Selidiki apakah barisan tak hingga $\{a_n\}$ di mana $a_n = e^{-n}\sin(n)$ konvergen atau divergen.

## Hint

The factor $\sin(n)$ has no limit but lies between $-1$ and $1$. Multiply the bounds by $e^{-n}$, whose limit is $0$, and apply the squeeze theorem.

## Solution

For every $n \ge 1$,
$$-1 \le \sin(n) \le 1.$$
Multiplying by $e^{-n} > 0$ gives
$$-e^{-n} \le e^{-n}\sin(n) \le e^{-n}.$$

Since $\lim_{n\to\infty} e^{-n} = 0$, the lower bound $-e^{-n}$ also has limit $0$. By the squeeze theorem,
$$\lim_{n\to\infty} a_n = 0.$$

The sequence **converges** (to $0$). The oscillation of $\sin(n)$ does not prevent convergence because it is bounded and gets multiplied by a factor that decays to zero.
