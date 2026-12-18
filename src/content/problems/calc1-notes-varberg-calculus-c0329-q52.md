---
id: "calc1-notes-varberg-calculus-c0329-q52"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 25
question_label: "6.2 Exercise 25"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q52.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The base of a solid is bounded by one arch of $y = 2\cos x$, $-\frac{\pi}{2} \le x \le \frac{\pi}{2}$, and the $x$-axis. Each cross section perpendicular to the $x$-axis is a square sitting on this base. Find the volume of the solid.

## Hint

The square at $x$ has side $2\cos x$.

## Solution

On $[-\pi/2, \pi/2]$ the arch has height $2\cos x$, which is the side of the square cross section:
$$
V = \int_{-\pi/2}^{\pi/2} (2\cos x)^2\,dx = 4\int_{-\pi/2}^{\pi/2}\cos^2 x\,dx
= 4\cdot\frac{\pi}{2} = \boxed{2\pi} \approx 6.28,
$$
using $\int_{-\pi/2}^{\pi/2}\cos^2 x\,dx = \frac{\pi}{2}$ (half the area of the bounding rectangle $[\pi \times 1]$).
