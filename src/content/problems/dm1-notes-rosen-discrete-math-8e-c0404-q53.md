---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q53"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 53
question_label: "5.4 #35"
points: null
language: "en"
topics:
  - "functions-and-sequences"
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

35. Give iterative and recursive algorithms for finding the $n$th term of the sequence defined by $a_0 = 1$, $a_1 = 3$, $a_2 = 5$, and $a_n = a_{n-1} \cdot a_{n-2}^2 \cdot a_{n-3}^3$. Which is more efficient?

## Hint

For the recursive version use the recurrence directly with basis cases $n < 3$. For the iterative version keep three consecutive terms and slide the window.

## Solution

Recursive:

```
procedure r(n: nonnegative integer)
    if n < 3 then return 2n + 1
    else return r(n - 1) * (r(n - 2))^2 * (r(n - 3))^3
```

Iterative:

```
procedure i(n: nonnegative integer)
    if n = 0 then return 1
    else if n = 1 then return 3
    else
        x := 1        // a_0
        y := 3        // a_1
        z := 5        // a_2
        for j := 1 to n - 2
            w := z * y^2 * x^3
            x := y
            y := z
            z := w
        return z
```

The iterative version is more efficient. The recursion recomputes the same terms exponentially often, while the iteration computes each term once with a constant number of operations per term.
