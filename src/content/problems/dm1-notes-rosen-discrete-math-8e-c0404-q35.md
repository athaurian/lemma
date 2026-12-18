---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q35"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 35
question_label: "5.4 #17"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

17. Describe a recursive algorithm for multiplying two nonnegative integers $x$ and $y$ based on the fact that $xy = 2(x \cdot (y/2))$ when $y$ is even and $xy = 2(x \cdot \lfloor y/2 \rfloor) + x$ when $y$ is odd, together with the initial condition $xy = 0$ when $y = 0$.

## Hint

Recurse on $y$, halving it, and double the result.

## Solution

```
procedure multiply(x, y: nonnegative integers)
    if y = 0 then return 0
    else if y is even then
        return 2 * multiply(x, y / 2)
    else
        return 2 * multiply(x, (y - 1) / 2) + x
```

When $y$ is even, $xy = 2(x(y/2))$, and when $y$ is odd, $xy = 2(x\lfloor y/2 \rfloor) + x$. Each recursive call has a smaller second argument ($y/2$ or $(y-1)/2$ is less than $y$ for $y \ge 1$), so the recursion terminates at $y = 0$, where the product is $0$.
