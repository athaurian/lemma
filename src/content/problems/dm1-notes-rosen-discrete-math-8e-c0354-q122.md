---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q122"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 37
question_label: "37"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references:
  - kind: example
    label: Example 5
    source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 363
    excerpt: 'EXAMPLE 5 Use mathematical induction to prove the inequality n < 2n for all positive integers n. Solution: Let P(n) be the proposition that n < 2n .'
has_diagram: false
has_illegible: false
---

## Problem

Let $a$ be an integer and $d$ be a positive integer. Show that the integers $q$ and $r$ with $a = dq + r$ and $0 \le r < d$, which were shown to exist in Example 5, are unique.

## Hint

Suppose $a = dq + r = dq' + r'$ with $0 \le r, r' < d$. Then $d(q - q') = r' - r$ and $|r' - r| < d$.

## Solution

Suppose $a = dq + r = dq' + r'$ with $0 \le r, r' < d$. Then
$$d(q - q') = r' - r.$$
The right side satisfies $|r' - r| < d$ (both $r, r'$ lie in $[0, d)$). If $q \neq q'$, the left side has absolute value at least $d$, a contradiction. Hence $q = q'$ and therefore $r = r'$.
