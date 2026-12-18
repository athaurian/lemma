---
id: "calc1-notes-varberg-calculus-c0268-q235"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 66
question_label: "66"
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q235.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Oil is leaking at the rate of $V'(t) = 1-t/110$ from a storage tank that is initially full of $55$ gallons. How much leaks out during the first hour? During the tenth hour? How long until the entire tank is drained?

## Hint

Integrate over $[0,1]$, over $[9,10]$, and solve $\int_0^T V' = 55$.

## Solution

First hour:

$$\int_0^1\left(1-\frac{t}{110}\right)dt = 1-\frac{1}{220} = \boxed{\frac{219}{220}} \approx 0.995 \text{ gallons}.$$

Tenth hour:

$$\int_9^{10}\left(1-\frac{t}{110}\right)dt = 1-\frac{100-81}{220} = 1-\frac{19}{220} = \boxed{\frac{201}{220}} \approx 0.914 \text{ gallons}.$$

Drain time:

$$\int_0^T\left(1-\frac{t}{110}\right)dt = T-\frac{T^2}{220} = 55 \iff T^2-220T+12100 = 0 \iff (T-110)^2 = 0,$$

so $T = \boxed{110}$ hours.
