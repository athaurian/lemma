---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q33"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 33
question_label: "5.4 #15"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 414)"
rubric_files: []
has_diagram: false
---

## Problem

15. Devise a recursive algorithm for computing the greatest common divisor of two nonnegative integers $a$ and $b$ with $a < b$ using the fact that $\gcd(a,b) = \gcd(a, b-a)$.

## Hint

Keep the invariant $a < b$ by swapping the pair after subtracting, and stop when $a = 0$ or when the two numbers become equal.

## Solution

```
procedure gcd_sub(a, b: nonnegative integers)
    {a < b is assumed to hold}
    if a = 0 then return b
    else if a = b - a then return a
    else if a < b - a then return gcd_sub(a, b - a)
    else return gcd_sub(b - a, a)
```

Justification: $\gcd(a,b) = \gcd(a, b-a)$ by the problem statement. If $a = b - a$ then $b = 2a$ and the gcd is $a$. Otherwise the call is made with the pair $(a, b-a)$ reordered so that the first argument is still smaller than the second, which preserves the precondition. Each call decreases $b$, so the recursion terminates.
