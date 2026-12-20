---
id: "calc2-npc-lp-04-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A - Infinite Sequence. Periksa apakah barisan berikut konvergen atau divergen.

$$a_n = \frac{4}{1 + \left(\frac{1}{4n}\right)^n}$$

## Hint

Find the limit of the power $\left(\frac{1}{4n}\right)^n$ first.

## Solution

For $n \ge 1$ we have $0 < \frac{1}{4n} \le \frac{1}{4} < 1$, which means

$$0 < \left(\frac{1}{4n}\right)^n \le \left(\frac{1}{4}\right)^n \to 0.$$

By the squeeze theorem, $\left(\frac{1}{4n}\right)^n \to 0$. Therefore

$$\lim_{n\to\infty} a_n = \frac{4}{1 + 0} = 4.$$

The sequence is $\boxed{\text{konvergen dengan limit } 4}$.
