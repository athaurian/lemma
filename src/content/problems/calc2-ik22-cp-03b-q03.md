---
id: "calc2-ik22-cp-03b-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 3
question_label: "A3"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (28 Februari - 2 Maret 2023) as 2022/2023 Even."
---

## Problem

Selidikilah kekonvergenan deret berikut ini. Sebutkan test apa yang digunakan.

$$\sum_{n=1}^{\infty} \frac{n^{n}}{(2n)!}$$

## Hint

Use the ratio test, and expand $(2n+2)! = (2n+2)(2n+1)(2n)!$ so the factorials cancel.

## Solution

With $a_n = \frac{n^n}{(2n)!}$,

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)^{n+1}}{(2n+2)!}\cdot\frac{(2n)!}{n^n} = \frac{(n+1)^{n+1}}{(2n+2)(2n+1)\,n^n}.$$

Split the factor $(n+1)^{n+1} = (n+1)^n\,(n+1)$ and regroup:

$$\frac{a_{n+1}}{a_n} = \left(\frac{n+1}{n}\right)^{n}\cdot\frac{n+1}{(2n+2)(2n+1)} = \left(1+\frac{1}{n}\right)^{n}\cdot\frac{1}{2(2n+1)}.$$

Because $\left(1+\frac{1}{n}\right)^{n}\to e$ and $\frac{1}{2(2n+1)}\to 0$, the ratio has limit $e\cdot 0 = 0 < 1$. By the ratio test the series converges.
