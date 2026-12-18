---
id: "calc1-notes-varberg-calculus-c0378-q135"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.2"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-2"
question_number: 77
question_label: "77"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)"
rubric_files: []
has_diagram: false
---

## Problem

Find the error in the following \"proof\" that $0 = 1$. To find $\int (1/t^2)\,dt$, set $u = 1/t$ and $dv = dt$. Then $du = -t^{-2}dt$ and $v = t$. Integration by parts gives $\int (1/t^2)\,dt = 1 - \int(-1/t^2)\,dt$, or $0 = 1$.

## Hint

Track the constant of integration in $v = t$.

## Solution

The error is in the conclusion: integration by parts gives $\int\frac{dt}{t^2} = \frac{1}{t}\cdot t - \int t\left(-\frac{dt}{t^2}\right) = 1 + \int\frac{dt}{t^2}$. The two integrals are the same indefinite integral, so this identity is $\int\frac{dt}{t^2} = 1 + \int\frac{dt}{t^2}$, which is consistent: the antiderivatives differ by the constant $1$. Writing $I = 1 + I$ and cancelling $I$ treats an indefinite integral as a fixed number, but it is determined only up to a constant, so cancelling it is invalid. The correct statement is $-\frac{1}{t} + C = 1 - \frac{1}{t} + C'$ with $C' = C - 1$.
