---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q035"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 35
question_label: "35*"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that $n^2 - 1$ is divisible by 8 whenever $n$ is an odd positive integer.

## Hint

Induct over the odd integers with step 2: from $k$ to $k+2$. Use $(k+2)^2 - 1 = (k^2 - 1) + 4(k+1)$ and the fact that $k+1$ is even.

## Solution

Let $P(n)$ be the statement $8 \mid n^2 - 1$ for an odd positive integer $n$. Induct over the odd integers, that is, prove $P(1)$ and $P(k) \to P(k+2)$ for odd $k$.

**Basis step ($n = 1$).** $1^2 - 1 = 0$ is divisible by 8.

**Inductive step.** Let $k$ be an odd positive integer and assume $8 \mid k^2 - 1$. Then
$$(k+2)^2 - 1 = k^2 + 4k + 3 = (k^2 - 1) + 4(k+1).$$
Because $k$ is odd, $k+1$ is even, so $4(k+1)$ is a multiple of 8. Together with the inductive hypothesis this shows $8 \mid (k+2)^2 - 1$.

**Conclusion.** Every odd positive integer is $1 + 2m$ for some $m \ge 0$, so by induction $8 \mid n^2 - 1$ for every odd positive integer $n$.
