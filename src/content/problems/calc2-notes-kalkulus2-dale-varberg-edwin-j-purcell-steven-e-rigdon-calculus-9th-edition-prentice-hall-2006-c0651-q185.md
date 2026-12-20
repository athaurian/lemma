---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q185"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 185
question_label: "12.9 Exercise 31"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q185.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

31. Maximize $w=a_1x_1+a_2x_2+\cdots+a_nx_n$, all $a_i>0$, subject to $x_1^{2}+x_2^{2}+\cdots+x_n^{2}=1$.

## Hint

This is the Cauchy-Schwarz problem: $w=\mathbf{a}\cdot\mathbf{x}\le|\mathbf{a}|\,|\mathbf{x}|=|\mathbf{a}|$. Lagrange multipliers give $\mathbf{x}$ parallel to $\mathbf{a}$.

## Solution

Lagrange's equations for $w$ with $g=\sum x_i^{2}-1$:
$$a_i=2\lambda x_i\qquad (i=1,\ldots,n),$$
so $x_i=\frac{a_i}{2\lambda}$. The constraint gives
$$\frac{\sum a_i^{2}}{4\lambda^{2}}=1\ \Longrightarrow\ 2\lambda=|\mathbf{a}|=\sqrt{\sum a_i^{2}},$$
hence $x_i=\frac{a_i}{|\mathbf{a}|}$ and
$$w=\sum_{i=1}^{n}\frac{a_i^{2}}{|\mathbf{a}|}=|\mathbf{a}|=\sqrt{a_1^{2}+\cdots+a_n^{2}}.$$
This agrees with the Cauchy-Schwarz inequality.
