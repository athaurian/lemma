---
id: "calc1-notes-varberg-calculus-c0378-q058"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.1"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-1"
question_number: 58
question_label: "58"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0378-q058.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)"
rubric_files: []
has_diagram: false
---

## Problem

Let $R$ be the region bounded by $y = \sin x$ and $y = \cos x$ between $x = -\pi/4$ and $x = 3\pi/4$. Find the volume of the solid obtained when $R$ is revolved about $x = -\pi/4$. (Hint: use cylindrical shells to write a single integral, make the substitution $u = x-\pi/4$, and apply symmetry properties.)

## Hint

Shell radius $x+\pi/4$, shell height $|\cos x-\sin x|$, then shift $u = x-\pi/4$.

## Solution

The shells have radius $x+\pi/4$ and height $|\cos x-\sin x|$, so $V = 2\pi\int_{-\pi/4}^{3\pi/4}(x+\pi/4)|\cos x-\sin x|\,dx$. With $u = x-\pi/4$ and $\cos x-\sin x = -\sqrt{2}\sin u$, the height is $\sqrt{2}|\sin u|$ and the radius is $u+\pi/2$ on $[-\pi/2,\pi/2]$. The $u|\sin u|$ part is odd and integrates to zero, leaving $V = 2\pi\sqrt{2}\cdot\frac{\pi}{2}\int_{-\pi/2}^{\pi/2}|\sin u|\,du = 2\pi\sqrt{2}\cdot\frac{\pi}{2}\cdot 2 = \boxed{2\sqrt{2}\,\pi^2}$.
