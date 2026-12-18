---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q115"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 30
question_label: "30"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references: []
has_diagram: false
has_illegible: false
---

## Problem

Find the flaw with the following "proof" that $a^n = 1$ for all nonnegative integers $n$, whenever $a$ is a nonzero real number.

**Basis Step:** $a^0 = 1$ is true by the definition of $a^0$.

**Inductive Step:** Assume that $a^j = 1$ for all nonnegative integers $j$ with $j \le k$. Then note that
$$
a^{k+1} = \frac{a^k \cdot a^k}{a^{k-1}} = \frac{1 \cdot 1}{1} = 1.

$$
## Hint

The expression $a^{k-1}$ is not covered by the inductive hypothesis when $k = 0$.

## Solution

The flaw is the use of $a^{k-1}$ in the inductive step when $k = 0$: $a^{-1}$ is not of the form $a^j$ with $j$ a nonnegative integer, so the inductive hypothesis (which concerns $j \ge 0$) says nothing about it. The identity $a^{k+1} = a^k a^k / a^{k-1}$ is also only valid when $a^{k-1}$ is defined and nonzero. Thus the step from $k = 0$ to $n = 1$ fails, and indeed $a^1 = a \neq 1$ in general.
