---
id: "calc1-notes-varberg-calculus-c0366-q148"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Review & Preview"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 21
question_label: "Review & Preview Problem 21"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q148.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 372)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate $\sqrt{x^2-a^2}$ when $x = a\sec t$, if $0 \le t \le \pi$ and $t \ne \pi/2$.

## Hint

$x^2-a^2 = a^2\tan^2t$, so the square root is $a|\tan t|$.

## Solution

With $x = a\sec t$,
$$\sqrt{x^2-a^2} = \sqrt{a^2(\sec^2t-1)} = \sqrt{a^2\tan^2t} = a|\tan t|.$$
Since $\tan t \ge 0$ for $0 \le t < \pi/2$ and $\tan t \le 0$ for $\pi/2 < t \le \pi$ (taking $a>0$),
$$\sqrt{x^2-a^2} = \begin{cases} \boxed{a\tan t}, & 0 \le t < \pi/2 \\ \boxed{-a\tan t}, & \pi/2 < t \le \pi \end{cases}$$
