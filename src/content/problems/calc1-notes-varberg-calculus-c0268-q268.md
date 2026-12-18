---
id: calc1-notes-varberg-calculus-c0268-q268
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.5
paper_slug: calc1-notes-varberg-calculus-c0268-ps55
question_number: 17
question_label: '17'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 311 / book p. 306)
duplicate_of: calc1-notes-varberg-calculus-c0268-q270
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q270
- calc1-notes-varberg-calculus-c0268-q266
- calc1-notes-varberg-calculus-c0268-q271
- calc1-notes-varberg-calculus-c0268-q269
- calc1-notes-varberg-calculus-c0268-q267
---

## Problem

Find all values of $c$ that satisfy the Mean Value Theorem for Integrals on the given interval.

$$f(x) = 1-x^2,\quad [-4,3]$$

## Hint

Compute the average value first, then solve $1-c^2 = \bar{f}$.

## Solution

$$\frac{1}{7}\int_{-4}^{3}\left(1-x^2\right)dx = \frac17\left[x-\frac{x^3}{3}\right]_{-4}^{3} = \frac17\left(-6-\left(-4+\frac{64}{3}\right)\right) = -\frac{10}{3}.$$

Solving $1-c^2 = -\frac{10}{3}$ gives $c^2 = \frac{13}{3}$, so $\boxed{c = \pm\sqrt{\frac{13}{3}}} \approx \pm 2.08$, both in $(-4,3)$.
