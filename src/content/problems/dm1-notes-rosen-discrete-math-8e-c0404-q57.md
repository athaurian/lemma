---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q57"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 57
question_label: "5.4 #39"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Exercise 37
    id: dm1-notes-rosen-discrete-math-8e-c0404-q55

---

## Problem

39. Prove that the recursive algorithm for finding the reversal of a bit string that you gave in Exercise 37 is correct.

## Hint

Use structural induction on the length of $w$. The reversal of $w = ux$ (where $x$ is the last symbol) is $x u^R$.

## Solution

The algorithm from Exercise 37 is

```
procedure reverse(w: bit string)
    n := length(w)
    if n <= 1 then return w
    else return substr(w, n, n) , reverse(substr(w, 1, n - 1))
```

Prove by induction on $n = \text{length}(w)$ that `reverse(w)` returns $w^R$.

**Basis step.** $n \le 1$: a string of length 0 or 1 equals its own reversal, and the algorithm returns $w$.

**Inductive step.** Let $n > 1$ and write $w = ux$, where $x$ is the last symbol and $u$ has length $n-1$. By definition of reversal, $w^R = x\,u^R$. The algorithm returns
$$x \cdot \text{reverse}(u) = x \cdot u^R$$
by the inductive hypothesis, which is exactly $w^R$.

By mathematical induction the algorithm is correct for every bit string.
