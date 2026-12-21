---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q95"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 95
question_label: "6.1 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "true"
  - "false"
  - "true"
  - "true"
  - "false"
  - "true"
  - "false"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 365 / book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(g) determine whether the statement is true or false, and justify your answer.

a. The dot product on $R^2$ is an example of a weighted inner product.

b. The inner product of two vectors cannot be a negative real number.

c. $\langle u, v+w\rangle = \langle v, u\rangle + \langle w, u\rangle$.

d. $\langle ku, kv\rangle = k^2\langle u, v\rangle$.

e. If $\langle u, v\rangle = 0$, then $u = 0$ or $v = 0$.

f. If $\|v\|^2 = 0$, then $v = 0$.

g. If $A$ is an $n \times n$ matrix, then $\langle u, v\rangle = Au\cdot Av$ defines an inner product on $R^n$.

## Hint

Check each statement against the axioms, and look for counterexamples.

## Solution

a. True. It is the weighted inner product with $w_1 = w_2 = 1$.

b. False. For $u = (1,0)$ and $v = (-1,0)$, $\langle u,v\rangle = -1 < 0$.

c. True. $\langle u,v+w\rangle = \langle v+w,u\rangle = \langle v,u\rangle+\langle w,u\rangle$.

d. True (in a real inner product space). $\langle ku,kv\rangle = k\langle u,kv\rangle = k^2\langle u,v\rangle$.

e. False. In $R^2$, $u = (1,0)$ and $v = (0,1)$ are nonzero but $\langle u,v\rangle = 0$.

f. True. $\|v\|^2 = \langle v,v\rangle = 0$ forces $v = 0$ by the positivity axiom.

g. False. This defines an inner product only when $A$ is invertible. For $A = 0$, $\langle v,v\rangle = 0$ for every $v$.
