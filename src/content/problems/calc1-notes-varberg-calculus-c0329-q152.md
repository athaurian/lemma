---
id: "calc1-notes-varberg-calculus-c0329-q152"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 24
question_label: "6.5 Exercise 24"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q152.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 18
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 360

---

## Problem

Center City has just built a new water tower (Figure 18). Its main elements consist of a spherical tank having an inner radius of $10$ feet, and a $30$-foot-long filler pipe. The cylindrical filler pipe has inner diameter $1$ foot. Assume that water is pumped from ground level up through the pipe into the tank. How much work is done in filling the pipe and the tank with water?

## Hint

Filling means raising water to its final height: $W = \int \delta y\,A(y)\,dy$. The pipe contributes $y$ from $0$ to $30$, the sphere (center at $y=40$) from $30$ to $50$.

## Solution

Take the work as the potential energy of the water in its final position, $W = \int \delta\, y\,A(y)\,dy$ with $\delta = 62.4$ lb/ft$^3$.

Pipe ($0 \le y \le 30$, radius $\frac12$):
$$
W_{\text{pipe}} = 62.4\cdot\pi\left(\frac12\right)^2\int_0^{30}y\,dy = 15.6\pi\cdot 450 = 7020\pi.
$$

Tank (sphere of radius $10$ centered at $y = 40$): writing $z = y - 40$, $A = \pi(100 - z^2)$, and
$$
W_{\text{tank}} = 62.4\int_{-10}^{10}(40 + z)\pi(100 - z^2)\,dz
= 62.4\pi\cdot 40\int_{-10}^{10}(100 - z^2)\,dz
= 62.4\pi\cdot 40\cdot\frac{4000}{3} = 3{,}328{,}000\pi,
$$
since the $z$ term is odd.

Total: $W = \boxed{3{,}335{,}020\pi} \approx 1.048\times 10^7$ ft-lb.

(If one instead pumps the water over the top of the tank at $y = 50$, the work would be $62.4\int_{30}^{50}(50 - y)A(y)\,dy = 832{,}000\pi$ ft-lb plus the pipe term; the answer above is the energy of the filled configuration.)
