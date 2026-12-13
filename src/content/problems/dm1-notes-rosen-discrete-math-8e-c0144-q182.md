---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q182"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 56
question_label: "56"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q182.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

56. Prove that if $x$ is a real number, then $\lfloor -x \rfloor = -\lceil x \rceil$ and $\lceil -x \rceil = -\lfloor x \rfloor$.

## Hint

Let $n = \lceil x \rceil$ and use $n - 1 < x \le n$; multiply by $-1$ and identify the floor of the result.

## Solution

Let $n = \lceil x \rceil$, so $n - 1 < x \le n$. Multiplying by $-1$: $-n \le -x < -n + 1$. Since $-n$ is an integer and $-n \le -x < -n + 1$, the floor of $-x$ is $-n$: $\lfloor -x \rfloor = -n = -\lceil x \rceil$.

Similarly, let $m = \lfloor x \rfloor$, so $m \le x < m + 1$, hence $-m - 1 < -x \le -m$, which gives $\lceil -x \rceil = -m = -\lfloor x \rfloor$.
