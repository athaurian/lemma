---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q059"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 59
question_label: "59"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $m$ is a positive integer. Use mathematical induction to prove that if $a$ and $b$ are integers with $a \equiv b \pmod{m}$, then $a^k \equiv b^k \pmod{m}$ whenever $k$ is a nonnegative integer.

## Hint

Basis $k = 0$: both sides are $1$. In the inductive step multiply the congruence for $k$ by $a \equiv b$.

## Solution

Let $P(k)$ be the statement $a^k \equiv b^k \pmod m$ for a nonnegative integer $k$, where $a \equiv b \pmod m$.

**Basis step ($k = 0$).** $a^0 = 1 = b^0$.

**Inductive step.** Assume $a^k \equiv b^k \pmod m$. Since $a \equiv b \pmod m$, multiplying the two congruences gives
$$a \cdot a^k \equiv b \cdot b^k \pmod m,$$
that is, $a^{k+1} \equiv b^{k+1} \pmod m$, which is $P(k+1)$.

**Conclusion.** By mathematical induction, $a^k \equiv b^k \pmod m$ for every nonnegative integer $k$.
