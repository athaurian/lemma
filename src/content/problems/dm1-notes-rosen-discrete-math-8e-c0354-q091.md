---
id: dm1-notes-rosen-discrete-math-8e-c0354-q091
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises
paper_slug: dm1-rosen-8e-c0354-s52
question_number: 6
question_label: '6'
points: null
language: en
topics:
- strong-induction
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 363)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q090
---

## Problem

a) Determine which amounts of postage can be formed using just 3-cent and 10-cent stamps.

b) Prove your answer to (a) using the principle of mathematical induction. Be sure to state explicitly your inductive hypothesis in the inductive step.

c) Prove your answer to (a) using strong induction. How does the inductive hypothesis in this proof differ from that in the inductive hypothesis for a proof using mathematical induction?

## Hint

Representable amounts are $0, 3, 6, 9, 10, 12, 13, 15, 16, \text{ and every } n \ge 18$. For the ordinary induction, step from $n$ to $n+3$.

## Solution

**a)** An amount is $3a + 10b$. The representable amounts are
$$\boxed{0, 3, 6, 9, 10, 12, 13, 15, 16, \text{ and every integer } n \ge 18}.$$
Indeed $18 = 3 \cdot 6$, $19 = 10 + 9$, $20 = 10 + 10$, and adding $3$'s covers all larger values. The values $1, 2, 4, 5, 7, 8, 11, 14, 17$ are not representable (checking $b = 0, 1$ only).

**b)** Prove by ordinary induction: basis $18, 19, 20$ are representable. Inductive hypothesis: assume $k \ge 20$ is representable. Then $k + 3$ is representable by adding a 3-cent stamp. Hence all $n \ge 18$ are representable.

**c)** Strong induction: basis $P(18), P(19), P(20)$. Inductive hypothesis: $P(j)$ for all $18 \le j \le k$, $k \ge 20$. To prove $P(k+1)$: $k+1 = (k-2) + 3$ and $18 \le k-2 \le k$, so $k-2$ is representable by the strong inductive hypothesis and adding a 3-cent stamp represents $k+1$. The strong hypothesis assumes the whole interval, while the ordinary one assumes only the single case $P(k)$.
