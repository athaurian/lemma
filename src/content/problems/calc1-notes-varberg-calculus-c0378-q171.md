---
id: "calc1-notes-varberg-calculus-c0378-q171"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.3"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-3"
question_number: 36
question_label: "36"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0378-q171.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)"
rubric_files: []
has_diagram: false
references:
  - kind: figure
    label: Figure 3
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 395

---

## Problem

The shaded region (Figure 3) between one arch of $y = \sin x$, $0 \le x \le \pi$, and the line $y = k$, $0 \le k \le 1$, is revolved about the line $y = k$, generating a solid $S$. Determine $k$ so that $S$ has (a) minimum volume and (b) maximum volume.

## Hint

Washer method: $V(k) = \pi\int_0^\pi (\sin x-k)^2\,dx$, then minimize over $0\le k\le 1$.

## Solution

$V(k) = \pi\int_0^\pi(\sin x-k)^2dx = \pi\left(\frac{\pi}{2} - 4k + \pi k^2\right)$. Then $V'(k) = \pi(-4+2\pi k) = 0$ gives $k = 2/\pi$, and $V'' > 0$, so the minimum occurs at $k = \boxed{2/\pi}$ with $V = \pi^2/2 - 4$. On the endpoints, $V(0) = \frac{\pi^2}{2}$ and $V(1) = \frac{\pi(3\pi-8)}{2}$, so the maximum occurs at $k = \boxed{0}$.
