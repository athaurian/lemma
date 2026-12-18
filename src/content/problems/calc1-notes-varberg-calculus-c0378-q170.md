---
id: "calc1-notes-varberg-calculus-c0378-q170"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.3"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-3"
question_number: 35
question_label: "35"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Problem 34
    id: calc1-notes-varberg-calculus-c0378-q169

---

## Problem

Use the result of Problem 34 to obtain the famous formula of François Viète (1540-1603): $\frac{2}{\pi} = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{2+\sqrt{2}}}{2}\cdot\frac{\sqrt{2+\sqrt{2+\sqrt{2}}}}{2}\cdots$

## Hint

Put $x = \pi/2$ in the limit of Problem 34 and use the half-angle formula for cosine.

## Solution

With $x = \pi/2$, Problem 34 gives $\frac{2}{\pi} = \prod_{n\ge 1}\cos\frac{\pi}{2^{n+1}}$. The half-angle formula $\cos\frac{\theta}{2} = \frac{\sqrt{2+2\cos\theta}}{2}$ gives $\cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$, $\cos\frac{\pi}{8} = \frac{\sqrt{2+\sqrt{2}}}{2}$, and so on, which is Viète's product.
