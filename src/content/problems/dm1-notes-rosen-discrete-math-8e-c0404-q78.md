---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q78"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 78
question_label: "5.5 #5 (∗)"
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
---

## Problem

∗5. Devise a rule of inference for verification of partial correctness of statements of the form

```
if condition1 then
    S1
else if condition2 then
    S2
    ⋮
else
    Sn
```

where $S_1, S_2, \dots, S_n$ are blocks.

## Hint

In the $i$th branch, conditions $1, \dots, i-1$ have failed and condition $i$ holds. Also handle the case where every condition fails.

## Solution

The rule is

$$\begin{aligned} &(p \wedge c_1)\{S_1\}q \\ &(p \wedge \neg c_1 \wedge c_2)\{S_2\}q \\ &\quad \vdots \\ &(p \wedge \neg c_1 \wedge \dots \wedge \neg c_{n-1} \wedge c_n)\{S_n\}q \\ &(p \wedge \neg c_1 \wedge \dots \wedge \neg c_n) \to q \\ \hline \therefore\ & p\{\text{if } c_1 \text{ then } S_1 \text{ else if } c_2 \text{ then } S_2 \dots \text{ else } S_n\}q \end{aligned}$$

Justification: if $p$ holds and the program terminates, exactly one branch executes. If condition $i$ is the first true condition, the $i$th premise guarantees $q$ after $S_i$. If no condition is true, the final implication guarantees $q$. So $q$ holds in every case, which is partial correctness.
