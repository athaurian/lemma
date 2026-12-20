---
id: "calc2-npc-lp-04-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A - Infinite Sequence. Periksa apakah barisan berikut konvergen atau divergen.

$$\frac{2}{1},\ -\frac{3}{2},\ \frac{4}{3},\ -\frac{5}{4},\ \frac{6}{5},\ -\frac{7}{6},\ \cdots$$

## Hint

Write the general term as $a_n = (-1)^{n+1}\frac{n+1}{n}$ and compare the subsequences of even and odd indices.

## Solution

The $n$-th term of the sequence is

$$a_n = (-1)^{n+1}\frac{n+1}{n}, \qquad \left|a_n\right| = \frac{n+1}{n} \to 1.$$

- For odd $n$ the sign is positive, so $a_n \to 1$.
- For even $n$ the sign is negative, so $a_n \to -1$.

Two subsequences have different limits ($1$ and $-1$), and a convergent sequence has exactly one limit. Hence the sequence is $\boxed{\text{divergen}}$: it oscillates, approaching $1$ along odd indices and $-1$ along even indices.
