---
id: "calc2-ik22-cp-03a-q13"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 13
question_label: "13"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q13.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03A - Barisan & Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term inferred from the printed date (21-23 Februari 2023)."
---

## Problem

Periksa apakah barisan berikut konvergen atau divergen. Jika konvergen, carilah limitnya.

13. $a_n = \frac{n\cos(n\pi)}{2n-1}$

## Hint

Evaluate $\cos(n\pi)$ and then split into even and odd indices.

## Solution

Since $\cos(n\pi) = (-1)^n$,

$$a_n = \frac{n\cos(n\pi)}{2n-1} = (-1)^n \frac{n}{2n-1}.$$

Along even indices,

$$\lim_{k\to\infty} a_{2k} = \lim_{k\to\infty} \frac{2k}{4k-1} = \frac{1}{2},$$

and along odd indices,

$$\lim_{k\to\infty} a_{2k-1} = \lim_{k\to\infty} -\frac{2k-1}{4k-3} = -\frac{1}{2}.$$

The two subsequences have different limits, so the sequence diverges.