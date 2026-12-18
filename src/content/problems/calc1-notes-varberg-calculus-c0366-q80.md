---
id: "calc1-notes-varberg-calculus-c0366-q80"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Concepts Test"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 1
question_label: "6.8 Concepts Test 1"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 1
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "false"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The area of the region bounded by $y = \cos x$, $y = 0$, $x = 0$, and $x = \pi$ is
$$\int_0^\pi \cos x\,dx.$$

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

$\cos x$ changes sign at $\pi/2$, so $\int_0^\pi \cos x\,dx$ is not the area.

## Solution

**False.** On $[0,\pi]$, $\cos x \ge 0$ for $x \le \pi/2$ but $\cos x \le 0$ for $x \ge \pi/2$. The integral of the sign-changing function is
$$\int_0^\pi \cos x\,dx = [\sin x]_0^\pi = 0,$$
while the actual area is
$$\int_0^\pi |\cos x|\,dx = 2\int_0^{\pi/2}\cos x\,dx = 2.$$
The area must be computed with $|\cos x|$ (or by splitting at $\pi/2$).
