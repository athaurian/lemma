---
id: "calc1-notes-varberg-calculus-c0329-q113"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 20
question_label: "6.4 Exercise 20"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 18
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 353

---

## Problem

A point $P$ on the rim of a wheel of radius $a$ is initially at the origin. As the wheel rolls to the right along the $x$-axis, $P$ traces out a curve called a cycloid (see Figure 18). Derive parametric equations for the cycloid as follows. The parameter is $u$.

(a) Show that $OT = au$.

(b) Convince yourself that $PQ = a\sin u$, $QC = a\cos u$, $0 \le u \le \pi/2$.

(c) Show that $x = a(u - \sin u)$, $y = a(1 - \cos u)$.

## Hint

When a wheel rolls without slipping, the arc length along the rim equals the horizontal distance traveled; decompose the position of $P$ into the center's motion plus the radius vector.

## Solution

Let $C$ be the center of the wheel, $T$ the point of contact with the $x$-axis, and $O$ the origin.

(a) Rolling without slipping means the arc of the rim that has touched the ground equals the distance traveled by the center, so $OT = au$ (the arc from the initial contact point to the current one subtends angle $u$).

(b) The radius $CP$ makes angle $u$ with the downward vertical $CQ$ ($Q$ is the point of the rim vertically below $C$, i.e. above $T$). Hence in the right triangle $CQP$ with hypotenuse $a$, the horizontal leg is $PQ = a\sin u$ and the vertical leg is $QC = a\cos u$.

(c) The center is at $(au, a)$. Relative to the center, $P$ is $(-a\sin u, -a\cos u)$: it starts at the bottom $(-0,-a)$ when $u=0$ and moves left and up as the wheel turns. Thus
$$x = au - a\sin u = a(u - \sin u), \qquad y = a - a\cos u = a(1 - \cos u).$$
The formulas extend to all $u$ (the first arch is $0 \le u \le 2\pi$).
