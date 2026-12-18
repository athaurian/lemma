---
id: "calc1-notes-varberg-calculus-c0268-q133"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q133.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 294 / book p. 289)"
---

## Problem

Find the interval(s) on which the graph of $y = f(x)$, $x \ge 0$, is (a) increasing, and (b) concave up.

$$f(x) = \int_0^x\frac{1+t}{1+t^2}\,dt$$

## Hint

$f'(x) = \frac{1+x}{1+x^2}$ and $f''(x)$ is the derivative of that quotient.

## Solution

$$f'(x) = \frac{1+x}{1+x^2} > 0 \text{ for } x \ge 0,$$

so $f$ is increasing on $\boxed{[0,\infty)}$. For concavity,

$$f''(x) = \frac{(1+x^2)-(1+x)(2x)}{\left(1+x^2\right)^2} = \frac{1-2x-x^2}{\left(1+x^2\right)^2}.$$

The numerator is positive exactly when $x < \sqrt{2}-1$. Therefore $f$ is concave up on $\boxed{\left(0,\sqrt{2}-1\right)}$ and concave down on $\left(\sqrt{2}-1,\infty\right)$.
