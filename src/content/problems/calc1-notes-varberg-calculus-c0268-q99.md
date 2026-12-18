---
id: "calc1-notes-varberg-calculus-c0268-q99"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
---

## Problem

Show that $\int_a^b x\,dx = \frac12\left(b^2-a^2\right)$ by completing the following argument. For the partition $a = x_0 < x_1 < \dots < x_n = b$, choose $\bar{x}_i = \frac12\left(x_{i-1}+x_i\right)$. Then

$$R_P = \sum_{i=1}^{n}\bar{x}_i\Delta x_i = \frac12\sum_{i=1}^{n}\left(x_i+x_{i-1}\right)\left(x_i-x_{i-1}\right).$$

Now simplify $R_P$ (collapsing sum) and take a limit.

## Hint

Each term of the sum is a difference of squares.

## Solution

Since $\left(x_i+x_{i-1}\right)\left(x_i-x_{i-1}\right) = x_i^2-x_{i-1}^2$,

$$R_P = \frac12\sum_{i=1}^{n}\left(x_i^2-x_{i-1}^2\right) = \frac12\left(b^2-a^2\right),$$

because the sum telescopes. The value does not depend on the partition, so as $\|P\| \to 0$,

$$\int_a^b x\,dx = \frac12\left(b^2-a^2\right).$$

## Rubric Notes

Official answer key: $\frac12\left(b^2-a^2\right)$.
