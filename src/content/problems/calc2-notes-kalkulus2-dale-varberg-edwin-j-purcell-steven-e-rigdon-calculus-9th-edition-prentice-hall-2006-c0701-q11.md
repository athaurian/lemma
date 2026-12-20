---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q11"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 11
question_label: "13.4 Exercise 11"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 703)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-12, find the area of the given region $S$ by calculating $\iint_S r\,dr\,d\theta$. Be sure to make a sketch of the region first.

$S$ is the region inside the larger loop of the limacon $r=2-4\sin\theta$.

## Hint

The inner loop is swept for $\pi/6\le\theta\le 5\pi/6$. Find the total area and subtract the inner loop.

## Solution

The limacon passes through the pole where $2-4\sin\theta=0$, that is at $\theta=\pi/6$ and $\theta=5\pi/6$. The inner loop is swept for $\pi/6\le\theta\le 5\pi/6$. The total area is $$\frac{1}{2}\int_0^{2\pi}(2-4\sin\theta)^2\,d\theta = \frac{1}{2}\int_0^{2\pi}(4-16\sin\theta+16\sin^2\theta)\,d\theta = \frac{1}{2}(8\pi+16\pi) = 12\pi.$$ The inner loop has area $$\frac{1}{2}\int_{\pi/6}^{5\pi/6}(2-4\sin\theta)^2\,d\theta = \frac{1}{2}\left(8\pi-12\sqrt{3}\right) = 4\pi-6\sqrt{3}.$$ The larger loop has area $$A = 12\pi-(4\pi-6\sqrt{3}) = \boxed{8\pi+6\sqrt{3}}$$
