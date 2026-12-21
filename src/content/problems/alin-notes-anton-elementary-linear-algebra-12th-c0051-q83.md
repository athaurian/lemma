---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

44. Show that if $A$ is invertible and $k$ is any nonzero scalar, then $(kA)^n=k^nA^n$ for all integer values of $n$.

## Hint

Prove the nonnegative case by induction and use $(kA)^{-1}=k^{-1}A^{-1}$ for negative exponents.

## Solution

For $n\ge0$ use induction: $(kA)^0=I=k^0A^0$, and if $(kA)^n=k^nA^n$ then
$$(kA)^{n+1}=(kA)^n(kA)=k^nA^n\cdot kA=k^{n+1}A^{n+1}.$$
For $n<0$, write $n=-m$ with $m>0$. Since $kA$ is invertible with inverse $k^{-1}A^{-1}$,
$$(kA)^{-m}=\big((kA)^{-1}\big)^m=(k^{-1}A^{-1})^m=(k^{-1})^mA^{-m}=k^{-m}A^{-m}=k^nA^n.$$
