---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q315"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 35
question_label: "5.1 Exercise 35"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q315.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Calculate areas $A$, $B$, $C$, and $D$ in Figure 12. Check by calculating $A+B+C+D$ in one integration.

## Hint

In Figure 12 the parabola is $y = x^2$ through $(\pm 3, 9)$ and $(\pm 2, 4)$, the chords are $y = 6-x$ from $(-3,9)$ to $(2,4)$ and $y = x+6$ from $(-2,4)$ to $(3,9)$, meeting at $(0,6)$. Compute each region as an integral between the appropriate pair of curves.

## Solution

The two chords are $y = 6-x$ and $y = x+6$, crossing at $(0,6)$, and the top of the figure is the segment $y = 9$ from $(-3,9)$ to $(3,9)$.

$A$ (top triangle): $\int_{-3}^{0}\left[9-(6-x)\right]dx + \int_{0}^{3}\left[9-(x+6)\right]dx = \frac92+\frac92 = \boxed{9}$.

$B$ (left): $\int_{-3}^{-2}\left[(6-x)-x^2\right]dx + \int_{-2}^{0}\left[(6-x)-(x+6)\right]dx = \frac{13}{6}+4 = \boxed{\frac{37}{6}}$.

$C$ (right): by symmetry with $B$, $\boxed{\frac{37}{6}}$.

$D$ (bottom): $\int_{-2}^{2}\left[\min(6-x,\,x+6)-x^2\right]dx = 2\int_{0}^{2}(6-x-x^2)\,dx = 2\cdot\frac{22}{3} = \boxed{\frac{44}{3}}$.

Check in one integration: the whole figure is the area between $y = 9$ and $y = x^2$ on $[-3,3]$,
$$\int_{-3}^{3}(9-x^2)\,dx = \left[9x-\frac{x^3}{3}\right]_{-3}^{3} = 36 = 9+\frac{37}{6}+\frac{37}{6}+\frac{44}{3}.$$
