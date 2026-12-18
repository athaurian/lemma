---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q057"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 57
question_label: "57"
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

(Requires calculus) Use mathematical induction to prove that the derivative of $f(x) = x^n$ equals $nx^{n-1}$ whenever $n$ is a positive integer. (For the inductive step, use the product rule for derivatives.)

## Hint

Basis $n = 1$. For the inductive step write $x^{k+1} = x \cdot x^k$ and apply the product rule.

## Solution

Let $P(n)$ be the statement $\frac{d}{dx} x^n = n x^{n-1}$ for a positive integer $n$.

**Basis step ($n = 1$).** $\frac{d}{dx} x = 1 = 1 \cdot x^0$.

**Inductive step.** Assume $\frac{d}{dx} x^k = k x^{k-1}$. By the product rule,
$$\frac{d}{dx} x^{k+1} = \frac{d}{dx}(x \cdot x^k) = x^k + x \cdot k x^{k-1} = x^k + k x^k = (k+1)x^k,$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, the power rule holds for every positive integer exponent.
