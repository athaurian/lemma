---
id: "calc1-notes-varberg-calculus-c0366-q87"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Concepts Test"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 8
question_label: "6.8 Concepts Test 8"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q87.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 7
    id: calc1-notes-varberg-calculus-c0366-q86

---

## Problem

The solids obtained by revolving the region of Problem 7 about $x = 0$ and $x = 1$ have the same volume.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

The region is symmetric about $x = 1/2$, so its centroid is equidistant from $x=0$ and $x=1$.

## Solution

**True.** The region $0 \le x \le 1$, $0 \le y \le -x^2+x$ is symmetric about the vertical line $x = 1/2$ (since $-x^2+x$ is), so its centroid has $\bar{x} = 1/2$. The distance from the centroid to either axis $x=0$ or $x=1$ is $1/2$. By Pappus's Theorem both volumes equal $2\pi\cdot\frac{1}{2}\cdot A = \pi A$.
