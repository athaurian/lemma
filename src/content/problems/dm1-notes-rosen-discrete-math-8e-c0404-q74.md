---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q74"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 74
question_label: "5.5 #1"
points: null
language: "en"
topics:
  - "proof-methods"
  - "inference-rules"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 421)"
rubric_files: []
has_diagram: false
---

## Problem

1. Prove that the program segment

```
y := 1
z := x + y
```

is correct with respect to the initial assertion $x = 0$ and the final assertion $z = 1$.

## Hint

Track the assertions through the two assignments, using the composition rule.

## Solution

Let $p$ be $x = 0$.

- After $y := 1$ we have $q$: $x = 0 \wedge y = 1$.
- After $z := x + y$ we have $r$: $z = x + y = 0 + 1 = 1$.

Formally, $p\{y := 1\}q$ holds because $q$ is $p$ with $y$ replaced by $1$, and $q\{z := x + y\}r$ holds because substituting $x + y$ for $z$ in $z = 1$ gives $x + y = 1$, which is implied by $q$ ($x = 0$ and $y = 1$). By the composition rule, $p\{\text{segment}\}r$. So the segment is correct with respect to the initial assertion $x = 0$ and the final assertion $z = 1$.
