---
id: "calc1-notes-varberg-calculus-c0366-q99"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Concepts Test"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 20
question_label: "6.8 Concepts Test 20"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider a wire with density $\delta(x)$, $0 \le x \le a$ and a random variable with PDF $f(x)$, $0 \le x \le a$. If $\delta(x) = f(x)$ for all $x$ in $[0,a]$, then the center of mass of the wire will equal the expected value of the random variable.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Both are $\frac{\int_0^a x\,u(x)\,dx}{\int_0^a u(x)\,dx}$ with $u = \delta = f$.

## Solution

**True.** The center of mass of the wire is
$$\bar{x} = \frac{\int_0^a x\delta(x)\,dx}{\int_0^a \delta(x)\,dx},$$
and the expected value is
$$E(X) = \int_0^a xf(x)\,dx.$$
With $\delta = f$ and $\int_0^a f = 1$, both equal $\int_0^a xf(x)\,dx$.
