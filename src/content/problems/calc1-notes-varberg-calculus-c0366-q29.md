---
id: "calc1-notes-varberg-calculus-c0366-q29"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 29
question_label: "6.6 Exercise 29"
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

The region of Figure 20 is revolved about the line $y = K$, generating a solid.

(a) Use cylindrical shells to write a formula for the volume in terms of $w(y)$.

(b) Show that Pappus's formula, when simplified, gives the same result.

## Hint

Horizontal strips at height $y$ have length $w(y)$ and are at distance $K - y$ from the axis.

## Solution

In Figure 20 the region runs from $y = c$ to $y = d$ ($d \le K$), and a horizontal strip at height $y$ has length $w(y)$ and thickness $dy$.

(a) Revolving such a strip about $y = K$ gives a cylindrical shell of radius $K - y$, height $w(y)$, and thickness $dy$, so
$$V = \boxed{\int_c^d 2\pi(K - y)\,w(y)\,dy}.$$

(b) The area is $A = \int_c^d w(y)\,dy$ and the centroid's height is $\bar{y} = \frac{1}{A}\int_c^d y\,w(y)\,dy$. Pappus gives
$$V = 2\pi(K - \bar{y})A = 2\pi K\int_c^d w(y)\,dy - 2\pi\int_c^d y\,w(y)\,dy = \boxed{\int_c^d 2\pi(K - y)\,w(y)\,dy},$$
which is exactly the shell formula of part (a).
