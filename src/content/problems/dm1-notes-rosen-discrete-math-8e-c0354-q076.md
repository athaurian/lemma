---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q076"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 76
question_label: "76"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 354)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that we want to prove that
$$\frac12 \cdot \frac34 \cdots \frac{2n-1}{2n} < \frac{1}{\sqrt{3n}}$$
for all positive integers $n$.

a) Show that if we try to prove this inequality using mathematical induction, the basis step works, but the inductive step fails.

b) Show that mathematical induction can be used to prove the stronger inequality
$$\frac12 \cdot \frac34 \cdots \frac{2n-1}{2n} < \frac{1}{\sqrt{3n+1}}$$
for all integers $n$ greater than 1, which, together with a verification for the case where $n = 1$, establishes the weaker inequality we originally tried to prove using mathematical induction.

## Hint

In (a) the step would need $\frac{2k+1}{2k+2} < \sqrt{\frac{k}{k+1}}$, which fails at $k = 1$ since $\frac34 > \frac{1}{\sqrt2}$. In (b) square the needed inequality $(2k+1)^2(3k+4) \le (2k+2)^2(3k+1)$ and check the difference is $k$.

## Solution

**a)** The basis step $n = 1$ is $\frac12 < \frac{1}{\sqrt3}$, true. If the inductive hypothesis is $\prod_{j=1}^{k} \frac{2j-1}{2j} < \frac{1}{\sqrt{3k}}$, the inductive step would require
$$\frac{1}{\sqrt{3k}} \cdot \frac{2k+1}{2k+2} < \frac{1}{\sqrt{3(k+1)}}, \qquad \text{i.e.} \qquad \frac{2k+1}{2k+2} < \sqrt{\frac{k}{k+1}}.$$
For $k = 1$ this reads $\frac34 < \frac{1}{\sqrt2}$, which is false, so the inductive step fails.

**b)** Prove the stronger inequality for $n \ge 2$. Basis ($n = 2$): $\frac12 \cdot \frac34 = \frac38 < \frac{1}{\sqrt7}$. Inductive step: assume the product up to $k$ is $< \frac{1}{\sqrt{3k+1}}$. It suffices that
$$\frac{1}{\sqrt{3k+1}} \cdot \frac{2k+1}{2k+2} \le \frac{1}{\sqrt{3k+4}},$$
which after squaring and clearing denominators is
$$(2k+1)^2(3k+4) \le (2k+2)^2(3k+1).$$
The right side minus the left side is $(12k^3+28k^2+20k+4) - (12k^3+28k^2+19k+4) = k \ge 0$, so the step holds. For $n = 1$ the original inequality was verified directly, so the weaker inequality holds for all positive integers $n$.
