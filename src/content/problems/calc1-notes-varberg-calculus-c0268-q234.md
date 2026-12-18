---
id: "calc1-notes-varberg-calculus-c0268-q234"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 65
question_label: "65"
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)"
---

## Problem

Water leaks out of a $200$-gallon storage tank (initially full) at the rate $V'(t) = 20-t$, where $t$ is measured in hours and $V$ in gallons. How much water leaked out between $10$ and $20$ hours? How long will it take the tank to drain completely?

## Hint

The amount leaked is $\int V'$, and the tank is empty when the leaked amount equals $200$ gallons.

## Solution

Between $t = 10$ and $t = 20$:

$$\int_{10}^{20}(20-t)\,dt = \left[20t-\frac{t^2}{2}\right]_{10}^{20} = 200-150 = \boxed{50} \text{ gallons}.$$

The tank drains completely when the leaked amount reaches $200$:

$$\int_0^{T}(20-t)\,dt = 20T-\frac{T^2}{2} = 200 \iff T^2-40T+400 = 0 \iff (T-20)^2 = 0,$$

so $T = \boxed{20}$ hours.

## Rubric Notes

Official answer key: $50$ gallons, $20$ hours.
