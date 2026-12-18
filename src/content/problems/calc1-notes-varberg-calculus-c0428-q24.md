---
id: "calc1-notes-varberg-calculus-c0428-q24"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Review & Preview Problems"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 14
question_label: "Review & Preview Problem 14"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q24.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The book prints the instruction once for the whole set; it is repeated in the statement so the problem stands alone. PDF page 429 is printed page 424."
  - "The book prints no answer key for the review problems, so the limit was checked with SymPy."
---

## Problem

Evaluate the limit.
$$\lim_{x\to\infty}\sec^{-1}x$$

## Hint

$\sec^{-1}$ is the inverse secant, with range $[0,\pi/2)\cup[\pi/2,\pi]$, and $\sec\theta\to\infty$ as $\theta\uparrow\pi/2$.

## Solution

For $x \ge 1$, $\sec^{-1}x$ is the angle $\theta\in[0,\pi/2)$ with $\sec\theta = x$. As $x\to\infty$, $\cos\theta = 1/x \to 0^+$, so $\theta \to \pi/2$. Thus
$$\lim_{x\to\infty}\sec^{-1}x = \boxed{\frac{\pi}{2}}.$$
