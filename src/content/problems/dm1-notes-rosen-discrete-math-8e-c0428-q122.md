---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q122"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 44
question_label: "6.2 Exercise 44"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q122.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 451)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Exercise 43
    id: dm1-notes-rosen-discrete-math-8e-c0428-q121

---

## Problem

Is the statement in Exercise 43 true if 24 is replaced by

a) 2?

b) 23?

c) 25?

d) 30?

## Hint

Generalize the prefix-sum argument. A period with exactly $k$ matches exists unless one can choose 76 prefix sums in $[0, 125]$ with no two differing by $k$. For $k = 2, 23, 25, 30$ one can show such a choice is impossible by splitting $[0,125]$ into residue classes modulo $k$.

## Solution

Yes in all four cases. Let $a_0 < a_1 < \cdots < a_{75}$ be the prefix sums, so they are 76 integers in $[0, 125]$. A period with exactly $k$ matches exists iff two of them differ by $k$.

Split $\{0, \ldots, 125\}$ into residue classes modulo $k$. In each class $r, r+k, r+2k, \ldots$ two chosen values differ by $k$ exactly when they are adjacent, so at most $\lceil \ell/2 \rceil$ values can be taken from a class of length $\ell$. The resulting maximum totals are:
- $k = 2$: $32 + 32 = 64 < 76$;
- $k = 23$: $12 \cdot 3 + 11 \cdot 3 = 69 < 76$;
- $k = 25$: $1 \cdot 3 + 24 \cdot 3 = 75 < 76$;
- $k = 30$: $6 \cdot 3 + 24 \cdot 2 = 66 < 76$.

Since 76 values cannot be chosen without a difference $k$, a period of exactly $k$ matches always exists. (For $k = 25$ the bound is tight, and for larger $k$, such as $k = 50$, it fails.)
