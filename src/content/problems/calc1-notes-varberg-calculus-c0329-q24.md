---
id: "calc1-notes-varberg-calculus-c0329-q24"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 34
question_label: "6.1 Exercise 34"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q24.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 333)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 33
    id: calc1-notes-varberg-calculus-c0329-q23

---

## Problem

Follow the directions of Problem 33 if $v(t) = \frac{1}{2} + \sin 2t$ and the interval is $0 \le t \le \frac{3\pi}{2}$.

## Hint

Split at the zeros of $v$ in the interval, $t = \frac{7\pi}{12}$ and $t = \frac{11\pi}{12}$.

## Solution

With $s(t) = \frac{t}{2} - \frac{\cos 2t}{2}$:
$$
s(0) = -\frac12,\quad s\left(\frac{7\pi}{12}\right) = \frac{7\pi}{24} + \frac{\sqrt3}{4},\quad
s\left(\frac{11\pi}{12}\right) = \frac{11\pi}{24} - \frac{\sqrt3}{4},\quad s\left(\frac{3\pi}{2}\right) = \frac{3\pi}{4} + \frac12.
$$

Displacement:
$$
s\left(\frac{3\pi}{2}\right) - s(0) = \boxed{1 + \frac{3\pi}{4}} \approx 3.356.
$$

Total distance, splitting where $v = 0$:
$$
\left(s\left(\tfrac{7\pi}{12}\right) - s(0)\right) + \left(s\left(\tfrac{7\pi}{12}\right) - s\left(\tfrac{11\pi}{12}\right)\right) + \left(s\left(\tfrac{3\pi}{2}\right) - s\left(\tfrac{11\pi}{12}\right)\right)
= \boxed{1 + \frac{5\pi}{12} + \sqrt3} \approx 4.041.
$$
