---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q82"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 82
question_label: "5.5 #9"
points: null
language: "en"
topics:
  - "proof-methods"
  - "inference-rules"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 421)"
rubric_files: []
has_diagram: false
references:
  - kind: example
    label: Example 5
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 420
    excerpt: 'EXAMPLE 5 We will outline how to verify the correctness of the program S for computing the product of two integers. procedure multiply(m, n: integers) { S1 { S2'

---

## Problem

9. Provide all the details in the proof of correctness given in Example 5.

## Hint

The program consists of four segments executed in order. Prove the correctness of each segment in turn and combine them with the composition rule.

## Solution

Example 5 verifies the program

```
procedure multiply(m, n: integers)
    if n < 0 then a := -n           (S1)
    else a := n
    k := 0                          (S2)
    x := 0
    while k < a                     (S3)
        x := x + m
        k := k + 1
    if n < 0 then product := -x     (S4)
    else product := x
    return product
```

with $p$: "$m$ and $n$ are integers" and $t$: "product $= mn$".

**$p\{S_1\}q$**, where $q$ is $p \wedge a = |n|$: if $n < 0$ then $a$ is assigned $-n = |n|$, otherwise $a$ is assigned $n = |n|$. Since $|n|$ is an integer, $p$ still holds.

**$q\{S_2\}r$**, where $r$ is $q \wedge k = 0 \wedge x = 0$: the assignments set $k$ and $x$ to $0$ and do not change $a$, $m$, $n$.

**$r\{S_3\}s$**, where $s$ is "$x = ma$ and $a = |n|$": let $P(k)$ be $x = mk \wedge k \le a$. $P(0)$ holds before the loop because $x = 0 = m \cdot 0$ and $0 \le a$. If $P(k)$ holds and $k < a$, the body sets $x = x + m = mk + m = m(k+1)$ and $k = k+1$, so $P(k+1)$ holds. So $P$ is a loop invariant. The loop terminates because $k$ increases by $1$ each pass and $k \le a$, and at termination $k = a$, hence $x = ma$. Together with $q$, this gives $s$.

**$s\{S_4\}t$**: if $n < 0$ then $a = -n$, so $x = ma = -mn$ and $S_4$ assigns $\text{product} = -x = mn$. If $n \ge 0$ then $a = n$, so $x = ma = mn$ and $S_4$ assigns $\text{product} = x = mn$. So $t$ holds.

By the composition rule, $p\{S\}t$, and all segments terminate (the loop at most $a$ times), so the program is correct.
