---
id: "calc2-uts-2026-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Kalkulus 2 (Semester Genap 2025/2026)"
paper_slug: "calc2-uts-2026"
question_number: 3
question_label: "3"
points: 10
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uts-2026-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UTS)/CamScanner 07-07-2026 23.09.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Probability density function (pdf) adalah fungsi yang digunakan untuk menghitung probabilitas dari sebuah variabel acak kontinu. Fungsi tersebut harus nonnegatif dan memenuhi $\int_{-\infty}^{\infty} f(x)\,dx = 1$. Tunjukkan bahwa fungsi di bawah ini adalah contoh dari sebuah pdf.

$$f(x) = \begin{cases} 0 & \text{jika } x < 0 \\ 7e^{-7x} & \text{jika } x \ge 0 \end{cases}$$

## Hint

Check the two defining properties separately: the sign of $f$ everywhere, and the value of the improper integral over $(-\infty,\infty)$.

## Solution

**Nonnegativity.** For $x \ge 0$, $7e^{-7x} > 0$, and for $x < 0$, $f(x) = 0$. Hence $f(x) \ge 0$ for every real $x$.

**Unit total integral.**

$$\int_{-\infty}^{\infty} f(x)\,dx = \int_{-\infty}^0 0\,dx + \int_0^{\infty} 7e^{-7x}\,dx = \lim_{b\to\infty} \left[-e^{-7x}\right]_0^b = \lim_{b\to\infty}\left(1 - e^{-7b}\right) = 1.$$

Both conditions are satisfied, so $f$ is a probability density function. It is the density of an exponential distribution with rate $7$.
