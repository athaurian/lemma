---
id: "calc1-notes-varberg-calculus-c0329-q114"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 21
question_label: "6.4 Exercise 21"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q114.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 20
    id: calc1-notes-varberg-calculus-c0329-q113

---

## Problem

Find the length of one arch of the cycloid of Problem 20. Hint: First show that
$$
\left(\frac{dx}{du}\right)^2 + \left(\frac{dy}{du}\right)^2 = 4a^2\sin^2\left(\frac{u}{2}\right).
$$

## Hint

$dx/du = a(1-\cos u)$, $dy/du = a\sin u$; simplify with $1 - \cos u = 2\sin^2(u/2)$.

## Solution

$x' = a(1 - \cos u)$, $y' = a\sin u$, hence
$$
(x')^2 + (y')^2 = a^2\left[(1-\cos u)^2 + \sin^2 u\right]
= a^2\left[1 - 2\cos u + \cos^2 u + \sin^2 u\right] = 2a^2(1 - \cos u) = 4a^2\sin^2\frac u2.
$$
One arch is $0 \le u \le 2\pi$, on which $\sin(u/2) \ge 0$, so
$$
L = \int_0^{2\pi} 2a\sin\frac u2\,du = 2a\left[-2\cos\frac u2\right]_0^{2\pi} = \boxed{8a}.
$$
