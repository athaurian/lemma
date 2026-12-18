---
id: "calc1-notes-varberg-calculus-c0329-q150"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 22
question_label: "6.5 Exercise 22"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q150.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

According to Coulomb's Law, two like electrical charges repel each other with a force that is inversely proportional to the square of the distance between them. If the force of repulsion is $10$ dynes ($1$ dyne $= 10^{-5}$ newton) when they are $2$ centimeters apart, find the work done in bringing the charges from $5$ centimeters apart to $1$ centimeter apart.

## Hint

$F = k/r^2$ with $k = 10\cdot 2^2 = 40$ dyne$\cdot$cm$^2$; $W = \int_1^5 F\,dr$.

## Solution

$F = k/r^2$ and $10 = k/4$, so $k = 40$. Moving from $5$ cm to $1$ cm, the external agent pushes against the repulsion, so
$$W = \int_1^5 \frac{40}{r^2}\,dr = 40\left[-\frac1r\right]_1^5 = 40\left(1 - \frac15\right) = \boxed{32} \text{ ergs} = 3.2\times 10^{-6} \text{ J}.$$
