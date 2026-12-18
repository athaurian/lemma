---
id: "calc1-notes-varberg-calculus-c0378-q133"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.2"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-2"
question_number: 75
question_label: "75"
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
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)"
rubric_files: []
has_diagram: false
---

## Problem

The quantity $a_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin nx\,dx$ plays an important role in applied mathematics. Show that if $f'(x)$ is continuous on $[-\pi,\pi]$, then $\lim_{n\to\infty} a_n = 0$. (Hint: integration by parts.)

## Hint

Integrate by parts with $u = f(x)$, $dv = \sin nx\,dx$ and bound the result.

## Solution

Integration by parts gives $\pi a_n = \left[-\frac{f(x)\cos nx}{n}\right]_{-\pi}^{\pi} + \frac{1}{n}\int_{-\pi}^{\pi} f'(x)\cos nx\,dx$. Since $f$ and $f'$ are continuous on the closed interval, they are bounded, say $|f| \le M$ and $|f'| \le K$. Then $|\pi a_n| \le \frac{2M}{n} + \frac{2\pi K}{n}$, which tends to $0$ as $n \to \infty$. Hence $a_n \to 0$.
