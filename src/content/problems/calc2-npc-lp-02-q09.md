---
id: "calc2-npc-lp-02-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 9
question_label: "9"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to \infty} \frac{\ln(x)}{x^a}, \qquad (\text{catatan: tulis semua kasus nilai } a)$$

## Hint

Split into the cases $a>0$, $a=0$, and $a<0$, and compare the growth of $\ln x$ with a power of $x$.

## Solution

- Case $a>0$: by l'Hôpital,
  $$\lim_{x\to\infty}\frac{\ln x}{x^a} = \lim_{x\to\infty}\frac{1/x}{a x^{a-1}} = \lim_{x\to\infty}\frac{1}{a x^a} = 0$$
- Case $a=0$: $\frac{\ln x}{x^0} = \ln x \to \infty$
- Case $a<0$: write $a = -b$ with $b>0$. Then $\frac{\ln x}{x^{-b}} = x^b \ln x \to \infty$

Hence

$$\lim_{x\to\infty}\frac{\ln x}{x^a} = \begin{cases} 0, & a>0, \\ \infty, & a \le 0. \end{cases}$$
