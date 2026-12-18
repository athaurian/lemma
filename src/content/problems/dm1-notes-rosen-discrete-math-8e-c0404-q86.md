---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q86"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 86
question_label: "5.5 #13"
points: null
language: "en"
topics:
  - "proof-methods"
  - "inference-rules"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 421)"
rubric_files: []
has_diagram: false
references:
  - kind: section
    label: Section 4.3
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 294
    excerpt: 4.3 61. Devise an algorithm that, given the binary expansions of the integers a and b, determines whether a > b, a = b, or a < b. 62. How many bit operations does the comparison algorithm from Exercise 61 use when the larger of a and b has n bits in its binary expansion? 63. Estimate the complexity of Algorithm 1 for ﬁnding the base b expansion of an integer n in terms of the number of divisions used. ∗ 64. Show that Algorithm 5 uses O((log m)2 log n) bit operations to ﬁnd bn mod m. 65. Show that Algorithm 4 uses O(q log a) bit operations, assuming that a > d.

---

## Problem

13. Use a loop invariant to verify that the Euclidean algorithm (Algorithm 1 in Section 4.3) is partially correct with respect to the initial assertion "$a$ and $b$ are positive integers" and the final assertion "$x = \gcd(a,b)$."

## Hint

Use the invariant $\gcd(x,y) = \gcd(a,b) \wedge y \ge 0$.

## Solution

Algorithm 1 is

```
procedure gcd(a, b: positive integers)
    x := a
    y := b
    while y ≠ 0
        r := x mod y
        x := y
        y := r
    return x
```

Take the loop invariant $p$: $\gcd(x,y) = \gcd(a,b) \wedge y \ge 0$.

- **Initialization.** Before the loop, $x = a$ and $y = b$, so $\gcd(x,y) = \gcd(a,b)$ and $y = b > 0$.
- **Maintenance.** Suppose $p$ holds and $y \ne 0$. The body sets $r = x \bmod y$, then $x = y$ and $y = r$. The identity $\gcd(x, y) = \gcd(y, x \bmod y)$ (Lemma 1 of Section 4.3) gives $\gcd(x', y') = \gcd(y, x \bmod y) = \gcd(x,y) = \gcd(a,b)$. Also $y' = x \bmod y \ge 0$. So $p$ holds again.
- **Termination.** The loop stops when $y = 0$. Then $\gcd(x,y) = \gcd(x,0) = x$, so $x = \gcd(a,b)$, which is the final assertion.

The loop terminates because $y$ is replaced by $x \bmod y < y$. Hence the algorithm is partially correct (indeed correct) with respect to the given assertions.
