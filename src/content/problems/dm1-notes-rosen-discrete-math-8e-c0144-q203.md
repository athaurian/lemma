---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q203"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 77
question_label: "77"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

77. Prove that if $x$ is a positive real number, then

a) $\lfloor \sqrt{\lfloor x \rfloor} \rfloor = \lfloor \sqrt{x} \rfloor$.

b) $\lceil \sqrt{\lceil x \rceil} \rceil = \lceil \sqrt{x} \rceil$.

## Hint

For (a) let $k = \lfloor \sqrt{x} \rfloor$ and bracket $x$ between $k^2$ and $(k+1)^2$. For (b) let $k = \lceil \sqrt{x} \rceil$ and bracket $x$ between $(k-1)^2$ and $k^2$.

## Solution

a) Let $k = \lfloor \sqrt{x} \rfloor$, so $k^2 \le x < (k+1)^2$. Then $k^2 \le \lfloor x \rfloor < (k+1)^2$ (the left inequality because $k^2$ is an integer below $x$, the right because $\lfloor x \rfloor \le x$). Taking square roots: $k \le \sqrt{\lfloor x \rfloor} < k + 1$, hence $\lfloor \sqrt{\lfloor x \rfloor} \rfloor = k = \lfloor \sqrt{x} \rfloor$.

b) Let $k = \lceil \sqrt{x} \rceil$, so $(k-1)^2 < x \le k^2$. Since $(k-1)^2$ is an integer strictly less than $x$, it is at most $\lceil x \rceil - 1$, so $(k-1)^2 < \lceil x \rceil$; and $\lceil x \rceil \le k^2$ because $k^2$ is an integer $\ge x$. Hence $(k-1)^2 < \lceil x \rceil \le k^2$, and taking square roots: $k - 1 < \sqrt{\lceil x \rceil} \le k$, so $\lceil \sqrt{\lceil x \rceil} \rceil = k = \lceil \sqrt{x} \rceil$.
