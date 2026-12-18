---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q092"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 7
question_label: "7"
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

Which amounts of money can be formed using just two-dollar bills and five-dollar bills? Prove your answer using strong induction.

## Hint

Every even amount is $2a$, every odd amount $\ge 5$ is $5 + 2a$, so all amounts except $1$ and $3$ are possible. Prove by strong induction with basis $0, 2, 4, 5$ and step $n \to n+2$.

## Solution

**Answer.** Every nonnegative amount except \$1 and \$3 can be formed.

Indeed, even amounts $2a$ use only two-dollar bills, and odd amounts $n = 5 + 2a$ with $n \ge 5$ use one five-dollar bill plus two-dollar bills. The amounts $1$ and $3$ are clearly impossible.

**Proof by strong induction.** Let $P(n)$ be the statement that $n$ dollars can be formed. Basis: $P(0)$, $P(2)$ (two-dollar bill), $P(4)$ (two bills), $P(5)$ (five-dollar bill). Inductive step: assume $P(j)$ for all $0 \le j \le k$ with $k \ge 5$. To form $k+1$: since $k+1 - 2 = k-1 \ge 0$ and $k-1 \le k$, $P(k-1)$ holds, so add one two-dollar bill to the representation of $k-1$ to form $k+1$. Hence $P(k+1)$ holds and, by strong induction, every $n \ge 0$ except $1$ and $3$ can be formed.
