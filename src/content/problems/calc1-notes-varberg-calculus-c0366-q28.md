---
id: "calc1-notes-varberg-calculus-c0366-q28"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 28
question_label: "6.6 Exercise 28"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 20
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 363

---

## Problem

Prove Pappus's Theorem by assuming that the region of area $A$ in Figure 20 is to be revolved about the $y$-axis. Hint:
$$V = 2\pi\int_a^b x\,h(x)\,dx \quad \text{and} \quad \bar{x} = \left(\int_a^b x\,h(x)\,dx\right) \Big/ A.$$

## Hint

Cylindrical shells give the volume integral; the centroid formula turns it into $2\pi\bar{x}A$.

## Solution

Slice the region under $y = h(x)$, $a \le x \le b$, into vertical strips of width $dx$. Revolving the strip at $x$ about the $y$-axis produces a cylindrical shell of radius $x$, height $h(x)$, and thickness $dx$, hence volume $dV = 2\pi x\,h(x)\,dx$. Therefore
$$V = 2\pi\int_a^b x\,h(x)\,dx.$$
By definition of the centroid,
$$\bar{x} = \frac{1}{A}\int_a^b x\,h(x)\,dx, \qquad A = \int_a^b h(x)\,dx.$$
Substituting $\int_a^b x\,h(x)\,dx = \bar{x}A$ into the volume formula gives
$$V = 2\pi\bar{x}A,$$
which is Pappus's Theorem (the distance traveled by the centroid is $2\pi\bar{x}$).
