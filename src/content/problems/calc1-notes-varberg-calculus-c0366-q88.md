---
id: "calc1-notes-varberg-calculus-c0366-q88"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Concepts Test"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 9
question_label: "6.8 Concepts Test 9"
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

Any smooth curve in the plane that lies entirely within the unit circle will have finite length.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

A smooth curve on a closed parameter interval has continuous (hence bounded) speed, so its length integral is finite.

## Solution

**True.** A smooth curve is given by a parametrization $(x(t), y(t))$ with continuous derivatives on a closed interval $[a,b]$. Its speed $\sqrt{x'(t)^2+y'(t)^2}$ is continuous on the closed interval, hence bounded by some $M$. Then
$$L = \int_a^b \sqrt{x'(t)^2+y'(t)^2}\,dt \le M(b-a) < \infty.$$
Containment in the unit circle is irrelevant for finiteness, but it does keep the curve bounded.
