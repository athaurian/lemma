---
id: "calc2-npc-lp-04-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A - Infinite Sequence. Periksa apakah barisan berikut konvergen atau divergen.

$$a_n = \frac{n+\cos(n)}{n+\sin(n)}$$

Berikan eksplanasi.

## Hint

Divide numerator and denominator by $n$ and squeeze the terms $\frac{\cos n}{n}$ and $\frac{\sin n}{n}$.

## Solution

Divide numerator and denominator by $n$:

$$a_n = \frac{1 + \frac{\cos n}{n}}{1 + \frac{\sin n}{n}}.$$

Since $\left|\cos n\right| \le 1$ and $\left|\sin n\right| \le 1$,

$$0 \le \left|\frac{\cos n}{n}\right| \le \frac{1}{n} \to 0, \qquad 0 \le \left|\frac{\sin n}{n}\right| \le \frac{1}{n} \to 0,$$

so both quotients converge to $0$ by the squeeze theorem. Therefore

$$\lim_{n\to\infty} a_n = \frac{1 + 0}{1 + 0} = 1.$$

The sequence is $\boxed{\text{konvergen dengan limit } 1}$.
