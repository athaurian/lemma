---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q81"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 81
question_label: "5.5 #8 (∗)"
points: null
language: "en"
topics:
  - "proof-methods"
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 421)"
rubric_files: []
has_diagram: false
references:
  - kind: section
    label: Section 5.4
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 404
    excerpt: 5.4 Exercises 62–64 deal with iterations of the logarithm function. Let log n denote the logarithm of n to the base 2, as usual. The function log(k) n is deﬁned recursively by ⎧n if k = 0 ⎪ (k−1) ⎪ log(log n) if log(k−1) n is deﬁned log(k) n = ⎨ and positive ⎪ ⎪undeﬁned otherwise. ⎩ The iterated logarithm is the function log∗ n whose value at n is the smallest nonnegative integer k such that log(k) n ≤ 1. 62. Find these values. a) log(2) 16

---

## Problem

∗8. Prove that the iterative program for finding $f_n$ given in Section 5.4 is correct.

## Hint

Show that after $k$ passes of the loop, $x = f_k$ and $y = f_{k+1}$.

## Solution

Algorithm 8 is

```
procedure iterative fibonacci(n: nonnegative integer)
    if n = 0 then return 0
    else
        x := 0
        y := 1
        for i := 1 to n - 1
            z := x + y
            x := y
            y := z
        return y
```

The loop invariant after $k$ passes is $p(k)$: $x = f_k$ and $y = f_{k+1}$.

- **Initialization.** Before any pass, $k = 0$, $x = 0 = f_0$ and $y = 1 = f_1$. So $p(0)$ holds.
- **Maintenance.** Suppose $p(k)$ holds. The pass computes $z = x + y = f_k + f_{k+1} = f_{k+2}$, then sets $x = f_{k+1}$ and $y = f_{k+2}$. So $p(k+1)$ holds.
- **Termination.** After $n-1$ passes, $y = f_n$, and that is the value returned. For $n = 0$ the program returns $0 = f_0$ directly.

By induction on $k$, the invariant holds for every pass, so the algorithm returns $f_n$.
