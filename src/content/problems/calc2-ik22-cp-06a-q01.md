---
id: "calc2-ik22-cp-06a-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah nilai $g(2,-1)$, domain, dan range dari fungsi

$$g(x,y) = \cos(x+2y)$$

## Hint

Cosine accepts every real input, and its output always lies between $-1$ and $1$.

## Solution

Since the point $(2,-1)$ lies in the domain, evaluate directly:

$$g(2,-1) = \cos\bigl(2 + 2(-1)\bigr) = \cos 0 = 1.$$

**Domain.** The argument $x+2y$ can be any real number, so the domain is all of $\mathbb{R}^{2}$.

**Range.** The cosine takes every value in $[-1,1]$ and no value outside it, so the range is $[-1,1]$.
