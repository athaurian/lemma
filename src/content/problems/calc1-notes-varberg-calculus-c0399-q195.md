---
id: "calc1-notes-varberg-calculus-c0399-q195"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.8"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-8"
question_number: 28
question_label: "28"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q195.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 424)"
rubric_files: []
has_diagram: false
---

## Problem

Apply the Improved Euler Method to the equation $y^{\prime} = y$, $y(0) = 1$, with $h = 0.2$, $0.1$, $0.05$, $0.01$, $0.005$ to approximate the solution on the interval $[0,1]$. (Note that the exact solution is $y = e^x$, so $y(1) = e$.) Compute the error in approximating $y(1)$ and fill in the table. For the Improved Euler Method, is the error proportional to $h$, $h^2$, or some other power of $h$?

## Hint

The Improved Euler step is $y_{n+1} = y_n + \frac{h}{2}(y_n + (y_n+hy_n)) = y_n\left(1+h+\frac{h^2}{2}\right)$, so after $N = 1/h$ steps $y_N = \left(1+h+\frac{h^2}{2}\right)^{1/h}$.

## Solution

$$
y_N = \left(1+h+\frac{h^2}{2}\right)^{1/h}
$$

$$
\begin{array}{c|ccccc}
h & 0.2 & 0.1 & 0.05 & 0.01 & 0.005\\ \hline
y_N & 2.70271 & 2.71408 & 2.71725 & 2.71825 & 2.71827\\
\text{error} & 0.01557 & 0.00420 & 0.00103 & 0.00003 & 0.00001
\end{array}
$$

Halving $h$ cuts the error by about a factor of 4, so the error is proportional to $\boxed{h^2}$.
