---
id: "calc1-notes-varberg-calculus-c0329-q89"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.3 - Volumes of Solids of Revolution: Shells"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 21
question_label: "6.3 Exercise 21"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q89.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 346)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The region in the first quadrant bounded by $x = 0$, $y = \sin(x^2)$, and $y = \cos(x^2)$ is revolved about the $y$-axis. Find the volume of the resulting solid.

## Hint

The curves meet where $\tan(x^2) = 1$, i.e. $x = \sqrt{\pi/4}$; shells with height $\cos(x^2) - \sin(x^2)$.

## Solution

In the first quadrant, $\sin(x^2)$ and $\cos(x^2)$ meet where $\tan(x^2) = 1$, i.e. $x^2 = \pi/4$ and $x = \sqrt{\pi}/2$; on $(0, \sqrt\pi/2)$ the cosine is larger. Shells:
$$
V = 2\pi\int_0^{\sqrt{\pi}/2} x\left(\cos x^2 - \sin x^2\right)dx.
$$
Substitute $u = x^2$, $du = 2x\,dx$:
$$
V = \pi\int_0^{\pi/4}(\cos u - \sin u)\,du
= \pi\left[\sin u + \cos u\right]_0^{\pi/4} = \boxed{\pi\left(\sqrt2 - 1\right)} \approx 1.301.
$$
