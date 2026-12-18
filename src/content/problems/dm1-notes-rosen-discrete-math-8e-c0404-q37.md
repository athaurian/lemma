---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q37"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 37
question_label: "5.4 #19"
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

19. Prove that Algorithm 3 for computing $\gcd(a,b)$ when $a$ and $b$ are positive integers with $a < b$ is correct.

## Hint

Use strong induction on $a$. The key facts are $\gcd(a,b) = \gcd(b \bmod a, a)$ and $b \bmod a < a$.

## Solution

Algorithm 3 is

```
procedure gcd(a, b: nonnegative integers with a < b)
    if a = 0 then return b
    else return gcd(b mod a, a)
```

Claim: for all $a \ge 0$ and all $b > a$, the algorithm terminates and returns $\gcd(a,b)$. Prove this by strong induction on $a$.

**Basis step.** $a = 0$: the algorithm returns $b$, and $\gcd(0,b) = b$ for $b > 0$.

**Inductive step.** Let $a > 0$ and $b > a$, and assume the claim holds for every first argument $a' $ with $a' < a$. The algorithm returns $\gcd(b \bmod a, a)$. Now $b \bmod a < a$, and the second argument is $a > b \bmod a$, so the precondition holds for the recursive call. By the inductive hypothesis it returns $\gcd(b \bmod a, a)$, which equals $\gcd(a, b)$ by the identity $\gcd(a,b) = \gcd(b \bmod a, a)$ (Lemma 1 of Section 4.3).

By strong induction the algorithm is correct.
