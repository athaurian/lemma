---
id: dm1-notes-rosen-discrete-math-8e-c0354-q090
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises
paper_slug: dm1-rosen-8e-c0354-s52
question_number: 5
question_label: '5'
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
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0354-q091
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q091
---

## Problem

a) Determine which amounts of postage can be formed using just 4-cent and 11-cent stamps.

b) Prove your answer to (a) using the principle of mathematical induction. Be sure to state explicitly your inductive hypothesis in the inductive step.

c) Prove your answer to (a) using strong induction. How does the inductive hypothesis in this proof differ from that in the inductive hypothesis for a proof using mathematical induction?

## Hint

The representable amounts below 30 are $0, 4, 8, 11, 12, 15, 16, 19, 20, 22, 23, 24, 26, 27, 28$, and every amount $\ge 30$ is representable because $30, 31, 32, 33$ are and adding 4 propagates. For (b) use the ordinary induction step $n \to n+4$.

## Solution

**a)** An amount is a nonnegative combination $4a + 11b$. The representable amounts are
$$\boxed{0, 4, 8, 11, 12, 15, 16, 19, 20, 22, 23, 24, 26, 27, 28, \text{ and every integer } n \ge 30}.$$
The amounts below $30$ are checked directly, and for $n \ge 30$ write $n = 30 + t$. If $t \equiv 0, 1, 2, 3 \pmod 4$ use respectively $30 = 4 \cdot 2 + 11 \cdot 2$, $31 = 4 \cdot 5 + 11$, $32 = 4 \cdot 8$, $33 = 11 \cdot 3$, and add $4$'s for the rest of $t$.

**b)** Prove by ordinary induction on $n \ge 30$ that $n$ is representable. Basis: $30 = 8 + 22$, $31 = 20 + 11$, $32 = 32$, $33 = 33$ as above. Inductive step: assume (inductive hypothesis) that $k \ge 33$ is representable, say $k = 4a + 11b$. Then $k+4 = 4(a+1) + 11b$ is representable. This proves the claim for all $n \ge 30$ by induction starting from the four basis values.

**c)** Strong induction: basis $P(30), P(31), P(32), P(33)$. Inductive hypothesis: assume $P(j)$ for all $30 \le j \le k$ with $k \ge 33$. To prove $P(k+1)$, note $k+1 = (k-3) + 4$ and $30 \le k-3 \le k$, so $k-3$ is representable by the inductive hypothesis, and adding a 4-cent stamp represents $k+1$. The strong inductive hypothesis assumes all values in an interval, while the ordinary one assumes only $P(k)$.
