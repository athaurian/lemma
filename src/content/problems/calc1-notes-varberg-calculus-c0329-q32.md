---
id: "calc1-notes-varberg-calculus-c0329-q32"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 44
question_label: "6.1 Exercise 44"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q32.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 334)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the area of the region trapped between $y = \sin x$ and $y = \frac12$, $0 \le x \le \frac{17\pi}{6}$.

## Hint

$\sin x = \frac12$ at $x = \frac{\pi}{6}, \frac{5\pi}{6}, \frac{13\pi}{6}, \frac{17\pi}{6}$; integrate $|\sin x - \frac12|$ piecewise.

## Solution

On $[0, 17\pi/6]$ the curves meet at $x = \frac{\pi}{6}, \frac{5\pi}{6}, \frac{13\pi}{6}, \frac{17\pi}{6}$. Between consecutive crossings, $\sin x - \frac12$ alternates sign (negative, positive, negative, positive), so
$$
A = \int_0^{\pi/6}\left(\frac12 - \sin x\right)dx + \int_{\pi/6}^{5\pi/6}\left(\sin x - \frac12\right)dx
+ \int_{5\pi/6}^{13\pi/6}\left(\frac12 - \sin x\right)dx + \int_{13\pi/6}^{17\pi/6}\left(\sin x - \frac12\right)dx.
$$
Using $\int \sin x\,dx = -\cos x$:
$$
A = \left(\frac{\pi}{12} + \frac{\sqrt3}{2} - 1\right) + \left(\sqrt3 - \frac{\pi}{3}\right) + \left(\frac{2\pi}{3} + \sqrt3\right) + \left(\sqrt3 - \frac{\pi}{3}\right)
= \boxed{\frac{7\sqrt3}{2} + \frac{\pi}{12} - 1} \approx 5.324.
$$
