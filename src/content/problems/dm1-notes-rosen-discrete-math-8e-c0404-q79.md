---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q79"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 79
question_label: "5.5 #6"
points: null
language: "en"
topics:
  - "inference-rules"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 421)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Exercise 5
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 421

---

## Problem

6. Use the rule of inference developed in Exercise 5 to verify that the program

```
if x < 0 then
    y := −2|x|/x
else if x > 0 then
    y := 2|x|/x
else if x = 0 then
    y := 2
```

is correct with respect to the initial assertion T and the final assertion $y = 2$.

## Hint

In each branch, simplify using the sign of $x$: $|x| = -x$ when $x < 0$ and $|x| = x$ when $x > 0$.

## Solution

Apply the rule from Exercise 5 with $p$ = T and $q$ = $y = 2$.

- $c_1$: $x < 0$, $S_1$: $y := -2|x|/x$. Since $|x| = -x$, $y = -2(-x)/x = 2$. So $(T \wedge c_1)\{S_1\}q$ holds.
- $c_2$: $x > 0$, $S_2$: $y := 2|x|/x$. Since $|x| = x$, $y = 2x/x = 2$. So $(T \wedge \neg c_1 \wedge c_2)\{S_2\}q$ holds.
- $c_3$: $x = 0$, $S_3$: $y := 2$. So $(T \wedge \neg c_1 \wedge \neg c_2 \wedge c_3)\{S_3\}q$ holds.
- No condition holds only if $x \ge 0$, $x \le 0$, and $x \ne 0$, which is impossible. So $(T \wedge \neg c_1 \wedge \neg c_2 \wedge \neg c_3) \to q$ is vacuously true.

All premises of the rule hold, so the program is correct with respect to T and $y = 2$. Note that in the first two branches the division is by $x \ne 0$.
