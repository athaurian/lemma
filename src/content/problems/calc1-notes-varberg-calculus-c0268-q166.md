---
id: "calc1-notes-varberg-calculus-c0268-q166"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 61
question_label: "61"
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 296 / book p. 291)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
---

## Problem

The velocity of an object is $v(t) = 2-|t-2|$. Assuming that the object is at the origin at time $0$, find a formula for its position at time $t$. (Hint: You will have to consider separately the intervals $0 \le t \le 2$, and $t > 2$.) When, if ever, does the object return to the origin?

## Hint

Split the velocity at $t = 2$ and integrate each piece.

## Solution

For $0 \le t \le 2$, $v(t) = t$, so $s(t) = \boxed{\frac{t^2}{2}}$.

For $t > 2$, $v(t) = 4-t$, so

$$s(t) = 2+\int_2^t (4-\tau)\,d\tau = 2+\left[4\tau-\frac{\tau^2}{2}\right]_2^t = \boxed{-4+4t-\frac{t^2}{2}}.$$

The object returns to the origin when $-4+4t-\frac{t^2}{2} = 0$, that is $t^2-8t+8 = 0$. The roots are $4 \pm 2\sqrt2$, and the one beyond $t = 2$ is

$$t = \boxed{4+2\sqrt2} \approx 6.83.$$

## Rubric Notes

Official answer key: $s(t) = \frac{t^2}{2}$ for $0 \le t \le 2$ and $-4+4t-\frac{t^2}{2}$ for $t > 2$, returning to the origin at $t = 4+2\sqrt2 \approx 6.83$.
