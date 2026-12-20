---
id: "calc2-npc-lp-05-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 1
question_label: "A1"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan interval konvergensi (convergence set) dari deret pangkat berikut.

$$\sum_{n=1}^{\infty} \frac{(x+67)^{n}}{(n+67)!}$$

## Hint

Apply the ratio test. The factorial in the denominator grows so fast that the ratio tends to zero for every fixed $x$.

## Solution

Let $a_n = \frac{(x+67)^n}{(n+67)!}$. For fixed $x$,

$$\left| \frac{a_{n+1}}{a_n} \right| = \frac{|x+67|^{n+1}}{(n+68)!} \cdot \frac{(n+67)!}{|x+67|^{n}} = \frac{|x+67|}{n+68} \longrightarrow 0.$$

Since the ratio limit is $0 < 1$ for every $x$, the ratio test gives absolute convergence for every real $x$. The convergence set is all of $\mathbb{R}$, equivalently the radius of convergence is $R = \infty$.
