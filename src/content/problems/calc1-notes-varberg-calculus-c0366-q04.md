---
id: "calc1-notes-varberg-calculus-c0366-q04"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 4
question_label: "6.6 Exercise 4"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q04.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 361)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 3
    id: calc1-notes-varberg-calculus-c0366-q03

---

## Problem

Do Problem 3 if $\delta(x) = 1 + x^3$.

## Hint

Same center-of-mass formula, with the new density $\delta(x) = 1 + x^3$ on $[0,7]$.

## Solution

Now
$$m = \int_0^7 (1 + x^3)\,dx = 7 + \frac{7^4}{4} = 7 + \frac{2401}{4} = \frac{2429}{4},$$
$$M = \int_0^7 x(1 + x^3)\,dx = \frac{7^2}{2} + \frac{7^5}{5} = \frac{49}{2} + \frac{16807}{5} = \frac{245 + 33614}{10} = \frac{33859}{10}.$$
Hence
$$\bar{x} = \frac{M}{m} = \frac{33859/10}{2429/4} = \frac{33859\cdot 4}{24290} = \boxed{\frac{9674}{1735}} \approx 5.576.$$
Because the density grows like $x^3$, the center of mass is much closer to the heavy end than in Problem 3.
