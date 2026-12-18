---
id: "calc1-notes-varberg-calculus-c0428-q23"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Review & Preview Problems"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 13
question_label: "Review & Preview Problem 13"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q23.py"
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
$$\lim_{x\to\infty}\tan^{-1}x$$

## Hint

$\tan^{-1}$ is the inverse tangent, increasing with horizontal asymptote $\pi/2$.

## Solution

The inverse tangent is continuous and $\tan\theta \to \infty$ as $\theta \uparrow \pi/2$. Hence
$$\lim_{x\to\infty}\tan^{-1}x = \boxed{\frac{\pi}{2}}.$$
