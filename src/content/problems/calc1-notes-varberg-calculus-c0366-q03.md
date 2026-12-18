---
id: "calc1-notes-varberg-calculus-c0366-q03"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 3
question_label: "6.6 Exercise 3"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q03.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 361)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A straight wire 7 units long has density $\delta(x) = \sqrt{x}$ at a point $x$ units from one end. Find the distance from this end to the center of mass.

## Hint

For a wire on $[0,7]$ with density $\delta$, $\bar{x} = \int_0^7 x\,\delta(x)\,dx \big/ \int_0^7 \delta(x)\,dx$.

## Solution

The mass and moment are
$$m = \int_0^7 \sqrt{x}\,dx = \left[\frac{2}{3}x^{3/2}\right]_0^7 = \frac{2}{3}\cdot 7\sqrt{7},$$
$$M = \int_0^7 x\sqrt{x}\,dx = \int_0^7 x^{3/2}\,dx = \left[\frac{2}{5}x^{5/2}\right]_0^7 = \frac{2}{5}\cdot 49\sqrt{7}.$$
Therefore
$$\bar{x} = \frac{M}{m} = \frac{(2/5)\cdot 49\sqrt{7}}{(2/3)\cdot 7\sqrt{7}} = \frac{49}{5}\cdot\frac{3}{7} = \frac{21}{5} = 4.2.$$
The center of mass is $\boxed{21/5}$ units from the end where $x = 0$ (and $14/5$ units from the other end, since the wire is heavier toward $x = 7$).
