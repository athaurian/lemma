---
id: "calc1-notes-varberg-calculus-c0378-q132"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.2"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-2"
question_number: 74
question_label: "74"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0378-q132.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Figure 2 in the source is a graph of y = x sin x, which is not reproduced here."
references:
  - kind: figure
    label: Figure 2
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 387

---

## Problem

The graph of $y = x\sin x$ for $x \ge 0$ is sketched in Figure 2. (a) Find a formula for the area of the $n$th arch. (b) The second arch is revolved about the $y$-axis. Find the volume of the resulting solid.

## Hint

The $n$th arch lies on $[n\pi,(n+1)\pi]$ where $|\sin x| = (-1)^n\sin x$.

## Solution

(a) On the $n$th arch, $|x\sin x| = (-1)^n x\sin x$, and $\int x\sin x\,dx = -x\cos x + \sin x$. Evaluating between $(n-1)\pi$ and $n\pi$ gives the area $\boxed{(2n-1)\pi}$. (b) For the second arch ($n=2$, on $[\pi,2\pi]$), shells give $V = 2\pi\int_{\pi}^{2\pi}x\,|x\sin x|\,dx = -2\pi\int_{\pi}^{2\pi}x^2\sin x\,dx = -2\pi\left[-x^2\cos x + 2x\sin x + 2\cos x\right]_{\pi}^{2\pi} = \boxed{10\pi^3 - 8\pi}$.
