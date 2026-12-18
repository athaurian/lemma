---
id: "calc1-notes-varberg-calculus-c0329-q101"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 8
question_label: "6.4 Exercise 8"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q101.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$x = e^t\cos t$, $y = e^t\sin t$ for $0 \le t \le 1$.

In Problems 1-8, find the length of the indicated curve.

## Hint

$x' = e^t(\cos t - \sin t)$, $y' = e^t(\sin t + \cos t)$; the squares add to $2e^{2t}$.

## Solution

$$x' = e^t(\cos t - \sin t), \qquad y' = e^t(\sin t + \cos t),$$
so
$$(x')^2 + (y')^2 = e^{2t}\left[(\cos t - \sin t)^2 + (\sin t + \cos t)^2\right] = 2e^{2t}.$$
Hence
$$L = \int_0^1 \sqrt2\,e^t\,dt = \boxed{\sqrt2\,(e - 1)} \approx 2.56.$$
