---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q093"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 8
question_label: "8"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that a store offers gift certificates in denominations of 25 dollars and 40 dollars. Determine the possible total amounts you can form using these gift certificates. Prove your answer using strong induction.

## Hint

Work with multiples of 5: $25a + 40b = 5(5a + 8b)$. The amounts $5m$ with $m \ge 28$ are all possible, and $(5a+8b)$ is representable for $m = 0, 5, 8, 10, 13, 15, 16, 18, 20, 21, 23, 24, 25, 26$. Prove $m \ge 28$ by strong induction with step $m \to m+5$.

## Solution

**Answer.** A total is possible exactly when it is a multiple of $5$, say $5m$, with $m$ in
$$
\boxed{\{0, 5, 8, 10, 13, 15, 16, 18, 20, 21, 23, 24, 25, 26\} \cup \{m : m \ge 28\}}.
$$
In particular every multiple of \$5 from \$140 onward is possible.

**Reason.** $25a + 40b = 5(5a + 8b)$, so the possible totals are $5m$ where $m = 5a + 8b$. The listed small $m$ are $0$, $5$, $8$, $10 = 5+5$, $13 = 5+8$, $15$, $16 = 8+8$, $18 = 5+5+8$, $20$, $21$, $23 = 15+8$, $24$, $25$, $26 = 18+8$. The value $27$ and the unlisted values below $28$ ($1, 2, 3, 4, 6, 7, 9, 11, 12, 14, 17, 19, 22$) are not representable.

**Proof for $m \ge 28$ by strong induction.** $P(m)$: $m = 5a + 8b$. Basis: $28 = 5 \cdot 4 + 8$, $29 = 8 + 8 + 8 + 5$, $30 = 6 \cdot 5$, $31 = 15 + 8 + 8$, $32 = 4 \cdot 8$. Inductive step: assume $P(j)$ for $28 \le j \le k$ with $k \ge 32$. Then $k+1 = (k-4) + 5$ and $28 \le k-4 \le k$, so $k-4 = 5a + 8b$ by the inductive hypothesis, and $k+1 = 5(a+1) + 8b$. Hence $P(k+1)$ holds.

By strong induction every $m \ge 28$ is representable, so every multiple of \$5 at least \$140 can be formed with 25- and 40-dollar certificates.
