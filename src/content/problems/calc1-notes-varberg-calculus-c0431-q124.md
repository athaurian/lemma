---
id: "calc1-notes-varberg-calculus-c0431-q124"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 124
question_label: "Problem Set 8.3 #33"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "derivative-applications"
  - "integral-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Sketch the graph of the normal probability density function

$$f(x)=\frac{1}{\sigma\sqrt{2\pi}}\,e^{-(x-\mu)^2/2\sigma^2}$$

and show, using calculus, that $\sigma$ is the distance from the mean $\mu$ to the $x$-coordinate of one of the inflection points.

## Hint

Compute $f''(x)$ and find where it changes sign. Use the fact that $\int_{-\infty}^{\infty}f=1$ when sketching.

## Solution

The graph is the bell-shaped curve, symmetric about $x=\mu$, with maximum $f(\mu)=\dfrac{1}{\sigma\sqrt{2\pi}}$ and horizontal asymptote $y=0$.

To locate the inflection points, let $u=x-\mu$. Then $f(u)=Ke^{-u^2/2\sigma^2}$ with $K=\dfrac{1}{\sigma\sqrt{2\pi}}$, and

$$f'(u)=-\frac{u}{\sigma^2}f(u),\qquad f''(u)=\left(\frac{u^2}{\sigma^4}-\frac{1}{\sigma^2}\right)f(u)=\frac{u^2-\sigma^2}{\sigma^4}f(u).$$

Since $f(u)>0$, $f''=0$ exactly when $u^2=\sigma^2$, i.e. $x=\mu\pm\sigma$, and $f''$ changes sign there. Hence the inflection points are at $x=\mu\pm\sigma$, so $\sigma$ is the distance from the mean to either inflection point.
