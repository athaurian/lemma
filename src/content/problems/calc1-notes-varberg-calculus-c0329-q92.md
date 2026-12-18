---
id: "calc1-notes-varberg-calculus-c0329-q92"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.3 - Volumes of Solids of Revolution: Shells"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 24
question_label: "6.3 Exercise 24"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q92.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 346)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 10
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 346

---

## Problem

Suppose that we know the formula $S = 4\pi r^2$ for the surface area of a sphere, but do not know the corresponding formula for its volume $V$. Obtain this formula by slicing the solid sphere into thin concentric spherical shells (Figure 10). Hint: The volume $\Delta V$ of a thin spherical shell of outer radius $x$ is $\Delta V \approx 4\pi x^2\,\Delta x$.

## Hint

Add the shell volumes from $x = 0$ to $x = r$.

## Solution

A shell of outer radius $x$ and thickness $\Delta x$ has volume approximately its surface area times thickness, $\Delta V \approx 4\pi x^2\,\Delta x$. Summing and passing to the limit,
$$V = \int_0^r 4\pi x^2\,dx = 4\pi\left[\frac{x^3}{3}\right]_0^r = \boxed{\frac{4}{3}\pi r^3},$$
which is the familiar formula.
