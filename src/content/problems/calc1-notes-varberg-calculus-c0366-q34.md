---
id: "calc1-notes-varberg-calculus-c0366-q34"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 34
question_label: "6.6 Exercise 34"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q34.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $f$ be a nonnegative continuous function on $[0, 1]$.

(a) Show that
$$\int_0^\pi x f(\sin x)\,dx = \frac{\pi}{2}\int_0^\pi f(\sin x)\,dx.$$

(b) Use part (a) to evaluate
$$\int_0^\pi x\sin x\cos^4 x\,dx.$$

## Hint

In part (a), substitute $u = \pi - x$ in $\int_0^\pi x f(\sin x)dx$ and add the result to the original integral.

## Solution

(a) Let $I = \int_0^\pi x f(\sin x)\,dx$ and substitute $x = \pi - u$:
$$I = \int_0^\pi (\pi - u) f(\sin(\pi - u))\,du = \int_0^\pi (\pi - u) f(\sin u)\,du = \pi\int_0^\pi f(\sin u)\,du - I,$$
using $\sin(\pi - u) = \sin u$. Hence $2I = \pi\int_0^\pi f(\sin x)\,dx$, i.e.
$$I = \frac{\pi}{2}\int_0^\pi f(\sin x)\,dx.$$

(b) Take $f(t) = t(1 - t^2)^2$, so $f(\sin x) = \sin x\cos^4x$. Then
$$\int_0^\pi x\sin x\cos^4x\,dx = \frac{\pi}{2}\int_0^\pi \sin x\cos^4x\,dx = \frac{\pi}{2}\left[-\frac{\cos^5 x}{5}\right]_0^\pi = \frac{\pi}{2}\cdot\frac{2}{5} = \boxed{\frac{\pi}{5}}.$$
